import { useState } from 'react';
import { motion as Motion, AnimatePresence } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Github,
  Layers,
  GitBranch,
  Zap,
} from 'lucide-react';
import { POKEDEX_PROJECTS } from '../data/trainerData';
import SegmentedBar from './SegmentedBar';
import { playBlip, playConfirm, playEvolve } from '../utils/soundFx';

const SUB_TABS = [
  { id: 'overview', label: 'OVERVIEW' },
  { id: 'metrics', label: 'BENCHMARKS' },
  { id: 'stats', label: 'STAT SPEC' },
];

export default function PokedexProjects({ sfxEnabled }) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [evolvedStage, setEvolvedStage] = useState(true); // True = STAR-Net BTP, False = Brain Tumor CNN Prototype
  const [subTab, setSubTab] = useState('overview');

  const rawEntry = POKEDEX_PROJECTS[selectedIndex];
  const isShowingPrototype = rawEntry.hasEvolution && !evolvedStage;
  const activeView = isShowingPrototype ? rawEntry.preEvolution : rawEntry;

  const activeColor = rawEntry.accentColor;
  const githubHref = activeView.githubUrl ?? rawEntry.githubUrl;
  const liveHref = activeView.liveUrl ?? rawEntry.liveUrl;

  const selectEntry = (idx) => {
    playBlip(sfxEnabled);
    setSelectedIndex(idx);
    setSubTab('overview');
  };

  const stepEntry = (delta) => {
    const nextIdx = (selectedIndex + delta + POKEDEX_PROJECTS.length) % POKEDEX_PROJECTS.length;
    selectEntry(nextIdx);
  };

  const toggleEvolution = () => {
    playEvolve(sfxEnabled);
    setEvolvedStage((prev) => !prev);
  };

  return (
    <section id="dex" className="py-14 border-t-2 border-[var(--border-ink)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-6">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2">
            <div className="flex items-center gap-2.5">
              <span className="px-2.5 py-1 bg-[var(--crimson)] text-white font-pixel text-xs rounded-[2px]">
                UNIT ARCHIVE
              </span>
              <span className="font-mono text-xs sm:text-sm text-[var(--text-muted)]">
                06 VERIFIED FIELD CARTRIDGES
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-main)]">
              PROJECT FIELD-DEX
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => stepEntry(-1)}
              className="dex-btn px-3.5 py-2 bg-[var(--bg-card)] text-[var(--text-main)] font-mono text-xs sm:text-sm font-bold flex items-center gap-1 cursor-pointer"
              aria-label="Previous project cartridge"
            >
              <ChevronLeft size={16} />
              PREV
            </button>
            <span className="px-3.5 py-2 bg-[var(--bg-inset)] border-2 border-[var(--border-ink)] font-pixel text-xs sm:text-sm text-[var(--text-main)] rounded-[2px]">
              {rawEntry.dexNo}
            </span>
            <button
              type="button"
              onClick={() => stepEntry(1)}
              className="dex-btn px-3.5 py-2 bg-[var(--bg-card)] text-[var(--text-main)] font-mono text-xs sm:text-sm font-bold flex items-center gap-1 cursor-pointer"
              aria-label="Next project cartridge"
            >
              NEXT
              <ChevronRight size={16} />
            </button>
          </div>
        </div>

        {/* Dual-Screen Hardware Shell */}
        <div className="dex-frame p-4 sm:p-6 grid lg:grid-cols-12 gap-5">
          {/* Left Bay: Cartridge Roster */}
          <div className="lg:col-span-4 space-y-2.5">
            <div className="flex items-center justify-between px-1 pb-1.5 border-b border-[var(--border-ink)]">
              <span className="font-mono text-xs font-bold text-[var(--text-muted)]">
                SELECT CARTRIDGE
              </span>
              <span className="font-pixel text-xs text-[var(--gold)]">6/6 LOADED</span>
            </div>

            <div className="space-y-2.5">
              {POKEDEX_PROJECTS.map((item, idx) => {
                const isSelected = idx === selectedIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => selectEntry(idx)}
                    className={`w-full relative p-3.5 text-left border-2 rounded-[2px] cursor-pointer transition-colors ${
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

                    <div className="pl-2 flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="font-pixel text-xs text-[var(--text-muted)]">
                            {item.dexNo}
                          </span>
                          {item.hasEvolution && (
                            <span className="px-1.5 py-0.5 bg-[var(--teal)] text-white font-mono text-xs font-bold rounded-[2px]">
                              EVOLVES
                            </span>
                          )}
                        </div>
                        <p className="font-bold text-base text-[var(--text-main)] truncate mt-0.5">
                          {item.name}
                        </p>
                        <p className="font-mono text-xs sm:text-sm text-[var(--text-muted)] truncate">
                          {item.category}
                        </p>
                      </div>

                      <span
                        className="w-3 h-3 shrink-0 mt-1 border border-[var(--border-strong)]"
                        style={{
                          backgroundColor: isSelected ? item.accentColor : 'transparent',
                        }}
                      />
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Screen: Cartridge Inspection Viewport */}
          <div className="lg:col-span-8 bg-[var(--bg-inset)] border-2 border-[var(--border-ink)] rounded-[3px] p-4 sm:p-6 flex flex-col justify-between">
            <AnimatePresence mode="wait">
              <Motion.div
                key={`${rawEntry.id}-${evolvedStage}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
                className="space-y-5"
              >
                {/* Header & Optional Evolution Stage Switch */}
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 border-b-2 border-[var(--border-ink)] pb-4">
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className="px-2.5 py-1 text-white font-pixel text-xs rounded-[2px]"
                        style={{ backgroundColor: activeColor }}
                      >
                        {activeView.stageLabel}
                      </span>
                      {rawEntry.typeTags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2.5 py-1 bg-[var(--bg-card)] border border-[var(--border-ink)] font-mono text-xs font-bold text-[var(--text-muted)] rounded-[2px]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <h3 className="text-2xl sm:text-3xl font-bold text-[var(--text-main)]">
                      {activeView.name}
                    </h3>
                    <p className="font-mono text-sm text-[var(--text-muted)]">
                      {activeView.subtitle}
                    </p>
                  </div>

                  {rawEntry.hasEvolution && (
                    <button
                      type="button"
                      onClick={toggleEvolution}
                      className="dex-btn shrink-0 px-3.5 py-2.5 bg-[var(--gold)] text-[#111315] font-mono text-xs sm:text-sm font-bold flex items-center gap-1.5 cursor-pointer"
                    >
                      <Zap size={15} />
                      {evolvedStage ? 'VIEW LV.20 PROTOTYPE' : 'EVOLVE -> STAR-NET BTP'}
                    </button>
                  )}
                </div>

                {/* Inner Sub-Tabs */}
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
                        className={`relative px-3.5 py-1.5 font-mono text-xs sm:text-sm font-bold rounded-[2px] cursor-pointer ${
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

                {/* Tab Content */}
                {subTab === 'overview' && (
                  <div className="space-y-4">
                    <p className="text-base text-[var(--text-main)] leading-relaxed">
                      {activeView.summary}
                    </p>

                    <div className="space-y-2">
                      <span className="font-mono text-xs sm:text-sm font-bold text-[var(--text-muted)] flex items-center gap-1.5">
                        <GitBranch size={14} />
                        KEY ENGINEERING HIGHLIGHTS
                      </span>
                      <ul className="space-y-2.5">
                        {activeView.highlights.map((point, idx) => (
                          <li
                            key={idx}
                            className="p-3 bg-[var(--bg-card)] border border-[var(--border-ink)] rounded-[2px] text-sm sm:text-base text-[var(--text-main)] flex items-start gap-2.5 leading-relaxed"
                          >
                            <span
                              className="w-2.5 h-2.5 mt-2 shrink-0"
                              style={{ backgroundColor: activeColor }}
                            />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="space-y-2">
                      <span className="font-mono text-xs sm:text-sm font-bold text-[var(--text-muted)] flex items-center gap-1.5">
                        <Layers size={14} />
                        EQUIPPED MODULES
                      </span>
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
                  </div>
                )}

                {subTab === 'metrics' && (
                  <div className="grid sm:grid-cols-2 gap-3.5">
                    {activeView.metrics.map((m) => (
                      <div
                        key={m.label}
                        className="p-4 bg-[var(--bg-card)] border-2 border-[var(--border-ink)] rounded-[2px] space-y-1.5"
                      >
                        <span className="font-mono text-xs sm:text-sm font-bold text-[var(--text-muted)]">
                          {m.label}
                        </span>
                        <p
                          className="font-pixel text-xl sm:text-2xl"
                          style={{ color: activeColor }}
                        >
                          {m.value}
                        </p>
                        <p className="font-mono text-sm text-[var(--text-main)]">{m.detail}</p>
                      </div>
                    ))}
                  </div>
                )}

                {subTab === 'stats' && (
                  <div className="p-4 bg-[var(--bg-card)] border-2 border-[var(--border-ink)] rounded-[2px] space-y-4">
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
              </Motion.div>
            </AnimatePresence>

            {/* Footer Action Links */}
            <div className="pt-5 mt-5 border-t-2 border-[var(--border-ink)] flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2.5">
                {githubHref ? (
                  <a
                    href={githubHref}
                    target="_blank"
                    rel="noreferrer"
                    onClick={() => playBlip(sfxEnabled)}
                    className="dex-btn px-4 py-2.5 bg-[var(--bg-card)] text-[var(--text-main)] font-mono text-xs sm:text-sm font-bold flex items-center gap-1.5"
                  >
                    <Github size={15} />
                    VIEW REPOSITORY
                  </a>
                ) : (
                  <span className="px-3.5 py-2 bg-[var(--bg-surface)] border border-[var(--border-ink)] font-mono text-xs sm:text-sm text-[var(--text-muted)] rounded-[2px]">
                    ACADEMIC LAB ARCHIVE // SIGNED BTP REPORT
                  </span>
                )}

                {liveHref && (
                  <a
                    href={liveHref}
                    target="_blank"
                    rel="noreferrer"
                    onClick={() => playConfirm(sfxEnabled)}
                    className="dex-btn px-4 py-2.5 text-white font-mono text-xs sm:text-sm font-bold flex items-center gap-1.5"
                    style={{ backgroundColor: activeColor }}
                  >
                    LAUNCH LIVE DEPLOY
                    <ExternalLink size={15} />
                  </a>
                )}
              </div>

              <span className="font-mono text-xs sm:text-sm text-[var(--text-muted)]">
                CARTRIDGE {selectedIndex + 1} OF {POKEDEX_PROJECTS.length}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
