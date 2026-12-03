# Instrument

A light, calm, minimal layout inspired by Teenage Engineering hardware. Warm grey case, one orange accent, IBM Plex type and a dot-matrix HERDR wordmark. The sidebar has a speaker vent that glows green when an agent finishes and red when one needs you. Agents show a turning tape reel while they work and steady lamps for everything else. A dark theme is one click away. Files, search, Git and a code editor are built in, and a chime sounds when an agent finishes or needs you.

![Instrument](preview.png)

## What you see

Left to right: a 268 px sidebar, then the work area (a 46 px tab row over the sheet), with 8 px of chrome around the sheet.

**Sidebar** (surface `#eeece7`, rounded 12 px on the right):

- **Top row, 46 px.** On macOS, the window buttons sit at the left, **HERDR** sits centered in Doto Bold at 20 px, and the fold button is at the right (16 px from the edge). In full screen or on other systems, a search field takes the row, and HERDR moves down next to the icon at 26 px.
- **Icon row, 48 px.** A 28 px orange (`#ff5a14`) circle with a dark dot (the logo mark). Next to it is the vent: 7 rows of 4 px round holes with 3 px gaps, in the border color `#cfccc4`. The vent fills the row, uses only whole holes and keeps equal space on both sides (about 19 px).
- **SPACES**, an 11 px IBM Plex Mono label with a + button. Each space is a row with a 9 px rounded-square color mark (orange, yellow `#f2b300`, green, blue `#2c5cff`, grey or ink), the name, the git branch, and a keycap with its shortcut (⌃1, ⌃2…). The keycap is a 20 px two-layer cap: the border color behind, a white face on top, in Plex Mono 10.5 px.
- **AGENTS**, with a count and a sort button. When sorted by status, the agents group under "Needs you", "Working", "Done" and "Idle" (idle folds away). Each row has the agent's icon, its space and tab, its age in Plex Mono, and its status mark at the right edge.
- **Foot, 32 px**, behind a hairline: the machine picker ("This computer") on the left. On the right are sound, theme and settings buttons.

**Tab row, 46 px:** pill tabs, 22 px high. The active tab is orange with dark text, and the others are outlined. A + button follows the tabs, and Files / Search / Git sit at the right in one pill group. With no tabs, the + lines up with the sheet's left edge.

**Sheet** (background `#eeece7`, 11 px corners): the panes. Each pane has a 32 px header with a bold two-digit channel number (`01`, `02`… per tab), the program and the folder in Plex Mono capitals. The focused pane gets a 1 px deep-orange (`#c43a00`) line. A 368 px panel on the right (280 px to 900 px) shows Files, Search or Git.

**Type:** IBM Plex Sans for the UI, IBM Plex Mono for terminals, labels and the editor, and Doto for HERDR.

**Themes:** `instrument-light` (chrome `#d9d7d1`, ink `#141414`, dim `#615e54`) and `instrument-dark` (chrome `#0f0f0e`, surface `#1a1917`, ink `#f0eee8`). Status colors: working green `#1c9a51` (dark `#26c066`), needs you `#c43a00` (dark `#ff5a14`), done blue `#2c5cff`, idle `#8e8775`. `instrument-light-ink` is the light theme with dark terminals.

## How it behaves

- **Working:** a 12 px green tape reel (a disc with an off-center hole) turns once every 1.4 s. This shows in the agent row, the tab pill and the pane header.
- **Needs you:** a steady 8 px deep-orange lamp, with "Needs you" in 11 px medium beside it in full rows.
- **Done:** a steady 8 px blue lamp.
- **Idle:** an 8 px ring in the idle color.
- **The logo mark** follows the most urgent state: it pulses for needs you, shows a spinning orbit while working, and turns into a blue dot for done.
- **The vent:** when any agent in any space finishes (working → done, or working → idle when you were watching it) or needs you, the holes glow softly 3 times in 2.7 s, green or red. Needs you wins. The glow is a smooth fade between the hole color and the status color, redrawn every 40 ms.
- **Sounds:** Herdr plays `sounds/instrument-done.mp3` (rising square blips) and `sounds/instrument-blocked.mp3` (falling blips). When you watched an agent finish, Herdr stays silent, so the sidebar plays the done sound itself, and the sound always matches the glow. The sound button mutes both sounds (it writes `sounds.enabled` in `settings.json`). The glow keeps going.
- **The fold button** (or ⌘B) folds the sidebar to a 76 px rail. The rail shows the logo mark, a 7 × 3 vent, the expand and + buttons side by side, 52 px space and agent cells (color mark left, status mark right) and sound / theme / settings in the foot.
- **Theme button** opens a small popup: light, dark, or match the system, and dark or matching terminals for the light theme.
- **⌘/** opens the keyboard shortcuts in a dialog with 12 px corners.
- **Space colors:** right-click a space for its menu. The color row is ordered orange, yellow, green, blue, grey, ink.
- **Files and Search** open a file in an editor pane next to the terminal. **Git** follows the focused pane's folder. When the editor has focus, it follows the folder of the editor's file. Git refreshes as soon as you save.
- Every clickable item shows the pointing-hand cursor.

## Built from

- `layouts/instrument.json`: a root row of `sidebar` (column: `sidebar-top` 46 px → `instrument-side {part: "top"}`; `sidebar-lists` with `spaces` and `agents` blocks, weight 1, min 90, → `instrument-side {part: "spaces" | "agents"}`; `sidebar-footer` 32 px → `instrument-side {part: "foot"}`) and `work` (column: `tabs` 46 px → `instrument-tabs`; `work-body` row with `sheet-left-margin` 8 px, `sheet`, `sheet-right-margin` 8 px; `work-bottom` 8 px). `sheet` is a row of `main-stack` and `panel`. `main-stack` is a stack of the `main` tab block (`instrument-pane` headers 32 px high) and `empty` (a column with `background: "background"` holding `instrument-empty`). `panel` is a stack of `instrument-files`, `instrument-search` and `instrument-changes`, all `bare`. Option `pane_gaps` (off / 4 / 8 / 12) gives rounded, gapped panes, and 11 px corners on `empty`. `instrument-tabs` selects `empty` when no space is open and `main` otherwise.
- Mods: `instrument-side` (sidebar: `main.js`, `spaces.js`, `agents.js`, `menus.js`, `sidebar.js`, plus SVGs `reel`, `orbit`, `sound-on`, `sound-off`, `contrast`), `instrument-tabs`, `instrument-pane`, `instrument-files`, `instrument-search`, `instrument-changes`, `instrument-editor`, `instrument-empty` (the "No space open" sheet), `instrument-help` (dialog 640 × 520) and `instrument-theme` (popup 280 × 184). Most are clones of the shipped `sheet-*`, `files`, `changes` and `help` mods, version 0.1.19.
- Shipped art it borrows: `mods/workspace-chrome/*.svg` (chevrons, plus, pin, sidebar), `mods/tabs/win-*.svg`, `mods/pane/*`.
- `herdr` calls: `agents`, `spaces`, `panes`, `layout`, `theme`, `settings`, `shared` / `setShared`, `playSound`, `openOverlay`, `run` (`layout.resize`, `layout.show`, `layout.hide`, `layout.select`, `pane.focus`, `pane.split`, `space.select`, `space.new`, `app.settings`), `readTextFile` / `writeTextFile` (the editor, and `settings.json` for the sound switch), `exec` (`git`, `rg`, `sh`) and `hc` (machines and pins).
- `themes/instrument-light.json`, `instrument-dark.json` and `instrument-light-ink.json`. `sounds/instrument-done.mp3` and `instrument-blocked.mp3`. `keys.json`: a `layout:instrument` section mapping `cmd-/` and `cmd-shift-/` to `mod.open:instrument-help`.
- Fonts (not included, all free): IBM Plex Sans and IBM Plex Mono from github.com/IBM/plex (use the **static** TTFs, because the variable ones give no weights), and Doto from Google Fonts. Put them in `fonts/` and set `"font": "IBM Plex Mono"` and `"ui_font": "IBM Plex Sans"` in `settings.json`.
- `settings.json` for the sounds: `"sounds": { "enabled": true, "done": "sounds/instrument-done.mp3", "blocked": "sounds/instrument-blocked.mp3" }`.

## Watch out

- Fonts load only when Herdr starts: restart after adding them.
- A block can't have corners, and a rounded parent turns off the pane corners. So the empty sheet is a sibling of `main` in a stack, not a parent: the `empty` column carries the corners, and it needs its own `background` or the corners don't draw.
- The editor can't build its `EditorState` during `render`. It rebuilds in `cx.spawn`, after a short `await cx.sleep(16)`, when the theme changes, so the syntax colors follow light and dark. A theme switch clears undo history.
- The bundled editor grammars cover only bash, html, json, markdown and yaml. Other files open without colors.
- `fs/promises` has no `appendFile`, so log with `exec` while debugging, or saves break.
- The vent counts whole holes from its measured width, `on_size_change` ÷ zoom. Without that, the left column clips.
- Repos with more than 4096 folders get no folder watch: Files and Git fall back to a 10 s poll.
- Editing `keys.json` stops Herdr from adding new default shortcuts on upgrade. Merge only the `layout:instrument` section.
- With several editors open, Git follows the file opened last.

## Done when

- `herdr-app check` passes for every `instrument-*` mod, and `layout.switch {"name": "instrument"}` shows the layout with no errors in `herdr-app status`.
- HERDR is centered in the top row on macOS, and the vent fills the icon row with whole holes and equal side gaps.
- A working agent shows a turning green reel in its row, its tab and its pane header. A blocked one shows a deep-orange lamp and "Needs you".
- When an agent finishes, the vent glows green 3 times and the done sound plays, whether or not you're watching that agent. Needs you glows red.
- The sound button mutes the sounds and keeps the glow.
- Folding the sidebar gives the 76 px rail with the logo mark, a small vent, expand and + side by side, and sound / theme / settings in the foot.
- With no space open, the sheet has 11 px corners and the + lines up with its left edge.
- Switching to dark recolors the editor's syntax colors without reopening the file.
