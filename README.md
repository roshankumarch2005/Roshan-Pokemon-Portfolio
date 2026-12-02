# ROSHAN // POKÉDEX Developer Portfolio

An interactive **Pokémon-themed developer portfolio** built for **Roshan Kumar Chellagonda** (`EE23B009`, B.Tech. Electrical Engineering at **IIT Tirupati**).

Designed with flat matte hardware colors (zero gradients), sharp machined borders, segmented stat bars, and animated Gen-5 Pokémon sprites paired with Roshan's AI research and full-stack projects.

---

## Live Site

- **Production (Vercel):** https://roshan-pokemon-portfolio.vercel.app

---

## Key Features

- **3D Tilt Trainer Card (`src/components/TrainerHero.jsx`)**
  - Choose an active Partner Pokémon (**Pikachu `#025`**, **Charizard `#006`**, **Lucario `#448`**, **Gengar `#094`**) with live animated sprites and high-resolution artwork.
  - **3-Mode Portrait Switcher**: flip cleanly between **Photo**, **Anime**, and **Pixel GBA** portraits (`src/assets/`).
- **Visual Project Pokédex (`src/components/PokedexProjects.jsx`)**
  - Each project cartridge features its own Pokémon guardian sprite & official artwork:
    1. **`#150` Mewtwo · STAR-Net (3D MRI BTP)** with interactive **Evolution toggle** down to **`#151` Mew · Brain Tumor CNN** prototype (`85.68%` Binary Mean Dice, `1.22 mm` ensemble HD95, `7.80 mm` Whole-Tumor HD95, `-95%` compression to `1.49M` params · [Live Portal](https://starnet-btp.vercel.app/)).
    2. **`#143` Snorlax · `AI_FoodProjectApp`** (Webstack Academy Internship — MERN + Redux Toolkit + Stripe + Groq Llama-3.1 AI · [Live Demo](https://ai-food-project-app-smoky.vercel.app/)).
    3. **`#006` Charizard · `QuickAI Studio`** (PERN + Neon PostgreSQL + Clerk + Gemini + Clipdrop · [Live Demo](https://quick-ai-ai-saas-platform-sigma.vercel.app/)).
    4. **`#113` Chansey · `Epione Health`** (MERN 3-role care portal + atomic slot locking + Razorpay · [Live Demo](https://epione-frontend.vercel.app/)).
    5. **`#065` Alakazam · `Retail Analytics`** (Python, Pandas, PostgreSQL & Power BI).
    6. **`#081` Magnemite · `Plate-Scan ANPR`** (OpenCV bilateral/Canny 4-point contour + EasyOCR).
- **Tech Profile & Signature Skills (`src/components/MovePoolStats.jsx`)**
  - Segmented LED telemetry bars (`SegmentedBar.jsx`), IIT Tirupati & Telangana academic timeline, and filterable skill cards.
- **Badges & Honors (`src/components/GymJourney.jsx`)**
  - Clear, plain-language milestone badges (`INTERNSHIP`, `BTP RESEARCH`, `AI/ML CLUB`, `AAC COUNCIL`, `JEE TOP 1%`, `CERTIFICATES`) with companion sprites.
- **Double-Facing GBA Battle Stage & CLI (`src/components/DebugArenaAndContact.jsx`)**
  - Watch your Partner Pokémon's back-sprite face off against **`#089` Muk (`31.2M-UNET`)** in an interactive optimization battle, alongside a fast query terminal (`whoami`, `btp`, `intern`, `projects`, `skills`, `awards`, `clear`) and one-click contact copy actions.
- **Theme & Retro SFX Controls (`src/components/Navbar.jsx`, `src/utils/soundFx.js`)**
  - Toggle between **DARK** console mode and **PAPER** Game Boy manual mode, plus muted-by-default Web Audio 8-bit chiptune tones.

---

## Tech Stack

- **Frontend:** React 19, Vite 7
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`), custom flat CSS themes (`src/index.css`)
- **Motion & Icons:** Framer Motion (`framer-motion`), Lucide React (`lucide-react`)
- **Tooling:** ESLint 9 (`eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`)

---

## Project Structure

```text
src/
├── assets/
│   ├── roshan-real.jpg
│   ├── trainer-art.jpg
│   └── trainer-pixel.jpg
├── components/
│   ├── DebugArenaAndContact.jsx
│   ├── Footer.jsx
│   ├── GymJourney.jsx
│   ├── MovePoolStats.jsx
│   ├── Navbar.jsx
│   ├── PixelSprites.jsx
│   ├── PokedexProjects.jsx
│   ├── PokemonSpriteImg.jsx
│   ├── SegmentedBar.jsx
│   └── TrainerHero.jsx
├── data/
│   └── trainerData.js
├── utils/
│   └── soundFx.js
├── App.jsx
├── index.css
└── main.jsx
```

---

## Getting Started

```bash
npm install
npm run dev
npm run lint
npm run build
npm run preview
```

---

## Author

**Roshan Kumar Chellagonda** (`EE23B009`)  
B.Tech. Electrical Engineering, IIT Tirupati (2023–2027)  
Email: `ee23b009@iittp.ac.in` · GitHub: [@roshankumarch2005](https://github.com/roshankumarch2005)
