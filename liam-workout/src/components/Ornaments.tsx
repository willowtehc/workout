// Classical ornamental components — used sparingly as punctuation

export const ROMAN = ['', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X'];

export function toRoman(n: number): string {
  if (n <= 10) return ROMAN[n] ?? String(n);
  const vals = [
    [10, 'X'], [9, 'IX'], [8, 'VIII'], [7, 'VII'], [6, 'VI'], [5, 'V'],
    [4, 'IV'], [3, 'III'], [2, 'II'], [1, 'I'],
  ] as const;
  let out = '';
  let rem = n;
  for (const [v, s] of vals) {
    while (rem >= v) {
      out += s;
      rem -= v;
    }
  }
  return out;
}

// Thin gold rule with small central diamond
export function GoldRule({ className = '' }: { className?: string }) {
  return <div className={`rule-gold ${className}`} />;
}

// A centered ornament used between sections — ◆ with thin side lines
export function DiamondOrnament({ className = '', color }: { className?: string; color?: string }) {
  const c = color ?? '#d4a574';
  return (
    <div className={`flex items-center justify-center gap-3 ${className}`}>
      <div className="h-px w-10" style={{ background: `linear-gradient(90deg, transparent, ${c}55)` }} />
      <svg width="8" height="8" viewBox="0 0 8 8" fill={c} style={{ opacity: 0.7 }}>
        <rect x="0" y="0" width="8" height="8" transform="rotate(45 4 4)" />
      </svg>
      <div className="h-px w-10" style={{ background: `linear-gradient(90deg, ${c}55, transparent)` }} />
    </div>
  );
}

// Small-caps imperial label — e.g. "THE WEEK"
export function ImperialLabel({ children, className = '', gold = false }: { children: React.ReactNode; className?: string; gold?: boolean }) {
  return (
    <span className={`${gold ? 'label-imperial-gold' : 'label-imperial'} ${className}`}>
      {children}
    </span>
  );
}
