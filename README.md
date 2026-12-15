# Instrument

<b>Give your agents an instrument.</b><br>Instrument is a redesign of [Herdr](https://herdr.dev), styled like a piece of hardware, with tape reels and status lights that show what your agents are doing.

![Instrument](preview.png)

## Highlights

- A redesign of Herdr: layout, themes, fonts, animations and sounds
- A dial up top that shows the most urgent thing your agents are doing
- Tape reels that spin while agents work, and status lights for everything else
- A speaker vent that glows when an agent finishes or needs you
- A chime when an agent finishes or needs you, with a mute button
- Light and dark themes, plus a light theme with dark terminals, switched from the sidebar
- Built-in file explorer, search, git and a code editor
- Space keycaps with `⌃1`–`⌃9` shortcuts
- A sidebar that folds to a narrow rail with `⌘B`

## The dial

The dial is the orange circle next to the vent. It follows the most urgent thing your agents are doing.

| State | What the dial does |
|---|---|
| **Pulsing** | An agent needs you |
| **Spinning** | An agent is working |
| **Blue dot** | An agent is done |
| **Still** | All agents are idle |

## Install

The easy way: ask your agent to add `herdr.dev/layouts/jordan-sussman/herdr-instrument`.

By hand:

1. Copy `layouts/`, `mods/`, `themes/` and `sounds/` into `~/.config/herdr-app/`.
2. Merge the `layout:instrument` section of `keys.json` into your own `keys.json`.
3. Add the fonts to `~/.config/herdr-app/fonts/`: IBM Plex Sans and IBM Plex Mono (the static TTFs from github.com/IBM/plex) and Doto (Google Fonts). Then set `"font": "IBM Plex Mono"` and `"ui_font": "IBM Plex Sans"` in `settings.json`.
4. To get the sounds, add `"sounds": { "enabled": true, "done": "sounds/instrument-done.mp3", "blocked": "sounds/instrument-blocked.mp3" }` to `settings.json`.
5. Restart Herdr and switch layouts with `ctrl-shift-l`.

To build it from scratch, give your agent [RECIPE.md](RECIPE.md).

The look borrows from Teenage Engineering hardware. Instrument is an unofficial project and is not affiliated with or endorsed by Teenage Engineering.

## License

Apache License 2.0, the same as Herdr. Some mods are changed copies of Herdr's built-in mods: see [NOTICE](NOTICE).
