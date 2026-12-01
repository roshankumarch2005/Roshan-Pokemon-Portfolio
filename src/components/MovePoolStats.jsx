import { useState } from 'react';
import { motion as Motion } from 'framer-motion';
import { GraduationCap } from 'lucide-react';
import { BASE_STATS, MOVE_POOL, TRAINER_PROFILE } from '../data/trainerData';
import SegmentedBar from './SegmentedBar';
import { playBlip } from '../utils/soundFx';

const CATEGORIES = ['ALL', 'AI / 3D MED', 'FULL-STACK', 'SYSTEMS & DATA'];

export default function MovePoolStats({ sfxEnabled }) {
  const [category, setCategory] = useState('ALL');

  const visibleMoves =
    category === 'ALL' ? MOVE_POOL : MOVE_POOL.filter((m) => m.category === category);

  return (
    <section id="moves" className="py-14 border-t-2 border-[var(--border-ink)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 grid lg:grid-cols-12 gap-8">
        {/* Left Column: Base Stats + Academic Campaign */}
        <div className="lg:col-span-5 space-y-6">
          <div className="space-y-2">
            <span className="inline-block px-2.5 py-1 bg-[var(--teal)] text-white font-pixel text-xs rounded-[2px]">
              BASE TELEMETRY
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-main)]">
              ENGINEER BASE STATS
            </h2>
          </div>

          <div className="dex-frame p-4 sm:p-5 space-y-4">
            {BASE_STATS.map((stat) => (
              <SegmentedBar
                key={stat.label}
                label={stat.label}
                value={stat.value}
                color={stat.color}
                segments={12}
              />
            ))}
          </div>

          {/* Education Progression Log */}
          <div className="dex-frame p-4 sm:p-5 space-y-3.5">
            <div className="flex items-center justify-between border-b border-[var(--border-ink)] pb-2.5">
              <span className="font-pixel text-xs sm:text-sm text-[var(--text-main)] flex items-center gap-2">
                <GraduationCap size={18} />
                EDUCATION CAMPAIGN
              </span>
              <span className="font-mono text-xs text-[var(--text-muted)]">VERIFIED</span>
            </div>

            <div className="space-y-3">
              {TRAINER_PROFILE.education.map((edu) => (
                <div
                  key={edu.degree}
                  className="p-3.5 bg-[var(--bg-inset)] border border-[var(--border-ink)] rounded-[2px] space-y-1.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs sm:text-sm font-bold text-[var(--gold)]">
                      {edu.period}
                    </span>
                    <span className="px-2 py-0.5 bg-[var(--bg-card)] border border-[var(--border-ink)] font-mono text-xs font-bold text-[var(--text-main)] rounded-[2px]">
                      {edu.metric}
                    </span>
                  </div>
                  <p className="font-bold text-base text-[var(--text-main)]">{edu.degree}</p>
                  <p className="font-mono text-xs sm:text-sm text-[var(--text-muted)]">
                    {edu.institution}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Filterable Tactical Move-Pool */}
        <div className="lg:col-span-7 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <span className="inline-block px-2.5 py-1 bg-[var(--gold)] text-[#111315] font-pixel text-xs rounded-[2px]">
                TECH ARSENAL
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-main)]">
                ACTIVE MOVE-POOL
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => {
                const active = cat === category;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => {
                      playBlip(sfxEnabled);
                      setCategory(cat);
                    }}
                    className={`dex-btn px-3 py-1.5 font-mono text-xs sm:text-sm font-bold cursor-pointer ${
                      active
                        ? 'bg-[var(--crimson)] text-white'
                        : 'bg-[var(--bg-card)] text-[var(--text-muted)] hover:text-[var(--text-main)]'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            {visibleMoves.map((move) => (
              <Motion.div
                key={move.id}
                layout
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2 }}
                className="dex-card p-4 sm:p-5 flex flex-col justify-between space-y-3.5"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className="px-2 py-0.5 text-white font-mono text-xs font-bold rounded-[2px]"
                      style={{ backgroundColor: move.color }}
                    >
                      {move.typeTag}
                    </span>
                    <span className="font-mono text-xs sm:text-sm font-bold text-[var(--text-muted)]">
                      PP {move.pp}
                    </span>
                  </div>

                  <h3 className="font-pixel text-sm sm:text-base text-[var(--text-main)]">
                    {move.name}
                  </h3>
                  <p className="text-sm sm:text-base text-[var(--text-muted)] leading-relaxed">
                    {move.desc}
                  </p>
                </div>

                <div className="space-y-2.5 pt-2.5 border-t border-[var(--border-ink)]">
                  <div className="flex flex-wrap gap-1.5">
                    {move.tools.map((tool) => (
                      <span
                        key={tool}
                        className="px-2 py-0.5 bg-[var(--bg-inset)] border border-[var(--border-ink)] font-mono text-xs text-[var(--text-main)] rounded-[2px]"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center justify-between text-xs font-mono text-[var(--text-muted)]">
                    <span>PWR {move.power}</span>
                    <span>VERIFIED {move.accuracy}</span>
                  </div>
                </div>
              </Motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
