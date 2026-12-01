import { useState } from 'react';
import { motion as Motion, AnimatePresence } from 'framer-motion';
import { GYM_BADGES } from '../data/trainerData';
import { GymBadgeEmblem } from './PixelSprites';
import { playConfirm } from '../utils/soundFx';

export default function GymJourney({ sfxEnabled }) {
  const [selectedId, setSelectedId] = useState(GYM_BADGES[0].id);
  const activeBadge = GYM_BADGES.find((b) => b.id === selectedId) || GYM_BADGES[0];

  return (
    <section id="badges" className="py-14 border-t-2 border-[var(--border-ink)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2">
            <span className="inline-block px-2.5 py-1 bg-[var(--cobalt)] text-white font-pixel text-xs rounded-[2px]">
              COLLECTOR CASE // 6 OF 6
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-main)]">
              BADGES, INTERNSHIPS & HONORS
            </h2>
          </div>
          <p className="font-mono text-xs sm:text-sm text-[var(--text-muted)]">
            CLICK ANY EMBLEM TO INSPECT VERIFIED RECORD
          </p>
        </div>

        {/* 6-Slot Collector Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5">
          {GYM_BADGES.map((badge) => {
            const isSelected = badge.id === activeBadge.id;
            return (
              <button
                key={badge.id}
                type="button"
                onClick={() => {
                  playConfirm(sfxEnabled);
                  setSelectedId(badge.id);
                }}
                className={`dex-btn p-4 flex flex-col items-center text-center gap-2.5 cursor-pointer ${
                  isSelected
                    ? 'bg-[var(--bg-card)]'
                    : 'bg-[var(--bg-surface)] opacity-80 hover:opacity-100'
                }`}
                style={{
                  borderColor: isSelected ? badge.color : 'var(--border-ink)',
                }}
              >
                <Motion.div
                  animate={isSelected ? { y: -2, scale: 1.05 } : { y: 0, scale: 1 }}
                  transition={{ type: 'spring', stiffness: 380, damping: 24 }}
                >
                  <GymBadgeEmblem type={badge.emblemType} color={badge.color} size={48} />
                </Motion.div>
                <div className="space-y-1">
                  <p className="font-pixel text-xs text-[var(--text-main)] leading-snug">
                    {badge.badgeName}
                  </p>
                  <p className="font-mono text-xs font-semibold text-[var(--text-muted)]">
                    {badge.period}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Expanded Badge Dossier Panel */}
        <AnimatePresence mode="wait">
          <Motion.div
            key={activeBadge.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
            className="dex-frame p-5 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center gap-5"
          >
            <div className="p-3 bg-[var(--bg-inset)] border-2 border-[var(--border-ink)] rounded-[2px] shrink-0">
              <GymBadgeEmblem type={activeBadge.emblemType} color={activeBadge.color} size={60} />
            </div>

            <div className="space-y-2 flex-1">
              <div className="flex flex-wrap items-center gap-2.5">
                <span
                  className="px-2.5 py-0.5 text-white font-pixel text-xs rounded-[2px]"
                  style={{ backgroundColor: activeBadge.color }}
                >
                  {activeBadge.period}
                </span>
                <span className="font-mono text-sm font-bold text-[var(--gold)]">
                  {activeBadge.highlight}
                </span>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-[var(--text-main)]">
                {activeBadge.role}
              </h3>
              <p className="text-sm sm:text-base text-[var(--text-muted)] leading-relaxed">
                {activeBadge.details}
              </p>
            </div>
          </Motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
