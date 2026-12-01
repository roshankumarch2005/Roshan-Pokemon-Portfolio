import { motion as Motion } from 'framer-motion';
import { Volume2, VolumeX, Sun, Moon } from 'lucide-react';
import { CaptureCapsuleIcon } from './PixelSprites';
import { playBlip } from '../utils/soundFx';

const NAV_ITEMS = [
  { id: 'hero', label: 'TRAINER' },
  { id: 'dex', label: 'FIELD-DEX' },
  { id: 'moves', label: 'MOVE-POOL' },
  { id: 'badges', label: 'BADGES' },
  { id: 'arena', label: 'ARENA' },
];

export default function Navbar({
  activeSection,
  theme,
  onToggleTheme,
  sfxEnabled,
  onToggleSfx,
  activeStarter,
}) {
  const scrollTo = (id) => {
    playBlip(sfxEnabled);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header className="sticky top-0 z-50 border-b-2 border-[var(--border-ink)] bg-[var(--bg-surface)]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
        {/* Hardware console badge */}
        <button
          type="button"
          onClick={() => scrollTo('hero')}
          className="flex items-center gap-2.5 text-left group cursor-pointer"
        >
          <CaptureCapsuleIcon size={28} accent={activeStarter?.color || 'var(--crimson)'} />
          <div>
            <div className="flex items-center gap-2">
              <span className="font-pixel text-xs sm:text-sm tracking-tight text-[var(--text-main)]">
                ROSHAN-OS
              </span>
              <span className="hidden sm:inline-block px-1.5 py-0.5 text-[10px] font-mono font-bold bg-[var(--crimson)] text-white rounded-[2px]">
                v2.7
              </span>
            </div>
            <p className="text-[10px] font-mono text-[var(--text-muted)] tracking-wider hidden sm:block">
              ID: EE23B009 // IIT TIRUPATI
            </p>
          </div>
        </button>

        {/* Smooth sliding navigation tabs */}
        <nav className="hidden md:flex items-center gap-1 p-1 bg-[var(--bg-inset)] border-2 border-[var(--border-ink)] rounded-[3px]">
          {NAV_ITEMS.map((item) => {
            const active = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollTo(item.id)}
                className={`relative px-3 py-1.5 font-mono text-xs font-semibold tracking-wide rounded-[2px] cursor-pointer transition-colors ${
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

        {/* Hardware switches: Dark/Paper cartridge + 8-bit Audio */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              playBlip(sfxEnabled);
              onToggleTheme();
            }}
            title={theme === 'dark' ? 'Switch to Field Manual Paper Mode' : 'Switch to Night Console Mode'}
            className="dex-btn px-2.5 py-1.5 bg-[var(--bg-card)] text-[var(--text-main)] font-mono text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
          >
            {theme === 'dark' ? <Sun size={14} /> : <Moon size={14} />}
            <span className="hidden sm:inline">{theme === 'dark' ? 'PAPER' : 'DARK'}</span>
          </button>

          <button
            type="button"
            onClick={onToggleSfx}
            title="Toggle retro synth sound effects"
            className={`dex-btn px-2.5 py-1.5 font-mono text-xs font-semibold flex items-center gap-1.5 cursor-pointer ${
              sfxEnabled
                ? 'bg-[var(--emerald)] text-white'
                : 'bg-[var(--bg-card)] text-[var(--text-muted)]'
            }`}
          >
            {sfxEnabled ? <Volume2 size={14} /> : <VolumeX size={14} />}
            <span className="hidden sm:inline">{sfxEnabled ? 'SFX ON' : 'SFX OFF'}</span>
          </button>
        </div>
      </div>

      {/* Compact mobile jump strip */}
      <div className="flex md:hidden items-center justify-around border-t border-[var(--border-ink)] bg-[var(--bg-inset)] py-1.5 px-2">
        {NAV_ITEMS.map((item) => {
          const active = activeSection === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => scrollTo(item.id)}
              className={`px-2 py-1 text-[10px] font-mono font-bold rounded-[2px] ${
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
