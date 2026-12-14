/* Fortune Wallpaper preferences. */

import Adw from 'gi://Adw';
import Gio from 'gi://Gio';
import Gtk from 'gi://Gtk';
import { ExtensionPreferences, gettext as _ } from 'resource:///org/gnome/Shell/Extensions/js/extensions/prefs.js';

export default class FortuneWallpaperPreferences extends ExtensionPreferences {
    constructor(metadata) {
        super(metadata);
        this.initTranslations();
    }

    fillPreferencesWindow(window) {
        const settings = this.getSettings();

        const page = new Adw.PreferencesPage();
        const group = new Adw.PreferencesGroup({
            title: _('Fortune'),
            description: _('Quotes come from the fortune program (fortune-mod package), shown centered over your wallpaper.'),
        });

        const intervalRow = new Adw.SpinRow({
            title: _('Change every (minutes)'),
            adjustment: new Gtk.Adjustment({
                lower: 1, upper: 1440, step_increment: 1, page_increment: 5,
            }),
        });
        settings.bind('interval-minutes', intervalRow, 'value',
            Gio.SettingsBindFlags.DEFAULT);
        group.add(intervalRow);

        const fontRow = new Adw.SpinRow({
            title: _('Font size'),
            adjustment: new Gtk.Adjustment({
                lower: 10, upper: 72, step_increment: 1, page_increment: 2,
            }),
        });
        settings.bind('font-size', fontRow, 'value',
            Gio.SettingsBindFlags.DEFAULT);
        group.add(fontRow);

        page.add(group);
        window.add(page);
    }
}
