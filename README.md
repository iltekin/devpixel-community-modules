# DevPixel community modules

Modules for the [DevPixel®](https://devpixel.app) LED display, made by the people who have one on their desk. Most of them were written by an AI agent after somebody said a sentence like "show me how many people are in space right now".

## Modules

<!-- modules:start -->
| | Module | On the display |
| --- | --- | --- |
| <img src="modules/tr-gold-price/icon.svg" width="48" alt=""> | **[Altın Fiyatları](modules/tr-gold-price)**<br>Live Turkish gold prices in TRY and Ounce gold in USD with trend indicator.<br><sub>Finance · `tr-gold-price` · <a href="https://github.com/iltekin">iltekin</a></sub> | <img src="modules/tr-gold-price/preview.png" width="288" alt="Altın Fiyatları on the display"> |
| <img src="modules/aston-martin/icon.svg" width="48" alt=""> | **[Aston Martin 007](modules/aston-martin)**<br>A silver coupe, a rotating wheel and a chase at dawn. A 60-second film for the 64 × 16 display.<br><sub>Fun · `aston-martin` · <a href="https://github.com/erhantezakar">erhantezakar</a></sub> | <img src="modules/aston-martin/preview.png" width="288" alt="Aston Martin 007 on the display"> |
| <img src="modules/paribu-prices/icon.svg" width="48" alt=""> | **[Paribu Tracker](modules/paribu-prices)**<br>Crypto tracking without an API key: live Paribu prices in TL or USDT, with pixel characters that follow the market.<br><sub>Finance · `paribu-prices` · <a href="https://github.com/ulerdogan">ulerdogan</a></sub> | <img src="modules/paribu-prices/preview.png" width="288" alt="Paribu Tracker on the display"> |
| <img src="modules/people-in-space/icon.svg" width="48" alt=""> | **[People in Space](modules/people-in-space)**<br>Live count of humans currently in space.<br><sub>Science · `people-in-space` · <a href="https://github.com/iltekin">iltekin</a></sub> | <img src="modules/people-in-space/preview.png" width="288" alt="People in Space on the display"> |
| <img src="modules/pixel-check/icon.svg" width="48" alt=""> | **[Pixel Check](modules/pixel-check)**<br>Test every LED and RGB sub-channel with solid colors, color bars, grid, checkerboard, and line scan patterns.<br><sub>Utilities · `pixel-check` · <a href="https://github.com/iltekin">iltekin</a></sub> | <img src="modules/pixel-check/preview.png" width="288" alt="Pixel Check on the display"> |
| <img src="modules/capulcu-haritasi/icon.svg" width="48" alt=""> | **[The Marauder’s Map](modules/capulcu-haritasi)**<br>A talking gallery, a mischievous map, Lupin’s intervention and nine midnight patrols.<br><sub>Entertainment · `capulcu-haritasi` · <a href="https://github.com/yusufaltunbicak">yusufaltunbicak</a></sub> | <img src="modules/capulcu-haritasi/preview.png" width="288" alt="The Marauder’s Map on the display"> |
| <img src="modules/wingelope-sky/icon.svg" width="48" alt=""> | **[Wingelope Pigeons](modules/wingelope-sky)**<br>How many Wingelope pigeons are carrying letters across the world right now.<br><sub>Fun · `wingelope-sky` · <a href="https://github.com/iltekin">iltekin</a></sub> | <img src="modules/wingelope-sky/preview.png" width="288" alt="Wingelope Pigeons on the display"> |
<!-- modules:end -->

## Put one on your display

In the DevPixel app, click **+** and open **Community**. Choose a module and click **Add**.

Or tell your AI agent, once it is connected in the app under **Settings → AI agents**:

> Install people-in-space from the DevPixel community modules.

A module can draw on the display and ask web addresses for data. It can't read your files or run programs on your Mac. Every module here has been read by a person before it was added, but it is still code from somebody else, so look at the addresses it uses.

## Share yours

You don't have to know Git or write a line of code. When your agent has made a new module, it asks whether you want to share it. Say yes, and it opens the pull request for you. For a module you already have:

> Share my bus module with the DevPixel community.

Every module comes in through a pull request and has the same four files: `manifest.json`, `module.js`, `icon.svg` and `preview.png`. The conditions are in [CONTRIBUTING.md](CONTRIBUTING.md). Agents find their steps in [AGENTS.md](AGENTS.md).

## License

Everything here is under the [MIT license](LICENSE). Each module belongs to its author. DevPixel® is a registered trademark; the license doesn't cover it.
