import { useState, useRef } from 'react';
import { motion as Motion, useMotionValue, useSpring, useTransform, AnimatePresence } from 'framer-motion';
import { ArrowDownRight, Terminal, Github, Sparkles } from 'lucide-react';
import roshanReal from '../assets/roshan-real.jpg';
import trainerArt from '../assets/trainer-art.jpg';
import trainerPixel from '../assets/trainer-pixel.jpg';
import { TRAINER_PROFILE, STARTER_COMPANIONS } from '../data/trainerData';
import { StarterSprite, CaptureCapsuleIcon } from './PixelSprites';
import { playBlip, playConfirm } from '../utils/soundFx';

const PORTRAIT_MODES = [
  { id: 'art', label: 'ANIME DEX', src: trainerArt, caption: 'ORIGINAL FIELD UNIT // 01' },
  { id: 'pixel', label: 'PIXEL GBA', src: trainerPixel, caption: '32-BIT BATTLE SPRITE // 02' },
  { id: 'real', label: 'LIVE PHOTO', src: roshanReal, caption: 'IIT TIRUPATI CAMPUS // 03' },
];

export default function TrainerHero({ activeStarter, onSelectStarter, sfxEnabled }) {
  const [portraitMode, setPortraitMode] = useState('art');
  const cardRef = useRef(null);

  // Smooth spring 3D pointer tilt for tactile trading-card feel
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [8, -8]), {
    stiffness: 260,
    damping: 26,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-8, 8]), {
    stiffness: 260,
    damping: 26,
  });

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(px);
    mouseY.set(py);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const currentPortrait = PORTRAIT_MODES.find((m) => m.id === portraitMode) || PORTRAIT_MODES[0];

  const jumpTo = (id) => {
    playConfirm(sfxEnabled);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section id="hero" className="pt-8 pb-14 sm:pt-12 sm:pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 grid lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Mission Brief + Companion Selector + RPG Dialogue */}
        <Motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7 space-y-6"
        >
          {/* Status Strip */}
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-2 px-3 py-1.5 bg-[var(--crimson)] text-white font-mono text-xs sm:text-sm font-bold rounded-[2px] border border-[var(--border-strong)]">
              <span className="w-2 h-2 bg-white inline-block" />
              ONLINE // FIELD LOG ACTIVE
            </span>
            <span className="px-3 py-1.5 bg-[var(--bg-card)] border border-[var(--border-ink)] font-mono text-xs sm:text-sm font-semibold text-[var(--text-muted)] rounded-[2px]">
              {TRAINER_PROFILE.rank}
            </span>
            <span className="px-3 py-1.5 bg-[var(--bg-card)] border border-[var(--border-ink)] font-mono text-xs sm:text-sm font-semibold text-[var(--gold)] rounded-[2px]">
              JEE TOP 1%
            </span>
          </div>

          {/* Crisp Geometric Display Heading (Zero Gradients) */}
          <div className="space-y-3.5">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.06] text-[var(--text-main)]">
              ROSHAN KUMAR
              <span className="block text-[var(--crimson)]">CHELLAGONDA</span>
            </h1>
            <p className="text-base sm:text-xl text-[var(--text-muted)] max-w-2xl leading-relaxed">
              {TRAINER_PROFILE.summary}
            </p>
          </div>

          {/* Interactive RPG Dialogue Window */}
          <div className="p-4 sm:p-5 bg-[var(--bg-dialogue)] text-[var(--text-dialogue)] border-2 border-[var(--border-strong)] shadow-[4px_4px_0px_var(--shadow-solid)] rounded-[2px] space-y-3">
            <div className="flex items-center justify-between border-b border-current/20 pb-2 gap-2">
              <span className="font-pixel text-xs sm:text-sm tracking-wide flex items-center gap-2">
                <Sparkles size={15} />
                COMPANION BRIEF // {activeStarter.name}
              </span>
              <span className="font-mono text-xs sm:text-sm font-bold opacity-85">
                {activeStarter.statLine}
              </span>
            </div>
            <AnimatePresence mode="wait">
              <Motion.p
                key={activeStarter.id}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 8 }}
                transition={{ duration: 0.2 }}
                className="font-mono text-sm sm:text-base leading-relaxed font-medium"
              >
                {activeStarter.quote}
              </Motion.p>
            </AnimatePresence>
          </div>

          {/* Choose Active Starter Companion Deck */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-xs sm:text-sm font-bold tracking-wider text-[var(--text-muted)]">
                SELECT ACTIVE FIELD COMPANION
              </span>
              <span className="font-pixel text-xs text-[var(--text-muted)]">3 UNITS READY</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {STARTER_COMPANIONS.map((starter) => {
                const selected = starter.id === activeStarter.id;
                return (
                  <button
                    key={starter.id}
                    type="button"
                    onClick={() => {
                      playConfirm(sfxEnabled);
                      onSelectStarter(starter);
                    }}
                    className={`dex-btn p-3.5 text-left flex items-center gap-3 cursor-pointer ${
                      selected
                        ? 'bg-[var(--bg-card)] border-2'
                        : 'bg-[var(--bg-surface)] opacity-85 hover:opacity-100'
                    }`}
                    style={{
                      borderColor: selected ? starter.color : 'var(--border-ink)',
                    }}
                  >
                    <div
                      className="p-1.5 border border-[var(--border-strong)] rounded-[2px] shrink-0"
                      style={{ backgroundColor: starter.accentBg }}
                    >
                      <StarterSprite id={starter.id} size={44} />
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span className="font-pixel text-xs sm:text-sm text-[var(--text-main)] truncate">
                          {starter.name}
                        </span>
                        {selected && (
                          <span
                            className="w-2.5 h-2.5 inline-block shrink-0"
                            style={{ backgroundColor: starter.color }}
                          />
                        )}
                      </div>
                      <p className="font-mono text-xs font-bold text-[var(--text-muted)] truncate mt-0.5">
                        {starter.type}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Action Bar */}
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              onClick={() => jumpTo('dex')}
              className="dex-btn px-5 py-3 bg-[var(--crimson)] hover:bg-[var(--crimson-hover)] text-white font-mono text-sm sm:text-base font-bold flex items-center gap-2 cursor-pointer"
            >
              OPEN PROJECT FIELD-DEX
              <ArrowDownRight size={17} />
            </button>
            <button
              type="button"
              onClick={() => jumpTo('arena')}
              className="dex-btn px-4 py-3 bg-[var(--bg-card)] text-[var(--text-main)] font-mono text-sm sm:text-base font-bold flex items-center gap-2 cursor-pointer"
            >
              <Terminal size={16} />
              BATTLE & TERMINAL
            </button>
            <a
              href={TRAINER_PROFILE.github}
              target="_blank"
              rel="noreferrer"
              onClick={() => playBlip(sfxEnabled)}
              className="dex-btn px-4 py-3 bg-[var(--bg-surface)] text-[var(--text-main)] font-mono text-sm sm:text-base font-bold flex items-center gap-2"
            >
              <Github size={16} />
              GITHUB
            </a>
          </div>
        </Motion.div>

        {/* Right Column: Interactive 3D Tilt Holographic Trainer Card */}
        <Motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5"
          style={{ perspective: 1000 }}
        >
          <Motion.div
            ref={cardRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
            className="dex-frame p-4 sm:p-5 relative overflow-hidden"
          >
            {/* Subtle geometric SVG diagonal hatch pattern (zero CSS gradient!) */}
            <svg
              className="pointer-events-none absolute inset-0 w-full h-full opacity-[0.045]"
              aria-hidden="true"
            >
              <defs>
                <pattern id="foil-hatch" width="12" height="12" patternUnits="userSpaceOnUse">
                  <path d="M-2,2 L2,-2 M0,12 L12,0 M10,14 L14,10" stroke="currentColor" strokeWidth="1" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#foil-hatch)" />
            </svg>

            {/* Card Top Hardware Strip */}
            <div className="relative z-10 flex items-center justify-between border-b-2 border-[var(--border-ink)] pb-3 mb-3 gap-2">
              <div className="flex items-center gap-2">
                <CaptureCapsuleIcon size={22} accent={activeStarter.color} />
                <span className="font-pixel text-xs sm:text-sm text-[var(--text-main)]">
                  LICENCE #{TRAINER_PROFILE.id}
                </span>
              </div>
              <span
                className="px-2.5 py-1 font-mono text-xs font-bold text-white rounded-[2px]"
                style={{ backgroundColor: activeStarter.color }}
              >
                LV.22 ENGINEER
              </span>
            </div>

            {/* 3-Mode Portrait Switcher */}
            <div className="relative z-10 grid grid-cols-3 gap-1.5 mb-3 bg-[var(--bg-inset)] p-1 border border-[var(--border-ink)] rounded-[2px]">
              {PORTRAIT_MODES.map((mode) => {
                const isSelected = mode.id === portraitMode;
                return (
                  <button
                    key={mode.id}
                    type="button"
                    onClick={() => {
                      playBlip(sfxEnabled);
                      setPortraitMode(mode.id);
                    }}
                    className={`py-2 font-mono text-xs font-bold rounded-[2px] cursor-pointer transition-colors ${
                      isSelected
                        ? 'bg-[var(--crimson)] text-white'
                        : 'text-[var(--text-muted)] hover:text-[var(--text-main)]'
                    }`}
                  >
                    {mode.label}
                  </button>
                );
              })}
            </div>

            {/* Portrait Viewport with crisp CRT Shutter Transition */}
            <div className="relative z-10 border-2 border-[var(--border-strong)] bg-[var(--bg-inset)] rounded-[2px] overflow-hidden aspect-square">
              <AnimatePresence mode="wait">
                <Motion.img
                  key={currentPortrait.id}
                  src={currentPortrait.src}
                  alt={`Roshan Kumar - ${currentPortrait.label}`}
                  initial={{ opacity: 0, scale: 1.03 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.22 }}
                  className={`w-full h-full object-cover object-top ${
                    portraitMode === 'pixel' ? 'pixel-render' : ''
                  }`}
                />
              </AnimatePresence>

              {/* Corner Telemetry Stamp */}
              <div className="absolute bottom-2.5 left-2.5 right-2.5 flex items-center justify-between gap-2">
                <span className="px-2.5 py-1 bg-[var(--bg-shell)]/90 border border-[var(--border-ink)] font-mono text-xs font-bold text-[var(--text-main)] rounded-[2px]">
                  {currentPortrait.caption}
                </span>
                <div className="p-1.5 bg-[var(--bg-shell)]/95 border border-[var(--border-ink)] rounded-[2px]">
                  <StarterSprite id={activeStarter.id} size={36} />
                </div>
              </div>
            </div>

            {/* Card Bottom Metadata Grid */}
            <div className="relative z-10 mt-3 grid grid-cols-2 gap-2.5 text-sm font-mono">
              <div className="p-2.5 bg-[var(--bg-inset)] border border-[var(--border-ink)] rounded-[2px]">
                <span className="block text-xs text-[var(--text-muted)]">DISCIPLINE</span>
                <span className="font-bold text-[var(--text-main)]">B.TECH EE · IITTP</span>
              </div>
              <div className="p-2.5 bg-[var(--bg-inset)] border border-[var(--border-ink)] rounded-[2px]">
                <span className="block text-xs text-[var(--text-muted)]">PRIMARY FOCUS</span>
                <span className="font-bold text-[var(--text-main)] truncate block">
                  {activeStarter.type}
                </span>
              </div>
            </div>
          </Motion.div>
        </Motion.div>
      </div>
    </section>
  );
}
