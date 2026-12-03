# Herdr TE

A Teenage Engineering inspired layout for [Herdr](https://herdr.dev). It looks like a small piece of hardware: a warm grey case, one orange accent and a dot-matrix wordmark, in light or dark.

Agents show a turning tape reel while they work and a steady lamp when they're done or need you. A speaker vent in the sidebar glows green when an agent finishes and red when one needs you, with a short sound to match.

![Herdr TE](preview.png)

## Install

The easy way: ask your agent to add `herdr.dev/layouts/jordan-sussman/herdr-te`.

By hand:

1. Copy `layouts/`, `mods/`, `themes/` and `sounds/` into `~/.config/herdr-app/`.
2. Merge the `layout:te` section of `keys.json` into your own `keys.json`.
3. Add the fonts to `~/.config/herdr-app/fonts/`: IBM Plex Sans and IBM Plex Mono (the static TTFs from github.com/IBM/plex) and Doto (Google Fonts). Then set `"font": "IBM Plex Mono"` and `"ui_font": "IBM Plex Sans"` in `settings.json`.
4. To get the sounds, add `"sounds": { "enabled": true, "done": "sounds/te-done.mp3", "blocked": "sounds/te-blocked.mp3" }` to `settings.json`.
5. Restart Herdr and switch layouts with `ctrl-shift-l`.

To build it from scratch, give your agent [RECIPE.md](RECIPE.md).

## License

Apache License 2.0, the same as Herdr. Some mods are changed copies of Herdr's built-in mods: see [NOTICE](NOTICE).
