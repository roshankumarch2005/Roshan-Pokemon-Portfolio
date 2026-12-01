# ROSHAN-OS // MON-DEX Developer Portfolio

An interactive, retro-handheld inspired **Monster-Tamer Field-Dex portfolio** built for **Roshan Kumar Chellagonda** (`EE23B009`, B.Tech. Electrical Engineering at **IIT Tirupati**).

Designed with a **100% original tactile hardware aesthetic**—pure flat matte surfaces, zero CSS gradients, crisp `2px–3px` machined corners, hard offset borders, segmented LED telemetry bars, and custom geometric SVGs with no third-party copyrighted sprites or trademarks.

---

## Key Features

- **3D Tilt Trainer Licence Card (`src/components/TrainerHero.jsx`)**
  - Spring-physics cursor-tracking 3D perspective card tilt via Framer Motion.
  - **3-Mode Portrait Switcher**: flip cleanly between **Anime Dex** illustration, **32-bit Pixel GBA** sprite art, and **Live Photo** (`src/assets/`).
  - **Active Field Companion Selector**: switch between original custom pixel companions (`VERDANT`, `IGNIBIT`, `VOLTIX`) with dynamic RPG dialogue briefs.
- **Dual-Screen Project Field-Dex (`src/components/PokedexProjects.jsx`)**
  - Interactive cartridge browser (`DEX-001` through `DEX-006`) featuring `OVERVIEW`, `BENCHMARKS`, and `STAT SPEC` views:
    1. **DEX-001 · STAR-Net (3D MRI BTP)** with an interactive **Evolution toggle** down to **Brain Tumor CNN** (`MobileNetV2` + OpenCV prototype) showing exact UCSF-BMSR benchmarks (`85.68%` Binary Mean Dice, `1.22 mm` ensemble Med HD95, `7.80 mm` Whole-Tumor HD95, `-95%` parameter compression to `1.49M` via DS-Conv3D).
    2. **DEX-002 · `AI_FoodProjectApp`** (Webstack Academy Internship — MERN + Redux Toolkit + Stripe + Groq Llama-3.1 review intelligence).
    3. **DEX-003 · `QuickAI Studio`** (PERN + Neon PostgreSQL + Clerk auth/billing + Gemini + Clipdrop).
    4. **DEX-004 · `Epione Health`** (MERN 3-role care portal with atomic slot locking + Razorpay).
    5. **DEX-005 · `Retail Analytics`** (Python, Pandas, PostgreSQL & Power BI cohort analysis).
    6. **DEX-006 · `Plate-Scan ANPR`** (OpenCV bilateral/Canny 4-point localization + EasyOCR).
- **Engineer Base Stats & Filterable Move-Pool (`src/components/MovePoolStats.jsx`)**
  - Discrete segmented LED skill gauges (`SegmentedBar.jsx`), IIT Tirupati & Telangana academic timeline, and category-filtered Move cartridges (`ALL`, `AI / 3D MED`, `FULL-STACK`, `SYSTEMS & DATA`).
- **Collector Case Badges (`src/components/GymJourney.jsx`)**
  - Interactive 6-emblem showcase with custom geometric badge SVGs covering Webstack Academy, IIT Tirupati BTP Lab, Sigma Squad AI/ML Club, Academic Affairs Council, JEE Top 1%, and Oracle OCI / Cisco certifications.
- **Debug Encounter Mini-Battle & Query Terminal (`src/components/DebugArenaAndContact.jsx`)**
  - Turn-based optimization encounter reducing a `31.2M-param` baseline U-Net down to `1.49M` params.
  - Built-in interactive CLI (`whoami`, `btp`, `intern`, `projects`, `skills`, `awards`, `contact`, `clear`) and one-click email/phone copy actions.
- **Cartridge Theme & Retro Web Audio Synth**
  - Toggle between **DARK** (Matte Graphite console) and **PAPER** (Game Boy manual ivory) in the top bar (`src/components/Navbar.jsx`), plus muted-by-default Web Audio 8-bit chiptune tones (`src/utils/soundFx.js`).

---

## Tech Stack

- **Frontend:** React 19, Vite 7
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`), custom CSS variable themes (`src/index.css`)
- **Motion & Icons:** Framer Motion (`framer-motion`), Lucide React (`lucide-react`)
- **Tooling:** ESLint 9 (`eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`)

---

## Project Structure

```text
src/
├── assets/
│   ├── roshan-real.jpg        # Live portrait
│   ├── trainer-art.jpg        # Original flat cel-shaded anime portrait
│   └── trainer-pixel.jpg      # 32-bit retro pixel portrait
├── components/
│   ├── DebugArenaAndContact.jsx
│   ├── Footer.jsx
│   ├── GymJourney.jsx
│   ├── MovePoolStats.jsx
│   ├── Navbar.jsx
│   ├── PixelSprites.jsx       # Custom SVG capture capsule, starter sprites & badge emblems
│   ├── PokedexProjects.jsx
│   ├── SegmentedBar.jsx       # Discrete segmented LED meter
│   └── TrainerHero.jsx
├── data/
│   └── trainerData.js         # Structured resume, BTP metrics, internship & project catalog
├── utils/
│   └── soundFx.js             # Lightweight Web Audio 8-bit synth tones
├── App.jsx
├── index.css
└── main.jsx
```

---

## Getting Started

```bash
# Install dependencies
npm install

# Run local development server
npm run dev

# Lint codebase
npm run lint

# Build production bundle
npm run build

# Preview production build
npm run preview
```

---

## Author

**Roshan Kumar Chellagonda** (`EE23B009`)  
B.Tech. Electrical Engineering, IIT Tirupati (2023–2027)  
Email: `ee23b009@iittp.ac.in` · GitHub: [@roshankumarch2005](https://github.com/roshankumarch2005)
