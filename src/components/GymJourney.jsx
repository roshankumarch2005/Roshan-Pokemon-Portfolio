import { useState } from 'react';
import { motion as Motion, AnimatePresence } from 'framer-motion';
import { GYM_BADGES } from '../data/trainerData';
import { GymBadgeEmblem } from './PixelSprites';
import PokemonSpriteImg from './PokemonSpriteImg';
import { playConfirm } from '../utils/soundFx';

export default function GymJourney({ sfxEnabled }) {
  const [selectedId, setSelectedId] = useState(GYM_BADGES[0].id);
  const activeBadge = GYM_BADGES.find((b) => b.id === selectedId) || GYM_BADGES[0];

  return (
    <section id="badges" className="py-12 border-t-2 border-[var(--border-ink)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-1.5">
            <span className="inline-block px-2.5 py-1 bg-[var(--cobalt)] text-white font-pixel text-xs rounded-[2px]">
              COLLECTOR CASE · 6 / 6
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-main)]">
              BADGES & HONORS
            </h2>
          </div>
          <p className="font-mono text-xs sm:text-sm text-[var(--text-muted)]">
            INTERNSHIP · BTP · LEADERSHIP · CERTS
          </p>
        </div>

        {/* 6-Slot Collector Case with Guardian Minis */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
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
                className={`dex-btn p-3.5 flex flex-col items-center text-center gap-2 cursor-pointer ${
                  isSelected
                    ? 'bg-[var(--bg-card)]'
                    : 'bg-[var(--bg-surface)] opacity-85 hover:opacity-100'
                }`}
                style={{
                  borderColor: isSelected ? badge.color : 'var(--border-ink)',
                }}
              >
                <Motion.div
                  animate={isSelected ? { y: -2, scale: 1.06 } : { y: 0, scale: 1 }}
                  transition={{ type: 'spring', stiffness: 380, damping: 24 }}
                >
                  <GymBadgeEmblem type={badge.emblemType} color={badge.color} size={46} />
                </Motion.div>
                <div className="space-y-0.5">
                  <p className="font-pixel text-xs text-[var(--text-main)] leading-snug">
                    {badge.badgeName}
                  </p>
                  <p className="font-mono text-xs font-semibold text-[var(--text-muted)]">
                    {badge.highlight}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Compact Dossier Bar with Badge Guardian Pokémon */}
        <AnimatePresence mode="wait">
          <Motion.div
            key={activeBadge.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18 }}
            className="dex-frame p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
          >
            <div className="flex items-center gap-4">
              <div className="p-2.5 bg-[var(--bg-inset)] border-2 border-[var(--border-ink)] rounded-[2px] shrink-0">
                <GymBadgeEmblem type={activeBadge.emblemType} color={activeBadge.color} size={52} />
              </div>

              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className="px-2 py-0.5 text-white font-pixel text-xs rounded-[2px]"
                    style={{ backgroundColor: activeBadge.color }}
                  >
                    {activeBadge.period}
                  </span>
                  <span className="font-mono text-xs sm:text-sm font-bold text-[var(--gold)]">
                    {activeBadge.highlight}
                  </span>
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-[var(--text-main)]">
                  {activeBadge.role}
                </h3>
                <p className="text-sm text-[var(--text-muted)]">{activeBadge.details}</p>
              </div>
            </div>

            <div className="p-2 bg-[var(--bg-inset)] border-2 border-[var(--border-ink)] rounded-[2px] shrink-0 self-end sm:self-center">
              <PokemonSpriteImg
                dexId={activeBadge.pokeId}
                variant="animFront"
                alt={activeBadge.badgeName}
                className="w-16 h-16"
              />
            </div>
          </Motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
