# <img src="icon.svg" width="52" align="center" alt="Ícone do Fortune Wallpaper"> Fortune Wallpaper

[English](README.md) · **Português (Brasil)**

Uma extensão do GNOME Shell que exibe uma nova frase do **fortune** no
centro do seu papel de parede a cada poucos minutos (5, por padrão).

![Captura de tela](screenshot.png)

## Requisitos

- GNOME Shell 51
- O programa `fortune`, do pacote **fortune-mod**:

  ```sh
  # Debian/Ubuntu
  sudo apt install fortune-mod
  # Fedora
  sudo dnf install fortune-mod
  # Arch
  sudo pacman -S fortune-mod
  ```

  A extensão procura o `fortune` no seu `PATH` e, se não achar, tenta
  `/usr/games/fortune`. Se ele não estiver instalado, uma mensagem no
  papel de parede avisa para instalar.

## Instalação

Pelo [extensions.gnome.org](https://extensions.gnome.org) (procure por
"Fortune Wallpaper") ou manualmente, a partir do zip de uma release:

```sh
gnome-extensions install --force fortune-wallpaper-gnome-shell.zip
glib-compile-schemas ~/.local/share/gnome-shell/extensions/fortune-wallpaper@koshnarek.com/schemas/
gnome-extensions enable fortune-wallpaper@koshnarek.com
```

(O passo do `glib-compile-schemas` só é necessário na instalação manual;
o extensions.gnome.org faz isso por você.)

## Configurações

Nas preferências da extensão você pode mudar:

- **Trocar a cada (minutos)** — de quanto em quanto tempo aparece uma
  frase nova (padrão: 5).
- **Tamanho da fonte** — tamanho do texto da frase, em pixels
  (padrão: 18).


## Traduções

As strings da interface estão em inglês no código e são traduzidas com
Gettext. Português (pt_BR) já vem incluído; veja a pasta `po/`.

## Licença

GPL-2.0-or-later, como o próprio GNOME Shell.
