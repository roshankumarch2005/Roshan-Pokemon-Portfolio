import { motion as Motion } from 'framer-motion';
import { Volume2, VolumeX, Sun, Moon } from 'lucide-react';
import { PokeBallIcon } from './PixelSprites';
import PokemonSpriteImg from './PokemonSpriteImg';
import { playBlip } from '../utils/soundFx';

const NAV_ITEMS = [
  { id: 'hero', label: 'TRAINER' },
  { id: 'dex', label: 'POKÉDEX' },
  { id: 'moves', label: 'SKILLS' },
  { id: 'badges', label: 'BADGES' },
  { id: 'arena', label: 'BATTLE' },
];

export default function Navbar({
  activeSection,
  theme,
  onToggleTheme,
  sfxEnabled,
  onToggleSfx,
  activePartner,
}) {
  const scrollTo = (id) => {
    playBlip(sfxEnabled);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <header className="sticky top-0 z-50 border-b-2 border-[var(--border-ink)] bg-[var(--bg-surface)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 sm:h-[72px] flex items-center justify-between gap-3">
        {/* Brand + Live Mini Partner Sprite */}
        <button
          type="button"
          onClick={() => scrollTo('hero')}
          className="flex items-center gap-2.5 text-left cursor-pointer"
        >
          <PokeBallIcon size={28} accent={activePartner?.color || 'var(--crimson)'} />
          <div>
            <div className="flex items-center gap-2">
              <span className="font-pixel text-sm sm:text-base tracking-tight text-[var(--text-main)]">
                ROSHAN
              </span>
              <span className="hidden sm:inline-block px-1.5 py-0.5 text-xs font-mono font-bold bg-[var(--crimson)] text-white rounded-[2px]">
                POKÉDEX
              </span>
            </div>
            <p className="text-xs font-mono text-[var(--text-muted)] tracking-wider hidden sm:block">
              EE23B009 // IIT TIRUPATI
            </p>
          </div>
        </button>

        {/* Smooth sliding navigation */}
        <nav className="hidden md:flex items-center gap-1 p-1 bg-[var(--bg-inset)] border-2 border-[var(--border-ink)] rounded-[3px]">
          {NAV_ITEMS.map((item) => {
            const active = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollTo(item.id)}
                className={`relative px-3.5 py-1.5 font-mono text-xs sm:text-sm font-semibold rounded-[2px] cursor-pointer transition-colors ${
                  active ? 'text-white' : 'text-[var(--text-muted)] hover:text-[var(--text-main)]'
                }`}
              >
                {active && (
                  <Motion.span
                    layoutId="nav-active-tab"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 bg-[var(--crimson)] rounded-[2px]"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Companion Indicator + Theme + Sound */}
        <div className="flex items-center gap-2">
          {activePartner && (
            <div
              className="hidden lg:flex items-center gap-1.5 px-2.5 py-1 bg-[var(--bg-inset)] border border-[var(--border-ink)] rounded-[2px]"
              title={`Active Partner: ${activePartner.name}`}
            >
              <PokemonSpriteImg
                dexId={activePartner.dexId}
                variant="animFront"
                alt={activePartner.name}
                className="w-7 h-7"
              />
              <span className="font-pixel text-xs text-[var(--text-main)]">
                {activePartner.name}
              </span>
            </div>
          )}

          <button
            type="button"
            onClick={() => {
              playBlip(sfxEnabled);
              onToggleTheme();
            }}
            className="dex-btn px-3 py-2 bg-[var(--bg-card)] text-[var(--text-main)] font-mono text-xs sm:text-sm font-semibold flex items-center gap-1.5 cursor-pointer"
          >
            {theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />}
            <span className="hidden sm:inline">{theme === 'dark' ? 'PAPER' : 'DARK'}</span>
          </button>

          <button
            type="button"
            onClick={onToggleSfx}
            className={`dex-btn px-3 py-2 font-mono text-xs sm:text-sm font-semibold flex items-center gap-1.5 cursor-pointer ${
              sfxEnabled
                ? 'bg-[var(--emerald)] text-white'
                : 'bg-[var(--bg-card)] text-[var(--text-muted)]'
            }`}
          >
            {sfxEnabled ? <Volume2 size={15} /> : <VolumeX size={15} />}
            <span className="hidden sm:inline">{sfxEnabled ? 'SFX' : 'MUTE'}</span>
          </button>
        </div>
      </div>

      {/* Compact mobile jump strip */}
      <div className="flex md:hidden items-center justify-around border-t border-[var(--border-ink)] bg-[var(--bg-inset)] py-2 px-2">
        {NAV_ITEMS.map((item) => {
          const active = activeSection === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => scrollTo(item.id)}
              className={`px-2 py-1 text-xs font-mono font-bold rounded-[2px] ${
                active ? 'bg-[var(--crimson)] text-white' : 'text-[var(--text-muted)]'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>
    </header>
  );
}
