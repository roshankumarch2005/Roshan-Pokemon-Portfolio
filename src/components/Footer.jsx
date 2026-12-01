import { TRAINER_PROFILE } from '../data/trainerData';

export default function Footer() {
  return (
    <footer className="border-t-2 border-[var(--border-ink)] bg-[var(--bg-surface)] py-5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs font-mono text-[var(--text-muted)]">
        <p>
          {TRAINER_PROFILE.name.toUpperCase()} · {TRAINER_PROFILE.id} · {TRAINER_PROFILE.location}
        </p>
        <p>
          Non-commercial fan tribute portfolio · Sprites via PokéAPI (© Nintendo / GAME FREAK)
        </p>
      </div>
    </footer>
  );
}
