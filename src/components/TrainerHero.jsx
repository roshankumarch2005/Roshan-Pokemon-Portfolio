import { useState, useRef } from 'react';
import { motion as Motion, useMotionValue, useSpring, useTransform, AnimatePresence } from 'framer-motion';
import { ArrowDownRight, Swords, Github } from 'lucide-react';
import roshanReal from '../assets/roshan-real.jpg';
import trainerArt from '../assets/trainer-art.jpg';
import trainerPixel from '../assets/trainer-pixel.jpg';
import { TRAINER_PROFILE, PARTNER_POKEMON } from '../data/trainerData';
import { PokeBallIcon } from './PixelSprites';
import PokemonSpriteImg from './PokemonSpriteImg';
import { playBlip, playConfirm } from '../utils/soundFx';

const PORTRAIT_MODES = [
  { id: 'real', label: 'PHOTO', src: roshanReal },
  { id: 'art', label: 'ANIME', src: trainerArt },
  { id: 'pixel', label: 'PIXEL', src: trainerPixel },
];

export default function TrainerHero({ activePartner, onSelectPartner, sfxEnabled }) {
  const [portraitMode, setPortraitMode] = useState('real');
  const [hopKey, setHopKey] = useState(0);
  const cardRef = useRef(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [7, -7]), {
    stiffness: 260,
    damping: 26,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-7, 7]), {
    stiffness: 260,
    damping: 26,
  });

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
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
    <section id="hero" className="pt-8 pb-12 sm:pt-12 sm:pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 grid lg:grid-cols-12 gap-8 items-start">
        {/* Left: Clean Visual Identity + Partner Squad Picker */}
        <Motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="lg:col-span-7 space-y-6"
        >
          {/* Minimal Badges Row */}
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-2 px-3 py-1 bg-[var(--crimson)] text-white font-mono text-xs sm:text-sm font-bold rounded-[2px] border border-[var(--border-strong)]">
              <span className="w-2 h-2 bg-white inline-block" />
              IIT TIRUPATI · EE23B009
            </span>
            <span className="px-3 py-1 bg-[var(--bg-card)] border border-[var(--border-ink)] font-mono text-xs sm:text-sm font-bold text-[var(--gold)] rounded-[2px]">
              JEE TOP 1%
            </span>
          </div>

          {/* Punchy Headline + 1-line Bio */}
          <div className="space-y-3">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.04] text-[var(--text-main)]">
              ROSHAN KUMAR
              <span className="block text-[var(--crimson)]">CHELLAGONDA</span>
            </h1>
            <p className="text-base sm:text-xl text-[var(--text-muted)] max-w-2xl">
              {TRAINER_PROFILE.tagline}
            </p>
          </div>

          {/* 4 Iconic Animated Starter Pokemon Tiles */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="font-pixel text-xs sm:text-sm text-[var(--text-main)]">
                CHOOSE YOUR PARTNER POKÉMON
              </span>
              <span className="font-mono text-xs text-[var(--text-muted)]">
                4 IN PARTY
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {PARTNER_POKEMON.map((mon) => {
                const selected = mon.id === activePartner.id;
                return (
                  <button
                    key={mon.id}
                    type="button"
                    onClick={() => {
                      playConfirm(sfxEnabled);
                      onSelectPartner(mon);
                      setHopKey((k) => k + 1);
                    }}
                    className={`dex-btn p-3 text-left flex flex-col items-center gap-2 cursor-pointer ${
                      selected
                        ? 'bg-[var(--bg-card)]'
                        : 'bg-[var(--bg-surface)] opacity-85 hover:opacity-100'
                    }`}
                    style={{
                      borderColor: selected ? mon.color : 'var(--border-ink)',
                    }}
                  >
                    <div
                      className="w-full h-16 flex items-center justify-center border border-[var(--border-ink)] rounded-[2px]"
                      style={{ backgroundColor: selected ? mon.bgTint : 'var(--bg-inset)' }}
                    >
                      <PokemonSpriteImg
                        dexId={mon.dexId}
                        variant="animFront"
                        alt={mon.name}
                        className="w-14 h-14"
                      />
                    </div>
                    <div className="w-full text-center space-y-0.5">
                      <p className="font-pixel text-xs text-[var(--text-main)]">{mon.name}</p>
                      <p
                        className="font-mono text-xs font-bold truncate"
                        style={{ color: mon.color }}
                      >
                        {mon.role}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Compact Dialogue Strip showing Selected Partner Quote */}
          <div className="px-4 py-3.5 bg-[var(--bg-dialogue)] text-[var(--text-dialogue)] border-2 border-[var(--border-strong)] shadow-[4px_4px_0px_var(--shadow-solid)] rounded-[2px] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <AnimatePresence mode="wait">
              <Motion.p
                key={activePartner.id}
                initial={{ opacity: 0, x: -6 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 6 }}
                transition={{ duration: 0.18 }}
                className="font-mono text-sm sm:text-base font-medium"
              >
                <span className="font-pixel text-xs mr-2">{activePartner.name}:</span>
                {activePartner.quote}
              </Motion.p>
            </AnimatePresence>
            <span className="font-mono text-xs font-bold shrink-0 opacity-80">
              {activePartner.statLine}
            </span>
          </div>

          {/* GBA Command Actions */}
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              onClick={() => jumpTo('dex')}
              className="dex-btn px-5 py-3 bg-[var(--crimson)] hover:bg-[var(--crimson-hover)] text-white font-mono text-sm sm:text-base font-bold flex items-center gap-2 cursor-pointer"
            >
              OPEN POKÉDEX
              <ArrowDownRight size={17} />
            </button>
            <button
              type="button"
              onClick={() => jumpTo('arena')}
              className="dex-btn px-4 py-3 bg-[var(--bg-card)] text-[var(--text-main)] font-mono text-sm sm:text-base font-bold flex items-center gap-2 cursor-pointer"
            >
              <Swords size={16} />
              BATTLE ARENA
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

        {/* Right: 3D Tilt Trainer & Live Companion Duo Card */}
        <Motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.06 }}
          className="lg:col-span-5"
          style={{ perspective: 1000 }}
        >
          <Motion.div
            ref={cardRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
            className="dex-frame p-4 sm:p-5 space-y-3"
          >
            {/* Card Header */}
            <div className="flex items-center justify-between border-b-2 border-[var(--border-ink)] pb-2.5 gap-2">
              <div className="flex items-center gap-2">
                <PokeBallIcon size={22} accent={activePartner.color} />
                <span className="font-pixel text-xs sm:text-sm text-[var(--text-main)]">
                  TRAINER #{TRAINER_PROFILE.id}
                </span>
              </div>
              <span
                className="px-2.5 py-0.5 font-mono text-xs font-bold text-white rounded-[2px]"
                style={{ backgroundColor: activePartner.color }}
              >
                LV.22 · TEAM {activePartner.name}
              </span>
            </div>

            {/* 3-Mode Portrait Switcher */}
            <div className="grid grid-cols-3 gap-1.5 bg-[var(--bg-inset)] p-1 border border-[var(--border-ink)] rounded-[2px]">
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
                    className={`py-1.5 font-mono text-xs font-bold rounded-[2px] cursor-pointer transition-colors ${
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

            {/* Split Visual Stage: Portrait + Big Partner Artwork */}
            <div className="grid grid-cols-12 gap-2.5 items-stretch">
              <div className="col-span-7 border-2 border-[var(--border-strong)] bg-[var(--bg-inset)] rounded-[2px] overflow-hidden aspect-square">
                <AnimatePresence mode="wait">
                  <Motion.img
                    key={currentPortrait.id}
                    src={currentPortrait.src}
                    alt={`Roshan Kumar (${currentPortrait.label})`}
                    initial={{ opacity: 0, scale: 1.03 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.2 }}
                    className={`w-full h-full object-cover object-top ${
                      portraitMode === 'pixel' ? 'pixel-render' : ''
                    }`}
                  />
                </AnimatePresence>
              </div>

              {/* Partner Pokémon Card Panel right beside Roshan */}
              <button
                type="button"
                onClick={() => {
                  playConfirm(sfxEnabled);
                  setHopKey((k) => k + 1);
                }}
                title="Click to boost companion!"
                className="col-span-5 border-2 border-[var(--border-strong)] rounded-[2px] p-2.5 flex flex-col items-center justify-between cursor-pointer relative overflow-hidden"
                style={{ backgroundColor: activePartner.bgTint }}
              >
                <div className="w-full flex items-center justify-between text-xs font-mono font-bold text-white/85">
                  <span>{activePartner.dexLabel}</span>
                  <span>LV.22</span>
                </div>

                <Motion.div
                  key={`${activePartner.id}-${hopKey}`}
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 0.35 }}
                  className="my-auto py-1"
                >
                  <PokemonSpriteImg
                    dexId={activePartner.dexId}
                    variant="artwork"
                    alt={activePartner.name}
                    className="w-24 h-24 sm:w-28 sm:h-28 drop-shadow-[3px_3px_0px_#090B0D]"
                  />
                </Motion.div>

                <div className="w-full bg-[var(--bg-shell)]/90 border border-[var(--border-strong)] px-2 py-1 rounded-[2px] text-center">
                  <p className="font-pixel text-xs text-white truncate">{activePartner.name}</p>
                </div>
              </button>
            </div>
          </Motion.div>
        </Motion.div>
      </div>
    </section>
  );
}
