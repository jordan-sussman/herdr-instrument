# Herdr TE

A Teenage Engineering inspired layout for the [Herdr](https://herdr.dev) desktop app: a warm grey case, one orange accent, IBM Plex type, a dot-matrix HERDR wordmark and a speaker vent that glows when an agent finishes or needs you.

![Herdr TE](preview.png)

## Install

Ask your agent to add it from `herdr.dev/layouts`, or copy it by hand:

1. Copy `layouts/te.json` to `~/.config/herdr-app/layouts/`, each folder in `mods/` to `~/.config/herdr-app/mods/`, the files in `themes/` to `~/.config/herdr-app/themes/`, and `sounds/` to `~/.config/herdr-app/sounds/`.
2. Merge the `layout:te` section of `keys.json` into your own `keys.json`.
3. Put IBM Plex Sans and IBM Plex Mono (static TTFs from github.com/IBM/plex) and Doto (Google Fonts) in `~/.config/herdr-app/fonts/`. In `settings.json`, set `"font": "IBM Plex Mono"`, `"ui_font": "IBM Plex Sans"` and `"sounds": { "enabled": true, "done": "sounds/te-done.mp3", "blocked": "sounds/te-blocked.mp3" }`.
4. Restart Herdr, then switch to the layout with `ctrl-shift-l`.

[RECIPE.md](RECIPE.md) describes the whole layout, so an agent can build it from scratch.

## License

Apache License 2.0, the same license as Herdr. Some mods are changed copies of Herdr's built-in mods: see [NOTICE](NOTICE).
