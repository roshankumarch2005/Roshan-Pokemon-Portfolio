import { TRAINER_PROFILE } from '../data/trainerData';

export default function Footer() {
  return (
    <footer className="border-t-2 border-[var(--border-ink)] bg-[var(--bg-surface)] py-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs sm:text-sm font-mono text-[var(--text-muted)]">
        <p>
          ROSHAN KUMAR CHELLAGONDA · {TRAINER_PROFILE.id} · {TRAINER_PROFILE.location}
        </p>
        <p>100% ORIGINAL RETRO MON-DEX HANDHELD UI · ZERO GRADIENTS · ZERO EXTERNAL SPRITES</p>
      </div>
    </footer>
  );
}
