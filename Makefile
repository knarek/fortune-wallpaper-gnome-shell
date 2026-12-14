# Fortune Wallpaper

UUID = fortune-wallpaper@koshnarek.com
NAME = fortune-wallpaper-gnome-shell
ZIP = $(NAME).zip

JS = extension.js prefs.js
SCHEMA_XML = schemas/org.gnome.shell.extensions.fortune-wallpaper.gschema.xml
LOCALE_MO = locale/pt_BR/LC_MESSAGES/fortune-wallpaper@koshnarek.com.mo

.PHONY: all pack install uninstall check translations clean

all: pack

translations: $(LOCALE_MO)

$(LOCALE_MO): po/pt_BR.po tools/compile-translations.py
	python3 tools/compile-translations.py

pack: $(ZIP)

$(ZIP): $(JS) metadata.json stylesheet.css icon.svg $(SCHEMA_XML) $(LOCALE_MO)
	rm -f $(ZIP)
	zip -r $(ZIP) metadata.json extension.js prefs.js stylesheet.css icon.svg $(SCHEMA_XML) locale

install: pack
	gnome-extensions install --force $(ZIP)
	glib-compile-schemas ~/.local/share/gnome-shell/extensions/$(UUID)/schemas/
	@echo 'Installed. Log out and back in (or restart GNOME Shell), then:'
	@echo '  gnome-extensions enable $(UUID)'
	@echo '  gnome-extensions prefs $(UUID)'

uninstall:
	gnome-extensions uninstall $(UUID)

check: translations
	node --check extension.js
	node --check prefs.js
	glib-compile-schemas --strict schemas/
	@rm -f schemas/gschemas.compiled
	@if command -v shexli >/dev/null 2>&1; then \
		shexli $(ZIP) 2>/dev/null || shexli .; \
	else \
		echo 'shexli not installed, skipping (pip install shexli)'; \
	fi

clean:
	rm -f $(ZIP) schemas/gschemas.compiled
	rm -rf locale
