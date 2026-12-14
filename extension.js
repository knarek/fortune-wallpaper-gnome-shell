/* Fortune Wallpaper: shows a fortune quote over the wallpaper. */

import Clutter from 'gi://Clutter';
import Gio from 'gi://Gio';
import GLib from 'gi://GLib';
import Pango from 'gi://Pango';
import St from 'gi://St';
import * as Main from 'resource:///org/gnome/shell/ui/main.js';
import { Extension, gettext as _ } from 'resource:///org/gnome/shell/extensions/extension.js';

function findFortune() {
    return GLib.find_program_in_path('fortune') ??
        (GLib.file_test('/usr/games/fortune', GLib.FileTest.IS_EXECUTABLE)
            ? '/usr/games/fortune'
            : null);
}

export default class FortuneWallpaperExtension extends Extension {
    constructor(metadata) {
        super(metadata);
        this.initTranslations();
    }

    enable() {
        this._settings = this.getSettings();
        this._timer = null;
        this._monitorChangedId = null;
        this._settingsChangedId = null;

        const backgroundGroup = Main.layoutManager._backgroundGroup;
        if (!backgroundGroup)
            throw new Error('Fortune Wallpaper: background group not found.');

        this._label = new St.Label({
            name: 'fortune-wallpaper-label',
            style_class: 'fortune-wallpaper-label',
            text: _('Loading fortune…'),
            reactive: false,
            x_align: Clutter.ActorAlign.CENTER,
            y_align: Clutter.ActorAlign.CENTER,
            x_expand: true,
            y_expand: true,
        });
        this._label.clutter_text.line_wrap = true;
        this._label.clutter_text.line_wrap_mode = Pango.WrapMode.WORD_CHAR;
        this._applyFontSize();

        this._container = new St.Widget({
            name: 'fortune-wallpaper-container',
            layout_manager: new Clutter.BinLayout(),
            reactive: false,
        });
        this._container.add_child(this._label);
        backgroundGroup.add_child(this._container);

        this._syncGeometry();
        this._monitorChangedId = Main.layoutManager.connect(
            'monitors-changed', () => this._syncGeometry());
        this._settingsChangedId = this._settings.connect('changed', () => {
            this._applyFontSize();
            this._restartTimer();
        });

        this._updateFortune();
        this._restartTimer();
    }

    _applyFontSize() {
        if (this._label)
            this._label.style = `font-size: ${this._settings.get_int('font-size')}px;`;
    }

    _restartTimer() {
        if (this._timer !== null) {
            GLib.Source.remove(this._timer);
            this._timer = null;
        }
        const minutes = Math.max(1, this._settings.get_int('interval-minutes'));
        this._timer = GLib.timeout_add_seconds(
            GLib.PRIORITY_DEFAULT, minutes * 60, () => {
                this._updateFortune();
                return GLib.SOURCE_CONTINUE;
            });
    }

    _syncGeometry() {
        if (!this._container)
            return;
        const monitor = Main.layoutManager.primaryMonitor;
        if (!monitor)
            return;
        this._container.set_position(monitor.x, monitor.y);
        this._container.set_size(monitor.width, monitor.height);
        if (this._label)
            this._label.set_width(Math.floor(monitor.width * 0.75));
    }

    _updateFortune() {
        if (!this._label)
            return;
        const fortune = findFortune();
        if (!fortune) {
            this._label.set_text(_('fortune not found. Install the fortune-mod package.'));
            return;
        }
        try {
            const proc = Gio.Subprocess.new(
                [fortune],
                Gio.SubprocessFlags.STDOUT_PIPE | Gio.SubprocessFlags.STDERR_PIPE);
            proc.communicate_utf8_async(null, null, (source, result) => {
                if (!this._label)
                    return;
                try {
                    const [, stdout, stderr] = source.communicate_utf8_finish(result);
                    if (source.get_successful() && stdout?.trim()) {
                        this._label.set_text(stdout.trim());
                    } else {
                        this._label.set_text(_('Could not run fortune.') +
                            (stderr?.trim() ? `\n${stderr.trim()}` : ''));
                        console.error('Fortune Wallpaper: fortune failed.');
                    }
                } catch (e) {
                    console.error(`Fortune Wallpaper: ${e}`);
                }
            });
        } catch (e) {
            this._label.set_text(_('Could not run fortune.'));
            console.error(`Fortune Wallpaper: ${e}`);
        }
    }

    disable() {
        if (this._timer !== null) {
            GLib.Source.remove(this._timer);
            this._timer = null;
        }
        if (this._monitorChangedId !== null) {
            Main.layoutManager.disconnect(this._monitorChangedId);
            this._monitorChangedId = null;
        }
        if (this._settings && this._settingsChangedId !== null) {
            this._settings.disconnect(this._settingsChangedId);
            this._settingsChangedId = null;
        }
        this._settings = null;
        this._label?.destroy();
        this._container?.destroy();
        this._label = null;
        this._container = null;
    }
}
