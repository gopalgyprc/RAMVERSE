# RAMVERSE

RAMVERSE explores Shri Ram’s journey through the Ramayana in Hindi, English and Sanskrit. Visitors can read the story, follow the illustrated Journey, explore pilgrimage sites and study the traditions associated with each region.

## Explore the website

| Route | Experience |
| --- | --- |
| `/` | Introduction, journey overview, regional phases, sacred places, Ram Setu visualization and gallery |
| `/story-experience` and `/story` | A 16-chapter reader with artwork, dialogue, shlokas and reflections |
| `/journey` | Nine illustrated scenes, a route overview, character profiles and a verse wallpaper creator |
| `/phase/[slug]` | Northern, southern and Lanka chapters of the journey |
| `/places` and `/places/[slug]` | Pilgrimage directory and individual place guides |
| `/map` and `/map/[slug]` | Animated regional satellite map and nine destination guides with pilgrimage links |
| `/values` | Ethical themes and lessons from the Ramayana |
| `/research` | Research and reference material |
| `/about` | Background on RAMVERSE and its source material |

The shared navigation includes language and experience switches. The language provider stores the selected language in the browser. Hindi is the default.

## Run locally

Use Node.js 22.9 or later and npm. The project uses Next.js 16.5.3, React 19, TypeScript, Tailwind CSS, Framer Motion and MapLibre GL JS 5.24.2. The npm lockfile pins dependencies.

```sh
npm ci
npm run dev
```

Open http://localhost:3000. The optional `NEXT_PUBLIC_SITE_URL` sets the base URL for metadata. The satellite map requires no API key.

## Project structure

- `app/` contains App Router pages, metadata, the shared layout and global CSS.
- `components/` holds navigation, language switching and the home, story, journey, place, phase and map interfaces.
- `lib/` holds multilingual text, story and place data, the map destinations and playback logic.
- `public/` supplies local fonts, artwork, video and satellite tiles.
- [Project architecture notes](RAMVERSE_PROJECT_DOCUMENTATION.md) cover the original interactive modules.

## Sacred journey map

The tour starts automatically at Ayodhya. It proceeds through Shringaverpur, Prayagraj, Chitrakoot, Dandakaranya, Panchavati, Kishkindha, Rameswaram and Lanka, then repeats from Ayodhya. Each transition takes about 2.5 seconds and each destination card stays open for eight seconds. Reduced motion skips the camera animation.

Use Pause, Resume, Previous, Next, Restart or the destination list. Selecting a stop preserves the current playback state. Opening a guide and returning restores that stop paused. Background tabs pause playback.

The interactive view supports dragging, the zoom buttons, Ctrl or Command with the mouse wheel, and pinch zoom. A plain wheel scroll moves the page. The destination popup appears beside the active marker, with a compact name label on narrow screens.

If WebGL or initial imagery fails, a local 2D view keeps the route and playback controls available. Its 16 JPEGs in `public/images/map/blue-marble/` cover zoom level 5, rows 12–15 and columns 21–24. The filenames use row and column order. Manual zoom and panning require the interactive view.

The continuous gold route illustrates approximate modern locations and traditional associations. Dandakaranya and Lanka use regional centers. The guides distinguish epic accounts from contemporary pilgrimage sites and link to the [Valmiki Ramayana index](https://heritage.iitk.ac.in/VRAM) and regional sources. The artwork comes from `public/images/journey/`.

Satellite imagery comes from NASA’s Global Imagery Browse Services (GIBS), part of the Earth Science Data and Information System (ESDIS). Blue Marble is a regional composite with a maximum native zoom of 8. See [NASA imagery guidance](https://nasa-gibs.github.io/gibs-api-docs/).

## Production checks

Run the separate type check because the Next.js configuration skips type validation during builds.

```sh
npm audit
npx tsc --noEmit --incremental false
npm run build
npm start
```

Check the main pages and navigation in all three languages. On desktop and mobile, verify the map loops, the controls work, and the card leaves the route visible. Check the detail and return links, zoom, fullscreen and the local fallback. Review the Sanskrit wording and religious references before public release.
