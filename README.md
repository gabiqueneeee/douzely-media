# douzely-media

Everything behind douzely.com: the sites, the films, and the sources that make them.

| Folder | What it is |
|---|---|
| `home.html` | The front page of douzely.com (served as is) |
| `sites/NAME/` | The live site NAME.douzely.com. Edit here, push, live within 5 minutes |
| `m/` | Pictures and films. Cached for a day: give every changed file a new name |
| `studio/choirbird/` | Source of the singing game |
| `studio/films/`, `studio/film/`, `studio/tools/` | Scripts, voices and 3D sources of the films |
| `studio/hero/` | Source of the front page |
| `studio/worker.mjs` | The Cloudflare Worker that serves all sites (a copy: the live one is on Cloudflare) |
| `.github/workflows/films.yml` | Draws films on up to 18 GitHub machines at once |

This repository is public. Never put client names, email addresses, keys or personal details here.

## Get a light copy

    git clone --depth 1 --filter=blob:none --sparse https://github.com/gabiqueneeee/douzely-media
    cd douzely-media && git sparse-checkout set sites studio/choirbird studio/tools .github

## Choirbird

    cd studio/choirbird && npm ci
    node ship.mjs         # builds the website into sites/choirbird/, with new file names each time
    node build.mjs art    # the claude.ai artifact, in dist-art/
    node test/forgive.mjs # a pretend singer tests the note rules
    node test/first.mjs   # a pretend singer plays a whole first visit
    node test/replay.mjs  # the replay, on a pretend iPhone with the faults real ones show
    node test/rest2.mjs   # every other room

Add `?speed` to the address (or tap the name four times) to see how fast a device draws.

## Draw a film

Write the film's name in `studio/DRAW` and push, or start "Draw films" by hand in Actions.
