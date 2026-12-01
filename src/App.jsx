import { useState, useEffect } from 'react';
import { MotionConfig } from 'framer-motion';
import { STARTER_COMPANIONS } from './data/trainerData';
import Navbar from './components/Navbar';
import TrainerHero from './components/TrainerHero';
import PokedexProjects from './components/PokedexProjects';
import MovePoolStats from './components/MovePoolStats';
import GymJourney from './components/GymJourney';
import DebugArenaAndContact from './components/DebugArenaAndContact';
import Footer from './components/Footer';
import { playConfirm } from './utils/soundFx';

const SECTION_IDS = ['hero', 'dex', 'moves', 'badges', 'arena'];

export default function App() {
  const [theme, setTheme] = useState('dark');
  const [sfxEnabled, setSfxEnabled] = useState(false);
  const [activeStarter, setActiveStarter] = useState(STARTER_COMPANIONS[0]);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: 0.05 }
    );

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'paper' : 'dark'));
  };

  const toggleSfx = () => {
    setSfxEnabled((prev) => {
      const next = !prev;
      if (next) playConfirm(true);
      return next;
    });
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen relative">
        {/* Flat architectural dot/grid backdrop (pure SVG, zero CSS gradients) */}
        <svg
          className="pointer-events-none fixed inset-0 w-full h-full z-0"
          aria-hidden="true"
        >
          <defs>
            <pattern id="field-grid" width="32" height="32" patternUnits="userSpaceOnUse">
              <path
                d="M 32 0 L 0 0 0 32"
                fill="none"
                stroke="var(--grid-stroke)"
                strokeWidth="1"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#field-grid)" />
        </svg>

        <div className="relative z-10">
          <Navbar
            activeSection={activeSection}
            theme={theme}
            onToggleTheme={toggleTheme}
            sfxEnabled={sfxEnabled}
            onToggleSfx={toggleSfx}
            activeStarter={activeStarter}
          />

          <main>
            <TrainerHero
              activeStarter={activeStarter}
              onSelectStarter={setActiveStarter}
              sfxEnabled={sfxEnabled}
            />
            <PokedexProjects sfxEnabled={sfxEnabled} />
            <MovePoolStats sfxEnabled={sfxEnabled} />
            <GymJourney sfxEnabled={sfxEnabled} />
            <DebugArenaAndContact sfxEnabled={sfxEnabled} />
          </main>

          <Footer />
        </div>
      </div>
    </MotionConfig>
  );
}
