<div align="center">

<a href="https://lisaliu060306-art.github.io/window-seat/"><img src="docs/title.webp" width="100%" alt="The Window Seat title screen: a plane window looking out on a changing painted scene, beside a menu of ticket-shaped buttons"></a>

<h1>Window Seat</h1>

<b>A painted 3D map of the world, for anyone who can't travel it yet.

Try it here: https://lisaliu060306-art.github.io/window-seat
</b>

503 places at their real locations. 162 grand halls to step into.<br>Every scene is drawn by code.

<a href="https://lisaliu060306-art.github.io/window-seat/"><img src="docs/button-play.png" width="230" alt="Play now"></a>
<a href="#how-to-play"><img src="docs/button-how.png" width="230" alt="How to play"></a>
<a href="#add-a-place"><img src="docs/button-add.png" width="230" alt="Add a place"></a>

</div>

## Look outside

Click a window to fly straight there.

<table>
<tr>
<td align="center" width="33%"><a href="https://lisaliu060306-art.github.io/window-seat/#halongbay"><img src="docs/halongbay.webp" width="250" alt="Ha Long Bay seen through a plane window"></a><br><b>Ha Long Bay</b><br>Vietnam</td>
<td align="center" width="33%"><a href="https://lisaliu060306-art.github.io/window-seat/#fushimiinari"><img src="docs/fushimiinari.webp" width="250" alt="Fushimi Inari seen through a plane window"></a><br><b>Fushimi Inari</b><br>Japan</td>
<td align="center" width="33%"><a href="https://lisaliu060306-art.github.io/window-seat/#auroraoverlapland"><img src="docs/auroraoverlapland.webp" width="250" alt="Lapland seen through a plane window"></a><br><b>Lapland</b><br>Finland</td>
</tr>
<tr>
<td align="center" width="33%"><a href="https://lisaliu060306-art.github.io/window-seat/#lavenderofvalensole"><img src="docs/lavenderofvalensole.webp" width="250" alt="Valensole seen through a plane window"></a><br><b>Valensole</b><br>France</td>
<td align="center" width="33%"><a href="https://lisaliu060306-art.github.io/window-seat/#tajmahal"><img src="docs/tajmahal.webp" width="250" alt="Taj Mahal seen through a plane window"></a><br><b>Taj Mahal</b><br>India</td>
<td align="center" width="33%"><a href="https://lisaliu060306-art.github.io/window-seat/#venicegrandcanal"><img src="docs/venicegrandcanal.webp" width="250" alt="Venice seen through a plane window"></a><br><b>Venice</b><br>Italy</td>
</tr>
</table>

## How to play

<table>
<tr>
<td align="center" width="33%"><img src="docs/how1.webp" width="250" alt="1. Pick a place"><br><b>1. Pick a place</b><br>Drag and zoom the map, search by name or country, or take a surprise flight.</td>
<td align="center" width="33%"><img src="docs/how2.webp" width="250" alt="2. Watch the film"><br><b>2. Watch the film</b><br>Each place opens like a short film, with captions.</td>
<td align="center" width="33%"><img src="docs/how3.webp" width="250" alt="3. Change the light"><br><b>3. Change the light</b><br>Switch between Morning, Golden and Night.</td>
</tr>
<tr>
<td align="center" width="33%"><img src="docs/how4.webp" width="250" alt="4. Walk around"><br><b>4. Walk around</b><br>Use W A S D or the arrow keys, and drag to look. Phones get arrows on screen.</td>
<td align="center" width="33%"><img src="docs/how5.webp" width="250" alt="5. Go inside"><br><b>5. Go inside</b><br>Cathedrals, mosques, temples and palaces have grand halls.</td>
<td align="center" width="33%"><img src="docs/how6.webp" width="250" alt="6. Find Pip"><br><b>6. Find Pip</b><br>A small yellow bird hides in every place. Tap it to mark your passport.</td>
</tr>
</table>

## Fill your passport

Every place you visit adds a stamp, and stamps raise your rank.

| Stamps | Rank |
|---:|:---|
| 0 | Dreamer |
| 1 | First flight |
| 10 | Explorer |
| 30 | Globetrotter |
| 75 | Navigator |
| 150 | Captain |
| 300 | Legend |
| 503 | Seen it all |

![The painted world map](docs/map.jpg)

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

<details>
<summary>Publishing with GitHub Pages</summary>

In **Settings**, then **Pages**, set **Source** to **GitHub Actions**. Every push to `main` then tests, builds and publishes the site. You can also start it by hand from the **Actions** tab.

If you prefer **Deploy from a branch** (`main`, `/ (root)`), GitHub shows the `index.html` in the project root instead. Run `npm run build` and commit that file after each change.

</details>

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

<details>
<summary>What each file does</summary>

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

</details>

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
