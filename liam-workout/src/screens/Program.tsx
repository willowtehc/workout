import { motion } from 'framer-motion';
import { ChevronRight, Dumbbell, Plus, Lightbulb, Zap, RefreshCw, Heart, Utensils, BarChart3 } from 'lucide-react';
import { program, looksmaxxingMuscles, weeklyVolume, equipment, recommendedAdds, hacks, progressionRules, deloadProtocol, cardioProgression, nutrition } from '../data/program';
import type { Route } from '../App';
import { toRoman, DiamondOrnament, ImperialLabel } from '../components/Ornaments';

interface Props {
  navigate: (route: Route) => void;
}

export default function Program({ navigate }: Props) {
  return (
    <div className="py-6 md:py-10 space-y-9">
      <header className="text-center space-y-2 pt-2">
        <p className="label-imperial-gold">The Program</p>
        <h1 className="h-display text-5xl md:text-6xl font-semibold text-text">Liam&apos;s Optimized</h1>
        <p className="text-sm text-text-muted italic font-serif">Dumbbell home training · Strength · Aesthetics · Health</p>
        <DiamondOrnament className="pt-2" />
      </header>

      {/* The week */}
      <section className="space-y-3">
        <SectionHeader icon={Zap} label="Weekly Split" />
        <div className="space-y-2">
          {program.map((day, idx) => (
            <motion.button
              key={day.id}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.03 }}
              onClick={() => navigate({ name: 'workout', dayIndex: day.index })}
              className="card card-hover w-full p-4 flex items-center gap-4 text-left group"
            >
              {/* Roman numeral accent */}
              <div
                className="h-display text-2xl font-semibold tabular shrink-0 w-8 text-center"
                style={{ color: day.color, letterSpacing: '0.04em' }}
              >
                {toRoman(day.index + 1)}
              </div>
              <div
                className="w-px self-stretch"
                style={{ background: `linear-gradient(180deg, transparent, ${day.color}60, transparent)` }}
              />
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-[9px] font-bold uppercase tracking-[0.24em] text-text-faint tabular">
                    {day.dayShort}
                  </span>
                  <span
                    className="chip"
                    style={{ background: `${day.color}15`, color: day.color, border: `1px solid ${day.color}28` }}
                  >
                    {day.subtitle}
                  </span>
                </div>
                <h3 className="h-display text-xl font-semibold text-text mt-0.5 leading-tight">{day.title}</h3>
                <p className="text-[11px] text-text-muted mt-1 tracking-wide">
                  {day.muscles} · {day.duration}
                </p>
              </div>
              <ChevronRight size={16} className="text-text-faint shrink-0 group-hover:text-accent transition-colors" />
            </motion.button>
          ))}
        </div>
      </section>

      {/* Equipment */}
      <section className="space-y-3">
        <SectionHeader icon={Dumbbell} label="Equipment" />
        <div className="card p-5 space-y-3">
          {equipment.map((item) => (
            <div key={item} className="flex items-start gap-3">
              <div className="h-6 w-6 rounded bg-accent/10 flex items-center justify-center text-accent shrink-0 border border-accent/20">
                <Dumbbell size={11} />
              </div>
              <p className="text-sm text-text flex-1 leading-relaxed pt-0.5">{item}</p>
            </div>
          ))}
          <div className="rule-gold my-2" style={{ opacity: 0.4 }} />
          <p className="label-imperial">Recommended adds</p>
          {recommendedAdds.map((item) => (
            <div key={item} className="flex items-start gap-3">
              <Plus size={13} className="text-success mt-1 shrink-0" />
              <p className="text-sm text-text-muted flex-1 leading-relaxed">{item}</p>
            </div>
          ))}
          <div className="rule-gold my-2" style={{ opacity: 0.4 }} />
          <p className="label-imperial">Hack</p>
          {hacks.map((item) => (
            <div key={item} className="flex items-start gap-3">
              <Lightbulb size={13} className="text-warning mt-1 shrink-0" />
              <p className="text-sm text-text-muted flex-1 leading-relaxed">{item}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Looksmaxxing priority */}
      <section className="space-y-3">
        <SectionHeader icon={Zap} label="Aesthetic Priority" />
        <div className="card p-2">
          {looksmaxxingMuscles.map((m) => (
            <div
              key={m.rank}
              className="flex items-center gap-3 p-3 rounded hover:bg-bg-hover/30 transition-colors"
            >
              <span className="h-display text-lg font-semibold text-accent tabular w-8 text-center">
                {toRoman(m.rank)}
              </span>
              <div className="flex-1 min-w-0">
                <p className="h-display text-base font-semibold text-text leading-tight">{m.muscle}</p>
                <p className="text-xs text-text-muted mt-0.5 leading-relaxed italic font-serif">{m.reason}</p>
              </div>
              <span className="chip bg-accent/10 text-accent border border-accent/20 tabular shrink-0 whitespace-nowrap">
                {m.volume}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Weekly volume totals */}
      <section className="space-y-3">
        <SectionHeader icon={BarChart3} label="Weekly Volume Totals" />
        <div className="card overflow-hidden">
          {weeklyVolume.map((v, idx) => (
            <div
              key={v.muscle}
              className={`flex items-start gap-3 p-4 ${idx < weeklyVolume.length - 1 ? 'border-b border-border/40' : ''}`}
            >
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-sm text-text">{v.muscle}</p>
                <p className="text-xs text-text-muted mt-0.5 leading-relaxed italic font-serif">{v.note}</p>
              </div>
              <span className="chip bg-accent/10 text-accent border border-accent/20 tabular shrink-0 whitespace-nowrap">
                {v.sets}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Progression */}
      <section className="space-y-3">
        <SectionHeader icon={RefreshCw} label="Progressive Overload" />
        <div className="card p-5 space-y-4">
          <p className="text-xs text-text-muted leading-relaxed italic font-serif">
            Move through these phases in order. Master one before adding the next.
          </p>
          {progressionRules.map((r, idx) => (
            <div key={r.phase} className="flex gap-4 pb-4 border-b border-border/30 last:border-0 last:pb-0">
              <div className="flex items-center justify-center h-8 w-8 rounded-md border border-accent/25 bg-accent/5 text-accent shrink-0 h-display tabular">
                {toRoman(idx + 1)}
              </div>
              <div className="flex-1 space-y-1.5">
                <p className="h-display text-base font-semibold text-text">{r.phase.replace(/^\d+\.\s*/, '')}</p>
                <p className="text-xs text-text-muted leading-relaxed">{r.rule}</p>
                <p className="text-[11px] text-text-faint font-mono leading-relaxed bg-bg-elevated/60 px-2 py-1.5 rounded border border-border/40">
                  {r.example}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Deload */}
      <section className="space-y-3">
        <SectionHeader icon={RefreshCw} label="Deload Protocol" />
        <div className="card p-5 space-y-3">
          <p className="text-xs text-text-muted leading-relaxed italic font-serif">
            Every 4-6 weeks OR when you feel beat up, joints ache, or motivation drops:
          </p>
          <ul className="space-y-2.5">
            {deloadProtocol.map((item, i) => (
              <li key={i} className="flex gap-2.5 text-sm text-text-muted leading-relaxed">
                <span className="text-accent/60 shrink-0 mt-1.5 text-[6px]">◆</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Cardio progression */}
      <section className="space-y-3">
        <SectionHeader icon={Heart} label="Cardio Progression" />
        <div className="card overflow-hidden">
          {cardioProgression.map((p) => (
            <div key={p.weeks} className="p-4 border-b border-border/40 last:border-0">
              <p className="label-imperial-gold">{p.weeks}</p>
              <p className="text-sm text-text-muted mt-1 leading-relaxed">{p.plan}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Nutrition */}
      <section className="space-y-3">
        <SectionHeader icon={Utensils} label="Nutrition & Recovery" />
        <div className="card p-5 space-y-4">
          {nutrition.map((n) => (
            <div key={n.label} className="space-y-1">
              <p className="label-imperial-gold">{n.label}</p>
              <p className="text-sm text-text-muted leading-relaxed">{n.value}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

function SectionHeader({ icon: Icon, label }: { icon: React.ElementType; label: string }) {
  return (
    <div className="flex items-center justify-center gap-3 py-1">
      <div className="h-px w-10 bg-gradient-to-r from-transparent to-accent/40" />
      <Icon size={12} className="text-accent/80" />
      <ImperialLabel>{label}</ImperialLabel>
      <Icon size={12} className="text-accent/80" />
      <div className="h-px w-10 bg-gradient-to-l from-transparent to-accent/40" />
    </div>
  );
}
