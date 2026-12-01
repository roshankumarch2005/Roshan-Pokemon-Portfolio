import { useState } from 'react';
import { motion as Motion } from 'framer-motion';
import { RotateCcw, Copy, Check, Mail, Phone, Github, Send } from 'lucide-react';
import { ENCOUNTER_OPPONENT, TRAINER_PROFILE } from '../data/trainerData';
import { PokeBallIcon } from './PixelSprites';
import PokemonSpriteImg from './PokemonSpriteImg';
import SegmentedBar from './SegmentedBar';
import { playHit, playEvolve, playBlip } from '../utils/soundFx';

const COMMAND_RESPONSES = {
  help: 'Commands: whoami | btp | intern | projects | skills | awards | contact | clear',
  whoami: 'Roshan Kumar Chellagonda (EE23B009) · IIT Tirupati EE (2023–2027).',
  btp: 'STAR-Net (UCSF-BMSR): 85.68% Dice, 1.22 mm HD95, 7.80 mm WT HD95, 1.49M params (-95%).',
  intern: 'Webstack Academy Intern: Shipped AI_FoodProjectApp (MERN + Redux + Stripe + Groq Llama-3.1).',
  projects: '#150 STAR-Net · #143 AI_FoodProject · #006 QuickAI · #113 Epione · #065 Analytics · #081 ANPR.',
  skills: 'Python, C++, JS, SQL · PyTorch, nnU-Net v2, OpenCV · React, Redux, Node, MongoDB, PostgreSQL.',
  awards: 'JEE Top 1% · Sigma Squad Core · AAC Council · Oracle OCI AI (2025) · Cisco Analytics.',
  contact: `${TRAINER_PROFILE.email} · ${TRAINER_PROFILE.phone}`,
};

export default function DebugArenaAndContact({ activePartner, sfxEnabled }) {
  const [hp, setHp] = useState(ENCOUNTER_OPPONENT.maxHp);
  const [combatLog, setCombatLog] = useState(null);
  const [hitCount, setHitCount] = useState(0);

  const [terminalLines, setTerminalLines] = useState([
    { type: 'sys', text: 'ROSHAN-OS CLI ready. Click a tag or type `help`.' },
  ]);
  const [cmdInput, setCmdInput] = useState('');
  const [copiedField, setCopiedField] = useState(null);

  const isDefeated = hp <= 0;
  const displayLog =
    combatLog ?? `Go ${activePartner.name}! Optimize bloated ${ENCOUNTER_OPPONENT.name}!`;

  const executeMove = (move) => {
    if (isDefeated) return;
    const nextHp = Math.max(0, hp - move.damage);
    setHp(nextHp);
    setHitCount((c) => c + 1);

    if (nextHp === 0) {
      playEvolve(sfxEnabled);
      setCombatLog(`${move.log} ${ENCOUNTER_OPPONENT.name} CAPTURED AT 1.49M PARAMS!`);
    } else {
      playHit(sfxEnabled);
      setCombatLog(move.log);
    }
  };

  const resetBattle = () => {
    playBlip(sfxEnabled);
    setHp(ENCOUNTER_OPPONENT.maxHp);
    setCombatLog(null);
    setHitCount(0);
  };

  const runCommand = (rawCmd) => {
    const clean = rawCmd.trim().toLowerCase();
    if (!clean) return;
    playBlip(sfxEnabled);

    if (clean === 'clear') {
      setTerminalLines([{ type: 'sys', text: 'Buffer cleared.' }]);
      setCmdInput('');
      return;
    }

    const answer =
      COMMAND_RESPONSES[clean] || `Unknown "${clean}". Try: btp, intern, skills, awards.`;

    setTerminalLines((prev) => [
      ...prev.slice(-4),
      { type: 'in', text: `$ ${clean}` },
      { type: 'out', text: answer },
    ]);
    setCmdInput('');
  };

  const handleCopy = (label, value) => {
    playBlip(sfxEnabled);
    navigator.clipboard?.writeText(value).catch(() => {});
    setCopiedField(label);
    setTimeout(() => setCopiedField(null), 1600);
  };

  return (
    <section id="arena" className="py-12 border-t-2 border-[var(--border-ink)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-5">
        <div className="space-y-1.5">
          <span className="inline-block px-2.5 py-1 bg-[var(--emerald)] text-white font-pixel text-xs rounded-[2px]">
            GBA BATTLE STAGE
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-main)]">
            DEBUG BATTLE & TERMINAL
          </h2>
        </div>

        <div className="grid lg:grid-cols-12 gap-6">
          {/* Left: Authentic Double-Facing Sprite Battle Stage */}
          <div className="lg:col-span-6 dex-frame p-4 sm:p-5 flex flex-col justify-between space-y-4">
            <div className="flex items-center justify-between border-b border-[var(--border-ink)] pb-2">
              <span className="font-pixel text-xs sm:text-sm text-[var(--crimson)]">
                OPTIMIZATION ENCOUNTER
              </span>
              <button
                type="button"
                onClick={resetBattle}
                className="dex-btn px-3 py-1 bg-[var(--bg-card)] text-[var(--text-main)] font-mono text-xs font-bold flex items-center gap-1.5 cursor-pointer"
              >
                <RotateCcw size={13} />
                RESET
              </button>
            </div>

            {/* Dual-Platform Battle Viewport */}
            <div className="p-4 bg-[var(--bg-inset)] border-2 border-[var(--border-strong)] rounded-[2px] space-y-4">
              {/* Top Row: Opponent HUD Left + Wild MUK Sprite Right */}
              <div className="grid grid-cols-12 gap-3 items-center">
                <div className="col-span-7 p-2.5 bg-[var(--bg-card)] border-2 border-[var(--border-ink)] rounded-[2px] space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-pixel text-xs text-[var(--text-main)] truncate">
                      {ENCOUNTER_OPPONENT.name}
                    </span>
                    <span className="font-mono text-xs font-bold text-[var(--gold)] shrink-0">
                      LV.{ENCOUNTER_OPPONENT.level}
                    </span>
                  </div>
                  <SegmentedBar
                    label="OVERHEAD"
                    value={hp}
                    color={hp > 50 ? 'var(--crimson)' : hp > 20 ? 'var(--gold)' : 'var(--emerald)'}
                    segments={12}
                    rightText={`${hp}%`}
                  />
                </div>

                <div className="col-span-5 flex flex-col items-center justify-center relative">
                  <Motion.div
                    key={`enemy-${hitCount}`}
                    animate={
                      isDefeated
                        ? { scale: [1, 1.15, 1] }
                        : hitCount > 0
                        ? { x: [0, -8, 8, -5, 0] }
                        : {}
                    }
                    transition={{ duration: 0.28 }}
                    className="relative z-10"
                  >
                    {isDefeated ? (
                      <div className="p-3 bg-[var(--bg-card)] border-2 border-[var(--emerald)] rounded-[2px]">
                        <PokeBallIcon size={44} accent="var(--emerald)" />
                      </div>
                    ) : (
                      <PokemonSpriteImg
                        dexId={ENCOUNTER_OPPONENT.dexId}
                        variant="animFront"
                        alt={ENCOUNTER_OPPONENT.name}
                        className="w-24 h-24 sm:w-28 sm:h-28"
                      />
                    )}
                  </Motion.div>
                  <div className="w-28 h-3 bg-[var(--border-ink)] border border-[var(--border-strong)] -mt-2" />
                </div>
              </div>

              {/* Bottom Row: Player Back-Sprite Left + Partner HUD Right */}
              <div className="grid grid-cols-12 gap-3 items-center pt-1">
                <div className="col-span-5 flex flex-col items-center justify-center relative">
                  <Motion.div
                    key={`player-${hitCount}`}
                    animate={hitCount > 0 ? { x: [0, 14, -4, 0], y: [0, -6, 0] } : {}}
                    transition={{ duration: 0.25 }}
                    className="relative z-10"
                  >
                    <PokemonSpriteImg
                      dexId={activePartner.dexId}
                      variant="animBack"
                      alt={activePartner.name}
                      className="w-24 h-24 sm:w-28 sm:h-28"
                    />
                  </Motion.div>
                  <div className="w-28 h-3 bg-[var(--border-ink)] border border-[var(--border-strong)] -mt-2" />
                </div>

                <div className="col-span-7 p-2.5 bg-[var(--bg-card)] border-2 border-[var(--border-ink)] rounded-[2px] space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-pixel text-xs text-[var(--text-main)] truncate">
                      {activePartner.name}
                    </span>
                    <span
                      className="font-mono text-xs font-bold shrink-0"
                      style={{ color: activePartner.color }}
                    >
                      LV.22
                    </span>
                  </div>
                  <SegmentedBar
                    label="HP"
                    value={100}
                    color="var(--emerald)"
                    segments={12}
                    rightText="100/100"
                  />
                </div>
              </div>
            </div>

            {/* Dialogue Box */}
            <div className="p-3.5 bg-[var(--bg-dialogue)] text-[var(--text-dialogue)] border-2 border-[var(--border-strong)] rounded-[2px] min-h-[64px] font-mono text-xs sm:text-sm font-medium flex items-center">
              {displayLog}
            </div>

            {/* 4 Attack Buttons */}
            <div className="grid grid-cols-2 gap-2.5">
              {ENCOUNTER_OPPONENT.moves.map((mv) => (
                <button
                  key={mv.id}
                  type="button"
                  disabled={isDefeated}
                  onClick={() => executeMove(mv)}
                  className={`dex-btn p-3 text-left flex items-center justify-between gap-2 cursor-pointer ${
                    isDefeated
                      ? 'bg-[var(--bg-inset)] opacity-45 cursor-not-allowed'
                      : 'bg-[var(--bg-card)] hover:bg-[var(--bg-surface)]'
                  }`}
                >
                  <div className="min-w-0">
                    <span
                      className="inline-block px-1.5 py-0.5 text-xs font-mono font-bold text-white rounded-[2px] mb-1"
                      style={{ backgroundColor: mv.color }}
                    >
                      {mv.tag}
                    </span>
                    <p className="font-pixel text-xs text-[var(--text-main)] truncate">{mv.label}</p>
                  </div>
                  <span className="font-mono text-xs font-bold text-[var(--text-muted)] shrink-0">
                    -{mv.damage}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Right: Quick CLI Terminal & Contact Links */}
          <div className="lg:col-span-6 flex flex-col gap-5">
            <div className="dex-frame p-4 sm:p-5 space-y-3 flex-1 flex flex-col justify-between">
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-ink)] pb-2">
                  <span className="font-pixel text-xs sm:text-sm text-[var(--text-main)]">
                    CLI // FAST FACTS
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

                <div className="p-3.5 bg-[var(--bg-inset)] border border-[var(--border-ink)] rounded-[2px] h-48 overflow-y-auto space-y-2 font-mono text-xs sm:text-sm">
                  {terminalLines.map((line, i) => (
                    <p
                      key={i}
                      className={
                        line.type === 'in'
                          ? 'text-[var(--gold)] font-bold'
                          : line.type === 'sys'
                          ? 'text-[var(--teal)]'
                          : 'text-[var(--text-main)] leading-snug'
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
                  placeholder="btp | intern | projects | clear"
                  className="flex-1 px-3 py-2 bg-[var(--bg-inset)] border-2 border-[var(--border-ink)] rounded-[2px] font-mono text-sm text-[var(--text-main)] focus:outline-none focus:border-[var(--crimson)]"
                />
                <button
                  type="submit"
                  className="dex-btn px-4 py-2 bg-[var(--crimson)] text-white font-mono text-sm font-bold flex items-center gap-1.5 cursor-pointer"
                >
                  RUN
                  <Send size={14} />
                </button>
              </form>
            </div>

            {/* Direct Contact Strip */}
            <div className="dex-frame p-4 sm:p-5 space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-pixel text-xs sm:text-sm text-[var(--text-main)]">
                  CONNECT WITH ROSHAN
                </span>
                <span className="font-mono text-xs font-bold text-[var(--emerald)]">
                  SWE / ML ROLES
                </span>
              </div>

              <div className="grid sm:grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => handleCopy('email', TRAINER_PROFILE.email)}
                  className="dex-btn p-3 bg-[var(--bg-card)] text-left flex items-center justify-between gap-2 cursor-pointer"
                >
                  <div className="min-w-0">
                    <span className="flex items-center gap-1.5 font-mono text-xs text-[var(--text-muted)]">
                      <Mail size={13} /> EMAIL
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
                  className="dex-btn p-3 bg-[var(--bg-card)] text-left flex items-center justify-between gap-2 cursor-pointer"
                >
                  <div className="min-w-0">
                    <span className="flex items-center gap-1.5 font-mono text-xs text-[var(--text-muted)]">
                      <Phone size={13} /> PHONE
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
                className="dex-btn w-full p-3 bg-[var(--crimson)] hover:bg-[var(--crimson-hover)] text-white font-mono text-sm font-bold flex items-center justify-center gap-2"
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
