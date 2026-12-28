# RAMVERSE — Complete Project & Architecture Documentation

## 1. Project Overview
**RAMVERSE** is a high-performance, cinematic, tri-lingual (Hindi, English, Sanskrit) web experience dedicated to the epic journey of Maryada Purushottam Shri Ram — spanning his 14-year Vanvas across 10,000 kilometers, the architectural marvel of Ram Setu, and the timeless philosophy of the Ramayana.

---

## 2. Technology Stack & Key Libraries
- **Framework**: Next.js 16.5.3 (Turbopack, App Router)
- **UI & State**: React 19, TypeScript
- **Styling**: Tailwind CSS, CSS 3D (`perspective: 1400px`, `transform-style: preserve-3d`), Custom HSL Design Tokens
- **Motion & 3D Interaction**: Framer Motion, MotionValues (`useSpring`, `useTransform`, `useMotionValue`)
- **Graphics & Visual Effects**: Layered SVG vectors, HTML5 Canvas 2D, Radial Gradients & Specular Highlighting
- **Sound Synthesis**: Web Audio API (Sacred Tibetan/Vedic Singing Bowl & Temple Bell Harmonics at 216Hz)
- **Image Generation**: HTML5 Canvas Client-side Rendering (Export PNG at 2x Retina Resolution)
- **Internationalization (i18n)**: Tri-lingual context provider (`useLang`) supporting Hindi (`hi`), English (`en`), and Sanskrit (`sa`).

---

## 3. Core Features & Interactive Modules

### A. Immersive 3D Ram Vanvas Odyssey (`/journey`)
- **6-Layer 3D Forest Hero (`JourneyHero`)**:
  - Layer 6 & 5: Celestial Sky & Radiant Morning Godrays (`/images/misty-forest.png`).
  - Layer 4: Primeval Forest Floor with Illuminated Step Trail.
  - Layer 3: 2.5D Sacred Trio presence (Shri Ram with Kodanda Bow, Mata Sita, and Lakshman).
  - Layer 2: Living Environmental Particles (leaves, stardust, glowing fireflies).
  - Layer 1: Foreground Canopy Vines & High-Amplitude Parallax.
  - Spring-damped 3D Parallax Tracking reacting to cursor coordinates and device orientation.
  - Single-line Devanagari typography with guaranteed zero vowel/matra clipping.
- **3D River Crossing for Shringverpur (`RiverCrossing3D`)**:
  - Embedded inside Scene 02 (Shringverpur & Ganga Crossing).
  - Multi-wave animated 3D water surface with glistening crests.
  - 3D Ferry Boat carrying Shri Ram, Mata Sita, Lakshman, and Kewat.
  - Scroll-bound boat journey across the Holy Ganga with interactive water ripples.
- **3D Interactive Story Manuscripts (`JourneyScene`)**:
  - Real-time 3D card tilt (`rotateX`, `rotateY`, dynamic cursor gloss reflection).
  - Sacred Shloka card with Web Audio API temple chime and copy function.
  - Quick trigger to launch the Shloka Wallpaper Generator Studio for the scene's verse.
  - Expandable detailed commentary and character profile badges.
- **Living GIS Route Map (`JourneyMap`)**:
  - Animated traveling golden laser energy trail tracing the 9 major waypoints.
  - Sonar radar HUD with auto-trace cycle mode and detailed waypoint intelligence.
- **Minimal Right-Docked Progress Bar (`JourneyProgressBar`)**:
  - Vertical golden aura active tracker and smooth jump-to-scene navigation.

---

### B. Interactive 3D Ram Setu / Satellite Elevation Map (`/`)
- **3D Real-time Orbit**:
  - 360° rotation and 15°–68° tilt controls with auto-orbit mode.
- **3 Visualization Modes**:
  1. **🛰️ Satellite DEM (Digital Elevation Model)**: Topographical relief and coastal aerial contours.
  2. **🌊 Bathymetry (Depth)**: Submerged underwater depth gradients (1m to 12m) and limestone shoals.
  3. **🔬 Core Sampling (Geology)**: Drill borehole data and carbon-dating findings (~7,000+ BCE limestone).
- **5 Interactive Sonar Waypoints with Web Audio Ping**:
  - Point 01: Dhanushkodi & Arichal Munai (India)
  - Point 02: Pamban Coral Reef & Western Shoals
  - Point 03: Central Limestone Boulder Ridge (30+ submerged boulders)
  - Point 04: Porous Calcarenite "Floating Stone" Zone
  - Point 05: Talaimannar Coastline & Mannar Island (Sri Lanka)
- **Topographic Elevation / Depth Cross-Section**:
  - Dynamic profile chart showing underwater topography across the 48-kilometer crossing.

---

### C. Shloka Card Image Export / Wallpaper Generator Studio
- **Universal Studio Modal (`ShlokaGeneratorModal`)**:
  - 3 Aspect Ratios:
    - 📱 Story / Phone Wallpaper (`9:16` — `1080 × 1920`)
    - 🔲 Square Post (`1:1` — `1080 × 1080`)
    - 🖥️ Desktop Banner (`16:9` — `1920 × 1080`)
  - 4 Sacred Themes:
    - 🌙 *Midnight Gold*
    - 🪔 *Sacred Saffron*
    - 📜 *Ancient Palm-Leaf (तालपत्र)*
    - 🌌 *Celestial Navy*
  - Instant PNG Download and Copy to Clipboard.

### D. Dedicated Sacred Place Full-Details Pages (`/places/[slug]`)
- **Dynamic SSG Prerendered Pages** for all major Vanvas Tirthas (`/places/ayodhya`, `/places/shringverpur`, `/places/prayagraj`, `/places/chitrakoot`, `/places/kishkindha`, `/places/rameshwaram`, `/places/mahabalipuram`, `/places/thanjavur`, `/places/anuradhapura`, `/places/kandy-nuwara`, `/places/galle`).
- **Comprehensive 4-Tab Exploration Suite**:
  1. 📜 **Ramayana History & Valmiki Chronicles**: Detailed classical narrative, Puranic cross-references, and key historic Vanvas events.
  2. 🛕 **Key Shrines & Temples**: Sanctums, timings, and spiritual significance.
  3. 🌊 **Sacred Rituals & Living Traditions**: Holy snanam, aartis, and parikramas.
  4. 🚗 **Pilgrimage Access & How to Reach**: Nearest airports, railway stations, highway routes, and best seasons.
- **Sacred Shloka Suite & Web Audio API**: Dedicated Sanskrit verses, temple bell chime, copy button, and Wallpaper Studio integration.
- **Expedition Photo Archives & Lightbox Modal**: High-res visual galleries for each sacred destination.
- **Previous / Next Sacred Tirtha Carousel**: Seamlessly traverse the 10,000 km trail stop-by-stop.

---

## 4. Route Architecture & File Structure

```
├── app/
│   ├── layout.tsx              # Root Layout, Metadata, Theme & Language Providers
│   ├── page.tsx                # Home Landing Page (Hero, 3D Setu Map, Values, Quotes)
│   ├── journey/page.tsx        # 3D Ram Vanvas Odyssey (6-Layer Hero, Scenes, Map)
│   ├── story-experience/page.tsx # Interactive Story Navigator & Shloka Studio
│   ├── story/page.tsx          # Full Ramayana Epic Narrative
│   ├── values/page.tsx         # 8 Dharmic Core Values & Philosophical Shlokas
│   ├── places/page.tsx         # Sacred Vanvas Pilgrimage Tirthas Grid
│   ├── places/[slug]/page.tsx  # Dynamic Full-Details Pilgrimage Destination Pages
│   ├── research/page.tsx       # Scientific, Astronomical & Archaeological Evidence
│   └── about/page.tsx          # Project Vision, Sacred Architecture & Video Feature
├── lib/
│   ├── places-data.ts          # Centralized Data, History, Shlokas & Travel Info for All Tirthas
│   ├── journey-data.ts         # Route Phases, 3D Journey Timeline & Stats
│   ├── story-data.ts           # 16 Epic Story Chapters, Characters & Shlokas
│   └── i18n.ts                 # Tri-lingual UI dictionary (hi, en, sa)
├── components/
│   ├── places/
│   │   └── place-detail-page.tsx # Full Details UI (Chronicles, Shrines, Rituals, Travel)
│   ├── journey/
│   │   ├── journey-hero.tsx    # 6-Layer 3D Forest Parallax Hero
│   │   ├── river-crossing-3d.tsx # 3D Ganga River Crossing with Kewat Boat
│   │   ├── journey-scene.tsx   # 3D Tilt Manuscript Card with Wallpaper Studio
│   │   ├── journey-map.tsx     # Animated Laser Route Map & Sonar HUD
│   │   ├── journey-progress-bar.tsx # Right-Docked Progress Bar
│   │   ├── forest-particles.tsx# Canvas & CSS Atmospheric Particles
│   │   └── character-badge.tsx # Interactive Character Info Badges
│   ├── home/
│   │   └── ram-setu-3d-map.tsx # Interactive 3D Ram Setu / Satellite Elevation Map
│   └── ui/
│       └── shloka-generator-modal.tsx # Universal Wallpaper Generator Studio
```

---

## 5. Build & Deployment
- Production Build: `npm run build`
- Dev Server: `npm run dev` (Port 3000)
- Fully static SSG export capable with 0 bundle errors across all 13 routes.
