# Window Seat

**A painted 3D map of the world, for anyone who can't travel it yet.**

**[Open Window Seat](https://lisaliu060306-art.github.io/window-seat/)**

Window Seat puts 503 landmarks and natural wonders at their real locations on an illustrated map. Pick one and it opens like a short film. Then you can walk around, change the time of day, or step into one of 162 grand halls. It runs in the browser, and every scene is drawn by code.

![The world map](docs/map.jpg)

| | |
|---|---|
| ![Ha Long Bay at golden hour](docs/halongbay.jpg) Ha Long Bay | ![Inside Notre-Dame](docs/notredamedeparis.jpg) Notre-Dame, imagined interior |
| ![A lantern-lit hall](docs/forbiddencity.jpg) Forbidden City, imagined interior | ![Lavender fields](docs/lavenderofvalensole.jpg) Valensole |
| ![Aurora over igloos](docs/auroraoverlapland.jpg) Lapland | ![Red shrine gates](docs/fushimiinari.jpg) Fushimi Inari |

## What you can do

- **Explore the map.** Zoom, search by name or country, filter by type, or press **Surprise me**.
- **Watch the film.** Each place plays through several views with short captions.
- **Walk around.** Use W A S D or the arrow keys and drag to look. Phones get on-screen arrows.
- **Change the light.** Choose Morning, Golden or Night.
- **Go inside** cathedrals, mosques, temples, palaces and ancient sites.
- **Collect stamps** in your passport, save postcards, and find Pip, the small yellow bird hidden in every place.

## Run it on your computer

You need [Node.js](https://nodejs.org) 20 or newer.

```bash
npm install
npm start
```

Then open http://localhost:3000.

| Command | What it does |
|---|---|
| `npm start` | Builds the page and serves it locally |
| `npm run build` | Writes one self-contained page to `index.html` |
| `npm test` | Builds all 503 landmark models and fails if any break |
| `npm run check` | Lists which country each coordinate falls in, to catch typos |

## Put it online

In **Settings**, then **Pages**, set **Source** to **GitHub Actions**. Every push to `main` then tests, builds and publishes the site. You can also start it by hand from the **Actions** tab.

If you prefer **Deploy from a branch** (`main`, `/ (root)`), GitHub shows the `index.html` in the project root instead. Run `npm run build` and commit that file after each change.

## Add a place

Every place is one line in [`src/places.txt`](src/places.txt):

```text
*Taj Mahal|Agra, India|27.175,78.042|mosque:m=4,c=#f7f1e6,d=#f7f1e6,o=1,taj=1|gyu|First fact.|Second fact.
```

| Part | Meaning |
|---|---|
| `*` | Optional. Shows the place first when the map is crowded |
| Name, location | Shown on the map and in the title |
| `27.175,78.042` | Latitude, longitude |
| `mosque:m=4,...` | Model type and its settings, such as colors and number of minarets |
| `gyu` | Surroundings, one letter each (see below) |
| Two facts | Captions for the first two views |

**Surroundings.** Start with the ground: `g` grass, `d` desert, `s` snow, `c` paved, `w` coast, `i` island. Then add any of: `w` water, `m` mountains, `h` hills, `t` trees, `y` cypresses, `p` palms, `l` cherry blossom, `f` forest, `u` reflecting pool, and a town in the style `b` European, `a` desert, `j` East Asian or `k` high-rise.

The model types are the functions in `src/built.js` and `src/wild.js`.

## How it works

| File | Job |
|---|---|
| `src/places.txt` | The 503 places |
| `src/kit.js` | Modelling tools: walls, domes, roofs, trees, terrain |
| `src/built.js`, `src/wild.js` | Landmark models, from pagodas to volcanoes |
| `src/map.js` | The illustrated world map |
| `src/place.js` | Scenery, skies, grass, water, cameras and walking |
| `src/inside.js` | The five interior styles |
| `src/engine.js` | Shared materials, and the ink and watercolor look of the map |
| `src/cine.js` | The painted film look: sunbeams, haze, glow and brush strokes |
| `src/main.js`, `src/page.html` | Interface |

It is built with [three.js](https://threejs.org) and custom shaders, and bundled with [esbuild](https://esbuild.github.io). There are no image or 3D model files in the app.

Passport stamps are saved in the visitor's browser. When the page runs as a Claude artifact, they are saved to that person's private storage there instead.

## Good to know

- **These are artistic miniatures, not replicas.** Similar places share a base model with different shapes and colors, and the interiors are imagined.
- **The facts have not been professionally checked.** Please verify them before using them for school or publishing. Corrections are welcome.
- **It needs a reasonably modern graphics chip.** The page lowers its own sharpness when it runs slowly.
- Fonts load from Google Fonts. If they are blocked, the page uses standard fonts.

## Credits

- Coastlines: [Natural Earth](https://www.naturalearthdata.com), through [world-atlas](https://github.com/topojson/world-atlas)
- 3D: [three.js](https://github.com/mrdoob/three.js) (MIT License)
- Designed and built with Claude

No license has been chosen for this project yet.
