import { motion as Motion } from 'framer-motion';

/**
 * Renders a discrete segmented hardware progress meter (no gradients).
 */
export default function SegmentedBar({
  label,
  value,
  color = 'var(--crimson)',
  segments = 12,
  showValue = true,
  rightText = null,
}) {
  const filledCount = Math.round((Math.min(100, Math.max(0, value)) / 100) * segments);

  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between text-xs sm:text-sm font-mono">
        <span className="font-semibold tracking-wider text-[var(--text-main)]">{label}</span>
        {showValue && (
          <span className="text-[var(--text-muted)] font-semibold">
            {rightText ?? `${value}/100`}
          </span>
        )}
      </div>
      <div
        className="grid gap-1 p-1 bg-[var(--bg-inset)] border border-[var(--border-ink)] rounded-[2px]"
        style={{ gridTemplateColumns: `repeat(${segments}, minmax(0, 1fr))` }}
      >
        {Array.from({ length: segments }).map((_, idx) => {
          const isActive = idx < filledCount;
          return (
            <Motion.div
              key={idx}
              initial={{ opacity: 0.2, scaleY: 0.6 }}
              whileInView={{ opacity: 1, scaleY: 1 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.18, delay: idx * 0.022 }}
              className="h-2.5 rounded-[1px]"
              style={{
                backgroundColor: isActive ? color : 'var(--border-ink)',
                opacity: isActive ? 1 : 0.28,
              }}
            />
          );
        })}
      </div>
    </div>
  );
}
