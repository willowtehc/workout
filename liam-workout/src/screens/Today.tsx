import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Play, Flame, Trophy, Calendar, ChevronRight, Target, Clock, Dumbbell } from 'lucide-react';
import { program, getTodayIndex } from '../data/program';
import { getStreak, getWeeklyCount, getTotalWorkouts, getCurrentSession, getCompletedSessions } from '../lib/storage';
import { getQuoteForDay } from '../data/quotes';
import type { Route } from '../App';
import { cn, relativeDay, formatDuration, todayISO } from '../lib/utils';
import { toRoman, DiamondOrnament, ImperialLabel } from '../components/Ornaments';

interface Props {
  navigate: (route: Route) => void;
}

export default function Today({ navigate }: Props) {
  const [stats, setStats] = useState({ streak: 0, weekly: 0, total: 0 });
  const [activeSession, setActiveSession] = useState<ReturnType<typeof getCurrentSession>>(null);
  const [recentSessions, setRecentSessions] = useState<ReturnType<typeof getCompletedSessions>>([]);

  useEffect(() => {
    setStats({
      streak: getStreak(),
      weekly: getWeeklyCount(),
      total: getTotalWorkouts(),
    });
    setActiveSession(getCurrentSession());
    setRecentSessions(getCompletedSessions().slice(0, 3));
  }, []);

  const todayIdx = getTodayIndex();
  const today = program[todayIdx];
  const now = new Date();
  const greeting = now.getHours() < 12 ? 'Salve' : now.getHours() < 18 ? 'Good afternoon' : 'Good evening';
  const completedToday = recentSessions.find(s => s.id === new Date().toISOString().slice(0, 10));

  return (
    <div className="py-6 md:py-10 space-y-8">
      {/* Header — salve, date, classical treatment */}
      <header className="text-center space-y-2 pt-2">
        <p className="label-imperial-gold">{greeting}, Liam</p>
        <h1 className="h-display text-5xl md:text-6xl text-text">
          {now.toLocaleDateString(undefined, { weekday: 'long' })}
        </h1>
        <p className="text-sm text-text-muted tracking-wide italic font-serif">
          {now.toLocaleDateString(undefined, { month: 'long', day: 'numeric', year: 'numeric' })}
        </p>
        <DiamondOrnament className="pt-2" />
      </header>

      {/* Resume active session banner */}
      {activeSession && (
        <motion.button
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          onClick={() => navigate({ name: 'workout', dayIndex: activeSession.dayIndex })}
          className="w-full card p-4 border-accent/40 bg-accent/5 flex items-center gap-3 hover:bg-accent/10 transition-all"
        >
          <div className="h-10 w-10 rounded-full bg-accent flex items-center justify-center shrink-0">
            <Play size={16} className="text-bg fill-bg ml-0.5" />
          </div>
          <div className="flex-1 text-left">
            <p className="label-imperial-gold">Workout in progress</p>
            <p className="font-semibold text-text mt-0.5">{program[activeSession.dayIndex].title}</p>
          </div>
          <ChevronRight size={18} className="text-text-muted" />
        </motion.button>
      )}

      {/* Today's workout — the monumental hero card */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.05 }}
        className="relative"
      >
        {/* Outer gold frame */}
        <div
          className="absolute inset-0 rounded-xl pointer-events-none"
          style={{
            background: `linear-gradient(180deg, ${today.color}40 0%, transparent 50%)`,
            padding: '1px',
            maskImage: 'linear-gradient(to bottom, black, transparent 60%)',
            WebkitMaskImage: 'linear-gradient(to bottom, black, transparent 60%)',
          }}
        />
        <div className="card overflow-hidden relative">
          {/* Top glow */}
          <div
            className="absolute inset-x-0 top-0 h-px"
            style={{ background: `linear-gradient(90deg, transparent, ${today.color}, transparent)` }}
          />
          {/* Ambient background */}
          <div
            className="absolute inset-0 opacity-[0.08] pointer-events-none"
            style={{ background: `radial-gradient(circle at 50% -10%, ${today.color}, transparent 65%)` }}
          />

          <div className="relative p-7 md:p-9 space-y-6 text-center">
            {/* Roman numeral day marker */}
            <div className="space-y-3">
              <div
                className="h-display text-5xl md:text-6xl"
                style={{ color: today.color, letterSpacing: '0.08em' }}
              >
                {toRoman(today.index + 1)}
              </div>
              <div className="flex items-center justify-center gap-3">
                <div className="h-px w-8" style={{ background: `linear-gradient(90deg, transparent, ${today.color}80)` }} />
                <ImperialLabel>
                  <span style={{ color: today.color }}>{today.subtitle}</span>
                </ImperialLabel>
                <div className="h-px w-8" style={{ background: `linear-gradient(90deg, ${today.color}80, transparent)` }} />
              </div>
            </div>

            <div>
              <h2 className="h-display text-4xl md:text-5xl font-semibold text-text tracking-tight">
                {today.title.replace(' — ', ' · ')}
              </h2>
              <p className="text-sm text-text-muted mt-2 italic font-serif">{today.muscles}</p>
            </div>

            <p className="text-[15px] text-text-muted leading-relaxed max-w-md mx-auto font-serif italic">
              {today.goal}
            </p>

            <div className="flex items-center justify-center gap-5 text-xs text-text-faint">
              <div className="flex items-center gap-1.5">
                <Clock size={12} />
                <span className="tracking-wide uppercase font-medium">{today.duration}</span>
              </div>
              <span className="text-text-faint/40">·</span>
              <div className="flex items-center gap-1.5">
                <Target size={12} />
                <span className="tabular tracking-wide uppercase font-medium">{today.exercises.length} exercises</span>
              </div>
            </div>

            <div className="pt-2">
              {completedToday ? (
                <button
                  onClick={() => navigate({ name: 'workout', dayIndex: todayIdx })}
                  className="btn-secondary w-full py-3.5 text-sm font-semibold tracking-wider uppercase"
                >
                  View workout
                </button>
              ) : (
                <button
                  onClick={() => navigate({ name: 'workout', dayIndex: todayIdx })}
                  className="btn-primary w-full py-3.5 text-sm font-bold tracking-[0.2em] uppercase relative overflow-hidden"
                >
                  <span className="absolute inset-0 gold-shimmer pointer-events-none" />
                  <Play size={14} className="fill-bg relative" />
                  <span className="relative">{activeSession ? 'Continue' : 'Commence'}</span>
                </button>
              )}
            </div>

            {completedToday && (
              <div className="flex items-center justify-center gap-2 pt-1">
                <div className="h-px w-6 bg-success/40" />
                <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-success">Completed</span>
                <div className="h-px w-6 bg-success/40" />
              </div>
            )}
          </div>
        </div>
      </motion.div>

      {/* Quote — the stone inscription */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <QuoteCard dayIndex={todayIdx} dayColor={today.color} />
      </motion.div>

      {/* Stats — three pillars */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.12 }}
        className="grid grid-cols-3 gap-3"
      >
        <StatCard icon={Flame} label="Streak" value={stats.streak.toString()} suffix={stats.streak === 1 ? 'day' : 'days'} />
        <StatCard icon={Calendar} label="The Week" value={stats.weekly.toString()} suffix="/ 7" />
        <StatCard icon={Trophy} label="Conquests" value={stats.total.toString()} suffix="total" />
      </motion.div>

      {/* Weekly calendar — Roman numerals */}
      <motion.section
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }}
        className="space-y-4"
      >
        <div className="flex items-center justify-center">
          <ImperialLabel>The Week</ImperialLabel>
        </div>
        <div className="grid grid-cols-7 gap-1.5">
          {program.map((day) => {
            const isToday = day.index === todayIdx;
            const sessionForDay = recentSessions.find(s => s.dayIndex === day.index);
            const completed = !!sessionForDay;
            return (
              <button
                key={day.id}
                onClick={() => navigate({ name: 'workout', dayIndex: day.index })}
                className={cn(
                  'relative aspect-[3/4] rounded-lg border transition-all flex flex-col items-center justify-between py-2.5 px-1 group hover:scale-[1.02] active:scale-[0.98]',
                  isToday
                    ? 'border-accent/50 shadow-glow'
                    : 'border-border/60 hover:border-border-hover'
                )}
                style={{
                  background: isToday ? `linear-gradient(180deg, ${day.color}15, transparent 70%)` : undefined,
                }}
              >
                <span
                  className="h-display text-base font-semibold leading-none tabular"
                  style={{
                    color: isToday ? day.color : 'var(--tw-text-faint, #6b5d50)',
                    letterSpacing: '0.05em',
                  }}
                >
                  {toRoman(day.index + 1)}
                </span>
                <div
                  className={cn(
                    'w-1.5 h-1.5 rounded-full transition-all',
                    completed && 'ring-2 ring-offset-2 ring-offset-bg ring-success/40'
                  )}
                  style={{ background: isToday ? day.color : `${day.color}60` }}
                />
                <span
                  className={cn(
                    'text-[9px] font-bold leading-none tracking-[0.15em] uppercase',
                    isToday ? 'text-text' : 'text-text-faint group-hover:text-text-muted'
                  )}
                >
                  {day.dayShort}
                </span>
              </button>
            );
          })}
        </div>
      </motion.section>

      {/* Recent sessions */}
      {recentSessions.length > 0 && (
        <motion.section
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="space-y-3"
        >
          <div className="flex items-center justify-between px-1">
            <ImperialLabel>Recent Sessions</ImperialLabel>
            <button
              onClick={() => navigate({ name: 'progress' })}
              className="text-[10px] font-bold uppercase tracking-[0.18em] text-accent hover:text-accent-hover flex items-center gap-1"
            >
              View all
              <ChevronRight size={12} />
            </button>
          </div>
          <div className="space-y-2">
            {recentSessions.map(session => {
              const day = program[session.dayIndex];
              const completedExercises = Object.values(session.exercises).filter(e =>
                e.sets.some(s => s.completed)
              ).length;
              return (
                <button
                  key={session.id}
                  onClick={() => navigate({ name: 'workout', dayIndex: session.dayIndex })}
                  className="card card-hover w-full p-4 flex items-center gap-4 text-left"
                >
                  <div
                    className="h-11 w-11 rounded-md flex items-center justify-center shrink-0 border"
                    style={{
                      background: `${day.color}15`,
                      color: day.color,
                      borderColor: `${day.color}30`,
                    }}
                  >
                    <Dumbbell size={18} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="h-display text-lg font-semibold text-text truncate leading-tight">{day.title}</p>
                    <p className="text-[11px] text-text-muted mt-0.5 tracking-wide">
                      {relativeDay(session.id)} · {completedExercises} exercises
                      {session.durationSec && ` · ${formatDuration(session.durationSec)}`}
                    </p>
                  </div>
                  <ChevronRight size={16} className="text-text-faint shrink-0" />
                </button>
              );
            })}
          </div>
        </motion.section>
      )}
    </div>
  );
}

function QuoteCard({ dayIndex, dayColor }: { dayIndex: number; dayColor: string }) {
  const quote = getQuoteForDay(dayIndex, todayISO());
  return (
    <div
      className="relative card p-7 md:p-9 overflow-hidden"
      style={{
        background: `linear-gradient(165deg, rgba(212, 165, 116, 0.04) 0%, transparent 40%), rgb(26 21 16)`,
      }}
    >
      {/* Top gold rule with diamond */}
      <div className="rule-gold mb-6" />

      {/* Decorative opening quote mark, huge and soft */}
      <div
        className="absolute top-1 left-3 font-serif select-none pointer-events-none leading-none"
        style={{
          color: dayColor,
          opacity: 0.1,
          fontSize: '140px',
          fontStyle: 'italic',
        }}
      >
        &ldquo;
      </div>

      <div className="relative text-center">
        <p
          className="font-serif italic text-[19px] md:text-xl leading-relaxed text-text"
          style={{ fontWeight: 400 }}
        >
          &ldquo;{quote.text}&rdquo;
        </p>

        <div className="mt-5 flex items-center justify-center gap-3">
          <div className="h-px w-10" style={{ background: `linear-gradient(90deg, transparent, ${dayColor}99)` }} />
          <p
            className="text-[10px] font-bold tracking-[0.24em] uppercase"
            style={{ color: dayColor }}
          >
            {quote.by}
          </p>
          <div className="h-px w-10" style={{ background: `linear-gradient(90deg, ${dayColor}99, transparent)` }} />
        </div>
      </div>
    </div>
  );
}

function StatCard({ icon: Icon, label, value, suffix }: { icon: React.ElementType; label: string; value: string; suffix: string }) {
  return (
    <div className="card p-4 relative overflow-hidden text-center">
      <Icon size={14} className="text-accent/70 mx-auto mb-2" />
      <div className="flex items-baseline justify-center gap-1 tabular">
        <span className="h-display text-3xl font-semibold text-text">{value}</span>
        <span className="text-[10px] text-text-faint font-medium tracking-wider uppercase">{suffix}</span>
      </div>
      <p className="text-[9px] font-bold text-text-faint uppercase tracking-[0.2em] mt-1">{label}</p>
    </div>
  );
}
