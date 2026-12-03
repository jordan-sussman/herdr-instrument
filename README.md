# Instrument

A Teenage Engineering inspired layout for the [Herdr](https://herdr.dev) desktop app. It's calm, hardware-like and easy to read at a glance.

![Instrument](preview.png)

## Features

- Light and dark themes, plus a light theme with dark terminals, switched from the sidebar
- A turning tape reel while agents work, and status lights for needs you, done, and idle
- An animated dial that pulses, spins, or changes color to show your most urgent agent
- A speaker vent that glows and chimes when an agent finishes or needs you, with a mute button
- Built-in file explorer, search, Git and a code editor
- Space keycaps with ⌃1–⌃9 shortcuts
- A sidebar that folds to a narrow rail with ⌘B

## Install

The easy way: ask your agent to add `herdr.dev/layouts/jordan-sussman/herdr-instrument`.

By hand:

1. Copy `layouts/`, `mods/`, `themes/` and `sounds/` into `~/.config/herdr-app/`.
2. Merge the `layout:instrument` section of `keys.json` into your own `keys.json`.
3. Add the fonts to `~/.config/herdr-app/fonts/`: IBM Plex Sans and IBM Plex Mono (the static TTFs from github.com/IBM/plex) and Doto (Google Fonts). Then set `"font": "IBM Plex Mono"` and `"ui_font": "IBM Plex Sans"` in `settings.json`.
4. To get the sounds, add `"sounds": { "enabled": true, "done": "sounds/instrument-done.mp3", "blocked": "sounds/instrument-blocked.mp3" }` to `settings.json`.
5. Restart Herdr and switch layouts with `ctrl-shift-l`.

To build it from scratch, give your agent [RECIPE.md](RECIPE.md).

Instrument is a fan project. It is not affiliated with or endorsed by Teenage Engineering.

## License

Apache License 2.0, the same as Herdr. Some mods are changed copies of Herdr's built-in mods: see [NOTICE](NOTICE).
