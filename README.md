# <img src="icon.svg" width="52" align="center" alt="Fortune Wallpaper icon"> Fortune Wallpaper

**English** · [Português (Brasil)](README.pt-BR.md)

A GNOME Shell extension that shows a new **fortune** quote centered over
your wallpaper every few minutes (5 by default).

![Screenshot](screenshot.png)

## Requirements

- GNOME Shell 51
- The `fortune` program, from the **fortune-mod** package:

  ```sh
  # Debian/Ubuntu
  sudo apt install fortune-mod
  # Fedora
  sudo dnf install fortune-mod
  # Arch
  sudo pacman -S fortune-mod
  ```

  The extension looks for `fortune` in your `PATH` and falls back to
  `/usr/games/fortune`. If it is not found, a message on the wallpaper
  tells you to install it.

## Install

From [extensions.gnome.org](https://extensions.gnome.org) (search for
"Fortune Wallpaper"), or manually from a release zip:

```sh
gnome-extensions install --force fortune-wallpaper-gnome-shell.zip
glib-compile-schemas ~/.local/share/gnome-shell/extensions/fortune-wallpaper@koshnarek.com/schemas/
gnome-extensions enable fortune-wallpaper@koshnarek.com
```

(The `glib-compile-schemas` step is only needed for manual installs;
extensions.gnome.org does it for you.)

## Settings

Open the extension preferences to change:

- **Change every (minutes)** — how often a new quote appears (default 5).
- **Font size** — quote text size in pixels (default 18).


## Translations

UI strings are in English in the code and translated with Gettext.
Portuguese (pt_BR) is included; see `po/`.

## License

GPL-2.0-or-later, like GNOME Shell itself.
