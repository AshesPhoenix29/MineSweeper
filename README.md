# MineSweeper Arcade

A responsive, browser-based Minesweeper game built with plain HTML, CSS, and JavaScript. It runs entirely in the browser: there is no server-side game backend, database, account, or build step.

**Live demo:** https://AshesPhoenix29.github.io/MineSweeper/

## How the game works

The game logic is in [`script.js`](./script.js). Each board is a two-dimensional array of cells. A cell tracks whether it contains a mine, has been revealed or flagged, and how many neighboring mines it has.

- **Difficulties:** Easy is 9 × 9 with 10 mines; Medium is 16 × 16 with 40 mines; Hard is 16 × 30 with 99 mines.
- **Safe first reveal:** Mines are placed only after the first reveal, and the clicked cell is excluded from mine placement.
- **Neighbor counts:** The game checks the eight cells around each cell and displays the number of nearby mines.
- **Empty-area reveal:** Revealing a cell with no neighboring mines uses a flood-fill traversal to reveal connected safe cells.
- **Flags:** Flags can be toggled on unrevealed cells. The mines-left and flags counters update as flags are added or removed.
- **Timer and game states:** The timer starts on the first reveal and stops when the game ends. Revealing every safe cell wins; revealing a mine loses. The result screen offers board inspection, replay, and a random Swiftie reference.
- **Sound:** Optional tones are generated in the browser with the Web Audio API; no audio files or server are used.
- **Swiftie Easter eggs:** Wins and losses choose from 50+ original, outcome-aware references, with rarity weighting and session-level repeat avoidance. Achievements include loss streaks, a comeback, all-difficulty wins, incorrect flags, and a rare Woodvale surprise; broken multi-win streaks also get a tailored reference. Fastest win times are tracked separately for each difficulty.

Swiftie progress and best times are stored in this browser's local storage; they are not sent to a server. Restarting an unfinished board does not count as a completed round. The Swiftie references are fan-made, and the game is not affiliated with or endorsed by Taylor Swift or her team.

The board is drawn on a `<canvas>`. The page structure is in [`index.html`](./index.html), and the layout, colors, and responsive styling are in [`style.css`](./style.css).

## Play on desktop

1. Open the game page in a modern browser.
2. Choose Easy, Medium, or Hard.
3. **Left-click** a tile to reveal it.
4. **Right-click** a tile to add or remove a flag.
5. Use **Restart** to reset the current difficulty or **New game** to start a fresh board.

## Play on mobile

1. Open the game link in your mobile browser.
2. Tap a tile to reveal it.
3. To flag a tile, tap **Flag mode**, then tap the tile. Tap **Flag mode** again to return to revealing tiles.
4. Use **Restart** or **New game** as needed.

The page adapts to narrow screens. The Hard board is wider than a phone screen, so scroll horizontally in the board area to see all its columns; the page can also scroll vertically.

## Run locally

You can open `index.html` directly in a browser. Alternatively, from this folder start a simple local web server:

```powershell
py -m http.server 8000
```

Then visit `http://localhost:8000` in your browser. Stop the server with `Ctrl+C`.

## Deploy with GitHub Pages

The game is deployed at:

```text
https://AshesPhoenix29.github.io/MineSweeper/
```

GitHub Pages serves this static site, so no backend hosting or build step is required. The repository root contains all required game files and images:

- `index.html`
- `script.js`
- `style.css`
- `flag.png`
- `Boom.png`
- `Redirect Notice.png`

GitHub Actions discovers workflows from `.github/workflows/`. This repository uses [`.github/workflows/pages.yml`](./.github/workflows/pages.yml), which:

- Runs on pushes to `main` and on manual workflow dispatch
- Enables GitHub Pages when needed
- Uploads the repository root as the Pages artifact
- Deploys the artifact to GitHub Pages

In the repository, open **Settings → Pages** and confirm **GitHub Actions** is selected as the deployment source. The workflow can also be started manually from **Actions → Deploy Minesweeper to GitHub Pages → Run workflow**.
