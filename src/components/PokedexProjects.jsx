import { useState } from 'react';
import { motion as Motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, ExternalLink, Github, Zap } from 'lucide-react';
import { POKEDEX_PROJECTS } from '../data/trainerData';
import SegmentedBar from './SegmentedBar';
import PokemonSpriteImg from './PokemonSpriteImg';
import { playBlip, playConfirm, playEvolve } from '../utils/soundFx';

const SUB_TABS = [
  { id: 'overview', label: 'METRICS & STACK' },
  { id: 'stats', label: 'STAT SPEC' },
  { id: 'notes', label: 'FIELD NOTES' },
];

export default function PokedexProjects({ sfxEnabled }) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [evolvedStage, setEvolvedStage] = useState(true);
  const [subTab, setSubTab] = useState('overview');

  const rawEntry = POKEDEX_PROJECTS[selectedIndex];
  const isShowingPrototype = rawEntry.hasEvolution && !evolvedStage;
  const activeView = isShowingPrototype ? rawEntry.preEvolution : rawEntry;

  const pokeId = activeView.pokeId ?? rawEntry.pokeId;
  const pokeName = activeView.pokeName ?? rawEntry.pokeName;
  const activeColor = rawEntry.accentColor;
  const githubHref = isShowingPrototype ? activeView.githubUrl : rawEntry.githubUrl;
  const liveHref = isShowingPrototype ? activeView.liveUrl : rawEntry.liveUrl;

  const selectEntry = (idx) => {
    playBlip(sfxEnabled);
    setSelectedIndex(idx);
    setSubTab('overview');
  };

  const stepEntry = (delta) => {
    selectEntry((selectedIndex + delta + POKEDEX_PROJECTS.length) % POKEDEX_PROJECTS.length);
  };

  const toggleEvolution = () => {
    playEvolve(sfxEnabled);
    setEvolvedStage((prev) => !prev);
  };

  return (
    <section id="dex" className="py-12 border-t-2 border-[var(--border-ink)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-5">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-1.5">
            <span className="inline-block px-2.5 py-1 bg-[var(--crimson)] text-white font-pixel text-xs rounded-[2px]">
              06 GUARDIAN POKÉMON
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-main)]">
              PROJECT POKÉDEX
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => stepEntry(-1)}
              className="dex-btn px-3.5 py-2 bg-[var(--bg-card)] text-[var(--text-main)] font-mono text-xs sm:text-sm font-bold flex items-center gap-1 cursor-pointer"
            >
              <ChevronLeft size={16} />
              PREV
            </button>
            <span className="px-3.5 py-2 bg-[var(--bg-inset)] border-2 border-[var(--border-ink)] font-pixel text-xs sm:text-sm text-[var(--text-main)] rounded-[2px]">
              {selectedIndex + 1} / {POKEDEX_PROJECTS.length}
            </span>
            <button
              type="button"
              onClick={() => stepEntry(1)}
              className="dex-btn px-3.5 py-2 bg-[var(--bg-card)] text-[var(--text-main)] font-mono text-xs sm:text-sm font-bold flex items-center gap-1 cursor-pointer"
            >
              NEXT
              <ChevronRight size={16} />
            </button>
          </div>
        </div>

        {/* Dual-Screen Pokédex Console */}
        <div className="dex-frame p-4 sm:p-5 grid lg:grid-cols-12 gap-5">
          {/* Left: Cartridge Roster with Live Animated Mini Sprites */}
          <div className="lg:col-span-4 space-y-2">
            {POKEDEX_PROJECTS.map((item, idx) => {
              const isSelected = idx === selectedIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => selectEntry(idx)}
                  className={`w-full relative p-2.5 text-left border-2 rounded-[2px] cursor-pointer transition-colors flex items-center gap-3 ${
                    isSelected
                      ? 'bg-[var(--bg-card)] border-[var(--border-strong)]'
                      : 'bg-[var(--bg-inset)] border-[var(--border-ink)] hover:bg-[var(--bg-card)]'
                  }`}
                >
                  {isSelected && (
                    <Motion.div
                      layoutId="dex-active-bar"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute left-0 top-0 bottom-0 w-1.5"
                      style={{ backgroundColor: item.accentColor }}
                    />
                  )}

                  <div className="w-12 h-12 ml-1.5 bg-[var(--bg-surface)] border border-[var(--border-ink)] rounded-[2px] flex items-center justify-center shrink-0">
                    <PokemonSpriteImg
                      dexId={item.pokeId}
                      variant="animFront"
                      alt={item.pokeName}
                      className="w-10 h-10"
                    />
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-pixel text-xs text-[var(--text-muted)]">
                        {item.dexNo} · {item.pokeName}
                      </span>
                      {item.hasEvolution && (
                        <span className="px-1.5 py-0.5 bg-[var(--teal)] text-white font-mono text-xs font-bold rounded-[2px]">
                          EVOLVES
                        </span>
                      )}
                    </div>
                    <p className="font-bold text-sm sm:text-base text-[var(--text-main)] truncate">
                      {item.name}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right: Visual Showcase Screen */}
          <div className="lg:col-span-8 bg-[var(--bg-inset)] border-2 border-[var(--border-ink)] rounded-[3px] p-4 sm:p-5 flex flex-col justify-between gap-4">
            <AnimatePresence mode="wait">
              <Motion.div
                key={`${rawEntry.id}-${evolvedStage}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22 }}
                className="space-y-4"
              >
                {/* Big Visual Showcase Top Strip */}
                <div className="p-4 bg-[var(--bg-card)] border-2 border-[var(--border-ink)] rounded-[2px] grid sm:grid-cols-12 gap-4 items-center">
                  {/* Giant Official Pokémon Render + Animated Sprite Corner */}
                  <div className="sm:col-span-4 flex flex-col items-center justify-center p-3 bg-[var(--bg-inset)] border-2 border-[var(--border-strong)] rounded-[2px] relative">
                    <PokemonSpriteImg
                      dexId={pokeId}
                      variant="artwork"
                      alt={pokeName}
                      className="w-32 h-32 sm:w-36 sm:h-36"
                    />
                    <div className="mt-2 w-full flex items-center justify-between px-2 py-1 bg-[var(--bg-surface)] border border-[var(--border-ink)] rounded-[2px]">
                      <span className="font-pixel text-xs text-[var(--text-main)]">
                        #{pokeId} {pokeName}
                      </span>
                      <PokemonSpriteImg
                        dexId={pokeId}
                        variant="animFront"
                        alt={pokeName}
                        className="w-6 h-6"
                      />
                    </div>
                  </div>

                  {/* Concise Identity + Evolution Trigger */}
                  <div className="sm:col-span-8 space-y-2.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className="px-2.5 py-0.5 text-white font-pixel text-xs rounded-[2px]"
                        style={{ backgroundColor: activeColor }}
                      >
                        {activeView.stageLabel}
                      </span>
                      {rawEntry.typeTags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-0.5 bg-[var(--bg-inset)] border border-[var(--border-ink)] font-mono text-xs font-bold text-[var(--text-muted)] rounded-[2px]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <h3 className="text-2xl sm:text-3xl font-bold text-[var(--text-main)]">
                      {activeView.name}
                    </h3>
                    <p className="text-sm sm:text-base text-[var(--text-muted)] leading-snug">
                      {activeView.summary}
                    </p>

                    {rawEntry.hasEvolution && (
                      <button
                        type="button"
                        onClick={toggleEvolution}
                        className="dex-btn px-3.5 py-2 bg-[var(--gold)] text-[#111315] font-mono text-xs sm:text-sm font-bold inline-flex items-center gap-1.5 cursor-pointer"
                      >
                        <Zap size={15} />
                        {evolvedStage ? 'DE-VOLVE -> MEW (CNN PROTOTYPE)' : 'EVOLVE -> MEWTWO (STAR-NET)'}
                      </button>
                    )}
                  </div>
                </div>

                {/* Inner View Tabs */}
                <div className="flex items-center gap-1 p-1 bg-[var(--bg-surface)] border border-[var(--border-ink)] rounded-[2px] w-fit">
                  {SUB_TABS.map((tab) => {
                    const active = tab.id === subTab;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => {
                          playConfirm(sfxEnabled);
                          setSubTab(tab.id);
                        }}
                        className={`relative px-3 py-1.5 font-mono text-xs sm:text-sm font-bold rounded-[2px] cursor-pointer ${
                          active ? 'text-white' : 'text-[var(--text-muted)] hover:text-[var(--text-main)]'
                        }`}
                      >
                        {active && (
                          <Motion.span
                            layoutId="dex-subtab-bg"
                            transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                            className="absolute inset-0 rounded-[2px]"
                            style={{ backgroundColor: activeColor }}
                          />
                        )}
                        <span className="relative z-10">{tab.label}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Sub-Tab Body */}
                {subTab === 'overview' && (
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                      {activeView.metrics.map((m) => (
                        <div
                          key={m.label}
                          className="p-3 bg-[var(--bg-card)] border-2 border-[var(--border-ink)] rounded-[2px] space-y-1"
                        >
                          <span className="font-mono text-xs text-[var(--text-muted)] block truncate">
                            {m.label}
                          </span>
                          <p
                            className="font-pixel text-base sm:text-lg leading-tight"
                            style={{ color: activeColor }}
                          >
                            {m.value}
                          </p>
                          <span className="font-mono text-xs text-[var(--text-main)] block truncate">
                            {m.detail}
                          </span>
                        </div>
                      ))}
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {activeView.stack.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 bg-[var(--bg-surface)] border border-[var(--border-ink)] font-mono text-xs sm:text-sm font-semibold text-[var(--text-main)] rounded-[2px]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {subTab === 'stats' && (
                  <div className="p-4 bg-[var(--bg-card)] border-2 border-[var(--border-ink)] rounded-[2px] space-y-3.5">
                    {activeView.stats.map((st) => (
                      <SegmentedBar
                        key={st.name}
                        label={st.name}
                        value={st.score}
                        color={activeColor}
                        segments={14}
                      />
                    ))}
                  </div>
                )}

                {subTab === 'notes' && (
                  <ul className="space-y-2.5">
                    {activeView.highlights.map((point, idx) => (
                      <li
                        key={idx}
                        className="p-3 bg-[var(--bg-card)] border border-[var(--border-ink)] rounded-[2px] text-sm sm:text-base text-[var(--text-main)] flex items-start gap-2.5"
                      >
                        <span
                          className="w-2.5 h-2.5 mt-2 shrink-0"
                          style={{ backgroundColor: activeColor }}
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </Motion.div>
            </AnimatePresence>

            {/* Repo & Deploy Action Bar */}
            <div className="pt-3 border-t-2 border-[var(--border-ink)] flex flex-wrap items-center gap-3">
              {githubHref ? (
                <a
                  href={githubHref}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => playBlip(sfxEnabled)}
                  className="dex-btn px-4 py-2 bg-[var(--bg-card)] text-[var(--text-main)] font-mono text-xs sm:text-sm font-bold flex items-center gap-1.5"
                >
                  <Github size={15} />
                  GITHUB REPO
                </a>
              ) : (
                <span className="px-3 py-2 bg-[var(--bg-surface)] border border-[var(--border-ink)] font-mono text-xs text-[var(--text-muted)] rounded-[2px]">
                  ACADEMIC LAB ARCHIVE
                </span>
              )}

              {liveHref && (
                <a
                  href={liveHref}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => playConfirm(sfxEnabled)}
                  className="dex-btn px-4 py-2 text-white font-mono text-xs sm:text-sm font-bold flex items-center gap-1.5"
                  style={{ backgroundColor: activeColor }}
                >
                  LIVE SITE
                  <ExternalLink size={15} />
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
