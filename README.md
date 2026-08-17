# Radario Czech Radar

A compact, glass-style [Übersicht](https://tracesof.net/uebersicht/) widget showing the latest precipitation radar image for the Czech Republic.

![Radario Czech Radar widget](screenshot.png)

## Features

- automatically checks for a new radar image every five minutes
- displays the actual radar observation time in Europe/Prague local time
- subtle macOS-inspired glass appearance
- fixed Czech Republic outline overlay
- no API key or configuration required

## Installation

1. Install [Übersicht](https://tracesof.net/uebersicht/).
2. Download and unzip `radario-czech-radar.widget.zip`.
3. Move the resulting `radario-czech-radar.widget` folder into your Übersicht widgets folder.

Open the widgets folder from the Übersicht menu bar icon using **Open Widgets Folder**.

## Position and size

Edit these values near the bottom of `radario-czech-radar.jsx`:

```css
left: 15px;
top: 15px;
width: 345px;
```

## Interactive radar

For animation, zooming and map controls, open [Radario](https://hatatitla.cz/radario/index.html).

## Data source and licence

Radar data source: **Czech Hydrometeorological Institute (ČHMÚ)**. ČHMÚ open data is used under the [Creative Commons Attribution 4.0 International licence](https://creativecommons.org/licenses/by/4.0/). See the [ČHMÚ terms of use](https://www.chmi.cz/vylou%C4%8Den%C3%AD-odpov%C4%9Bdnosti).

The MIT licence in this repository applies only to the widget source code, not to the radar data or ČHMÚ products.

## Licence

Widget source code is released under the [MIT License](LICENSE).
