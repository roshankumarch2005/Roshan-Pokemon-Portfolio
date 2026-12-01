import { useState } from 'react';
import { motion as Motion } from 'framer-motion';
import { RotateCcw, Copy, Check, Mail, Phone, Github, Send } from 'lucide-react';
import { ENCOUNTER_OPPONENT, TRAINER_PROFILE } from '../data/trainerData';
import { CaptureCapsuleIcon } from './PixelSprites';
import SegmentedBar from './SegmentedBar';
import { playHit, playEvolve, playBlip } from '../utils/soundFx';

const COMMAND_RESPONSES = {
  help: 'Available commands: whoami | btp | intern | projects | skills | awards | contact | clear',
  whoami: 'Roshan Kumar Chellagonda (EE23B009) — B.Tech Electrical Engineering @ IIT Tirupati (2023–2027), AI Vision & Full-Stack Builder.',
  btp: 'STAR-Net (UCSF-BMSR, 648 pts): 85.68% Binary Dice (+7.18 pp), 1.22 mm Ensemble Med HD95, 7.80 mm WT HD95 (-47.5%), 1.49M DS-Conv3D params (-95%). Guided by Dr. Gorthi & Dr. Sivapuram.',
  intern: 'Full Stack Intern @ Webstack Academy: Shipped AI_FoodProjectApp with React/Redux Toolkit, JWT Auth, Stripe checkout, Cloudinary & Groq Llama-3.1-8B sentiment analysis.',
  projects: '[1] STAR-Net + Brain Tumor CNN prototype  [2] AI_FoodProjectApp  [3] QuickAI SaaS  [4] Epione Health  [5] Retail SQL/BI  [6] Number Plate ANPR.',
  skills: 'Python, C++, JS, SQL | PyTorch, nnU-Net v2, SimpleITK, NiBabel, PyVista, OpenCV | React, Redux Toolkit, Node, Express, MongoDB, PostgreSQL | Linux, Tmux.',
  awards: 'JEE Top 1% Nationwide | Core Member, Sigma Squad (AI/ML Club) | Council Member, AAC IIT Tirupati | Oracle OCI AI Foundations (2025) | Cisco Data Analytics.',
  contact: `Email: ${TRAINER_PROFILE.email} | Phone: ${TRAINER_PROFILE.phone} | GitHub: ${TRAINER_PROFILE.github}`,
};

export default function DebugArenaAndContact({ sfxEnabled }) {
  const [hp, setHp] = useState(ENCOUNTER_OPPONENT.maxHp);
  const [combatLog, setCombatLog] = useState(
    'A bloated 31.2M-param baseline segmentation model appeared! Select an engineering move to optimize it.'
  );
  const [hitCount, setHitCount] = useState(0);

  const [terminalLines, setTerminalLines] = useState([
    { type: 'sys', text: 'ROSHAN-OS CLI v2.7 initialized. Type `help` or click a shortcut command below.' },
  ]);
  const [cmdInput, setCmdInput] = useState('');
  const [copiedField, setCopiedField] = useState(null);

  const isDefeated = hp <= 0;

  const executeMove = (move) => {
    if (isDefeated) return;
    const nextHp = Math.max(0, hp - move.damage);
    setHp(nextHp);
    setHitCount((c) => c + 1);

    if (nextHp === 0) {
      playEvolve(sfxEnabled);
      setCombatLog(`${move.log} MODEL OPTIMIZED & CAPTURED AT 1.49M PARAMS!`);
    } else {
      playHit(sfxEnabled);
      setCombatLog(move.log);
    }
  };

  const resetBattle = () => {
    playBlip(sfxEnabled);
    setHp(ENCOUNTER_OPPONENT.maxHp);
    setCombatLog('Baseline restarted at 100% weight. Ready for optimization pass!');
    setHitCount(0);
  };

  const runCommand = (rawCmd) => {
    const clean = rawCmd.trim().toLowerCase();
    if (!clean) return;
    playBlip(sfxEnabled);

    if (clean === 'clear') {
      setTerminalLines([{ type: 'sys', text: 'Terminal buffer cleared.' }]);
      setCmdInput('');
      return;
    }

    const answer =
      COMMAND_RESPONSES[clean] ||
      `Unknown command "${clean}". Try: help, whoami, btp, intern, projects, skills, awards, contact.`;

    setTerminalLines((prev) => [
      ...prev.slice(-6),
      { type: 'in', text: `$ ${clean}` },
      { type: 'out', text: answer },
    ]);
    setCmdInput('');
  };

  const handleCopy = (label, value) => {
    playBlip(sfxEnabled);
    navigator.clipboard?.writeText(value).catch(() => {});
    setCopiedField(label);
    setTimeout(() => setCopiedField(null), 1800);
  };

  return (
    <section id="arena" className="py-14 border-t-2 border-[var(--border-ink)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-6">
        <div className="space-y-2">
          <span className="inline-block px-2.5 py-1 bg-[var(--emerald)] text-white font-pixel text-xs rounded-[2px]">
            INTERACTIVE ZONE
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-main)]">
            DEBUG ENCOUNTER & DIRECT TERMINAL
          </h2>
        </div>

        <div className="grid lg:grid-cols-12 gap-6">
          {/* Left Module: Interactive Optimization Mini-Battle */}
          <div className="lg:col-span-6 dex-frame p-4 sm:p-5 flex flex-col justify-between space-y-4">
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-[var(--border-ink)] pb-2.5">
                <span className="font-pixel text-xs sm:text-sm text-[var(--crimson)]">
                  WILD BENCHMARK ENCOUNTER
                </span>
                <button
                  type="button"
                  onClick={resetBattle}
                  className="dex-btn px-3 py-1.5 bg-[var(--bg-card)] text-[var(--text-main)] font-mono text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                >
                  <RotateCcw size={13} />
                  RESET
                </button>
              </div>

              {/* Opponent Status Arena Box */}
              <div className="p-4 bg-[var(--bg-inset)] border-2 border-[var(--border-ink)] rounded-[2px] space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-pixel text-sm sm:text-base text-[var(--text-main)]">
                        {ENCOUNTER_OPPONENT.name}
                      </span>
                      <span className="font-mono text-xs sm:text-sm font-bold text-[var(--gold)]">
                        LV.{ENCOUNTER_OPPONENT.level}
                      </span>
                    </div>
                    <p className="font-mono text-xs sm:text-sm text-[var(--text-muted)] mt-1">
                      {ENCOUNTER_OPPONENT.subtitle}
                    </p>
                  </div>

                  {/* Animated Pixel Monster Cube / Captured Core */}
                  <Motion.div
                    key={hitCount}
                    animate={
                      isDefeated
                        ? { scale: [1, 1.15, 1] }
                        : hitCount > 0
                        ? { x: [0, -6, 6, -4, 0] }
                        : {}
                    }
                    transition={{ duration: 0.28 }}
                    className="p-2 bg-[var(--bg-card)] border-2 border-[var(--border-ink)] rounded-[2px] shrink-0"
                  >
                    {isDefeated ? (
                      <CaptureCapsuleIcon size={34} accent="var(--emerald)" />
                    ) : (
                      <svg width="34" height="34" viewBox="0 0 16 16" className="pixel-render">
                        <rect x="3" y="2" width="10" height="10" fill="#DC2626" />
                        <rect x="4" y="4" width="3" height="2" fill="#FEF08A" />
                        <rect x="9" y="4" width="3" height="2" fill="#FEF08A" />
                        <rect x="5" y="8" width="6" height="2" fill="#090B0D" />
                        <rect x="2" y="12" width="4" height="2" fill="#7F1D1D" />
                        <rect x="10" y="12" width="4" height="2" fill="#7F1D1D" />
                      </svg>
                    )}
                  </Motion.div>
                </div>

                <SegmentedBar
                  label="UNOPTIMIZED OVERHEAD HP"
                  value={hp}
                  color={hp > 50 ? 'var(--crimson)' : hp > 20 ? 'var(--gold)' : 'var(--emerald)'}
                  segments={16}
                  rightText={`${hp}%`}
                />
              </div>

              {/* Combat Dialogue Log */}
              <div className="p-4 bg-[var(--bg-dialogue)] text-[var(--text-dialogue)] border-2 border-[var(--border-strong)] rounded-[2px] min-h-[84px] font-mono text-sm sm:text-base leading-relaxed">
                {combatLog}
              </div>
            </div>

            {/* 4 Engineering Moves */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {ENCOUNTER_OPPONENT.moves.map((mv) => (
                <button
                  key={mv.id}
                  type="button"
                  disabled={isDefeated}
                  onClick={() => executeMove(mv)}
                  className={`dex-btn p-3.5 text-left flex items-center justify-between gap-2 cursor-pointer ${
                    isDefeated
                      ? 'bg-[var(--bg-inset)] opacity-45 cursor-not-allowed'
                      : 'bg-[var(--bg-card)] hover:bg-[var(--bg-surface)]'
                  }`}
                >
                  <div>
                    <span
                      className="inline-block px-2 py-0.5 text-xs font-mono font-bold text-white rounded-[2px] mb-1.5"
                      style={{ backgroundColor: mv.color }}
                    >
                      {mv.tag}
                    </span>
                    <p className="font-pixel text-xs sm:text-sm text-[var(--text-main)]">
                      {mv.label}
                    </p>
                  </div>
                  <span className="font-mono text-xs sm:text-sm font-bold text-[var(--text-muted)]">
                    -{mv.damage}HP
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Right Module: Field CLI Terminal + Direct Transmission */}
          <div className="lg:col-span-6 flex flex-col gap-5">
            {/* Command Terminal */}
            <div className="dex-frame p-4 sm:p-5 space-y-3 flex-1 flex flex-col justify-between">
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-ink)] pb-2.5">
                  <span className="font-pixel text-xs sm:text-sm text-[var(--text-main)]">
                    TERMINAL // QUERY TRAINER
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {['btp', 'intern', 'skills', 'awards'].map((shortcut) => (
                      <button
                        key={shortcut}
                        type="button"
                        onClick={() => runCommand(shortcut)}
                        className="px-2.5 py-0.5 bg-[var(--bg-card)] border border-[var(--border-ink)] font-mono text-xs font-bold text-[var(--text-muted)] hover:text-[var(--text-main)] rounded-[2px] cursor-pointer"
                      >
                        {shortcut}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="p-3.5 bg-[var(--bg-inset)] border border-[var(--border-ink)] rounded-[2px] h-52 overflow-y-auto space-y-2.5 font-mono text-sm">
                  {terminalLines.map((line, i) => (
                    <p
                      key={i}
                      className={
                        line.type === 'in'
                          ? 'text-[var(--gold)] font-bold'
                          : line.type === 'sys'
                          ? 'text-[var(--teal)]'
                          : 'text-[var(--text-main)] leading-relaxed'
                      }
                    >
                      {line.text}
                    </p>
                  ))}
                </div>
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  runCommand(cmdInput);
                }}
                className="flex items-center gap-2"
              >
                <input
                  type="text"
                  value={cmdInput}
                  onChange={(e) => setCmdInput(e.target.value)}
                  placeholder="Type command (btp, intern, projects, clear)..."
                  className="flex-1 px-3.5 py-2.5 bg-[var(--bg-inset)] border-2 border-[var(--border-ink)] rounded-[2px] font-mono text-sm text-[var(--text-main)] focus:outline-none focus:border-[var(--crimson)]"
                />
                <button
                  type="submit"
                  className="dex-btn px-4 py-2.5 bg-[var(--crimson)] text-white font-mono text-sm font-bold flex items-center gap-1.5 cursor-pointer"
                >
                  RUN
                  <Send size={14} />
                </button>
              </form>
            </div>

            {/* Direct Transmission Links */}
            <div className="dex-frame p-4 sm:p-5 space-y-3.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-pixel text-xs sm:text-sm text-[var(--text-main)]">
                  OPEN COMM CHANNELS
                </span>
                <span className="font-mono text-xs sm:text-sm text-[var(--emerald)] font-bold">
                  OPEN FOR SWE / ML ROLES
                </span>
              </div>

              <div className="grid sm:grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => handleCopy('email', TRAINER_PROFILE.email)}
                  className="dex-btn p-3.5 bg-[var(--bg-card)] text-left flex items-center justify-between gap-2 cursor-pointer"
                >
                  <div className="min-w-0">
                    <span className="flex items-center gap-1.5 font-mono text-xs text-[var(--text-muted)]">
                      <Mail size={13} /> EMAIL (COPY)
                    </span>
                    <p className="font-mono text-xs sm:text-sm font-bold text-[var(--text-main)] truncate mt-0.5">
                      {TRAINER_PROFILE.email}
                    </p>
                  </div>
                  {copiedField === 'email' ? (
                    <Check size={16} className="text-[var(--emerald)] shrink-0" />
                  ) : (
                    <Copy size={15} className="text-[var(--text-muted)] shrink-0" />
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => handleCopy('phone', TRAINER_PROFILE.phone)}
                  className="dex-btn p-3.5 bg-[var(--bg-card)] text-left flex items-center justify-between gap-2 cursor-pointer"
                >
                  <div className="min-w-0">
                    <span className="flex items-center gap-1.5 font-mono text-xs text-[var(--text-muted)]">
                      <Phone size={13} /> PHONE (COPY)
                    </span>
                    <p className="font-mono text-xs sm:text-sm font-bold text-[var(--text-main)] truncate mt-0.5">
                      {TRAINER_PROFILE.phone}
                    </p>
                  </div>
                  {copiedField === 'phone' ? (
                    <Check size={16} className="text-[var(--emerald)] shrink-0" />
                  ) : (
                    <Copy size={15} className="text-[var(--text-muted)] shrink-0" />
                  )}
                </button>
              </div>

              <a
                href={TRAINER_PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="dex-btn w-full p-3.5 bg-[var(--crimson)] hover:bg-[var(--crimson-hover)] text-white font-mono text-sm font-bold flex items-center justify-center gap-2"
              >
                <Github size={16} />
                GITHUB.COM/{TRAINER_PROFILE.handle.toUpperCase()}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
