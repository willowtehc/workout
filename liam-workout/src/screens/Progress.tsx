import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { LineChart, Line, XAxis, YAxis, ResponsiveContainer, Tooltip, CartesianGrid } from 'recharts';
import { Flame, Trophy, Calendar, TrendingUp, Dumbbell, Search, ChevronRight } from 'lucide-react';
import { getCompletedSessions, getStreak, getTotalWorkouts, getWeeklyCount, loadBodyweight, addBodyweight } from '../lib/storage';
import { program } from '../data/program';
import { cn, relativeDay, formatDuration, formatDateShort } from '../lib/utils';
import type { Route } from '../App';
import { DiamondOrnament } from '../components/Ornaments';

interface Props {
  navigate: (route: Route) => void;
}

export default function Progress({ navigate }: Props) {
  const [sessions] = useState(getCompletedSessions());
  const [bodyweight, setBodyweight] = useState(loadBodyweight());
  const [bodyweightInput, setBodyweightInput] = useState('');
  const [view, setView] = useState<'overview' | 'exercises' | 'history'>('overview');

  const stats = useMemo(() => ({
    streak: getStreak(),
    total: getTotalWorkouts(),
    weekly: getWeeklyCount(),
  }), [sessions]);

  const lift = useMemo(() => {
    // Aggregate total volume (weight × reps) per session
    return sessions.slice().reverse().slice(-20).map(s => {
      let volume = 0;
      let sets = 0;
      for (const ex of Object.values(s.exercises)) {
        for (const set of ex.sets) {
          if (set.completed && set.weight !== null && set.reps !== null) {
            volume += set.weight * set.reps;
            sets++;
          }
        }
      }
      return {
        date: s.id,
        dateLabel: formatDateShort(s.id),
        volume,
        sets,
        dayColor: program[s.dayIndex].color,
        day: program[s.dayIndex].dayShort,
      };
    });
  }, [sessions]);

  const weeklyData = useMemo(() => {
    // Last 8 weeks, count of workouts per week
    const now = new Date();
    const weeks: { week: string; count: number; startDate: string }[] = [];
    for (let i = 7; i >= 0; i--) {
      const start = new Date(now);
      start.setDate(now.getDate() - (now.getDay() === 0 ? 6 : now.getDay() - 1) - i * 7);
      start.setHours(0, 0, 0, 0);
      const end = new Date(start);
      end.setDate(start.getDate() + 7);
      const count = sessions.filter(s => {
        const d = new Date(s.startedAt);
        return d >= start && d < end;
      }).length;
      weeks.push({
        week: `${start.getMonth() + 1}/${start.getDate()}`,
        count,
        startDate: start.toISOString().slice(0, 10),
      });
    }
    return weeks;
  }, [sessions]);

  const maxWeeklyCount = Math.max(...weeklyData.map(w => w.count), 7);

  const submitBodyweight = () => {
    const n = parseFloat(bodyweightInput);
    if (isNaN(n) || n <= 0) return;
    addBodyweight(n);
    setBodyweight(loadBodyweight());
    setBodyweightInput('');
  };

  return (
    <div className="py-6 md:py-10 space-y-6">
      <header className="text-center space-y-2 pt-2">
        <p className="label-imperial-gold">Your Journey</p>
        <h1 className="h-display text-5xl md:text-6xl font-semibold text-text">Progress</h1>
        <DiamondOrnament className="pt-2" />
      </header>

      {/* View switcher */}
      <div className="bg-bg-elevated/60 border border-border/50 rounded-lg p-1 flex gap-1">
        {(['overview', 'exercises', 'history'] as const).map(v => (
          <button
            key={v}
            onClick={() => setView(v)}
            className={cn(
              'flex-1 py-2 text-[10px] font-bold tracking-[0.2em] uppercase rounded transition-all',
              view === v ? 'bg-bg-card text-accent shadow-sm border border-accent/20' : 'text-text-muted hover:text-text'
            )}
          >
            {v}
          </button>
        ))}
      </div>

      {view === 'overview' && (
        <motion.div
          key="overview"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          {/* Big stats */}
          <div className="grid grid-cols-2 gap-3">
            <BigStat icon={Flame} label="Current streak" value={stats.streak} suffix={stats.streak === 1 ? 'day' : 'days'} accent="#ff6b35" />
            <BigStat icon={Trophy} label="Total workouts" value={stats.total} suffix="sessions" accent="#a855f7" />
            <BigStat icon={Calendar} label="This week" value={stats.weekly} suffix="/ 7" accent="#4d7cff" />
            <BigStat icon={TrendingUp} label="Total volume" value={lift.reduce((acc, l) => acc + l.volume, 0).toLocaleString()} suffix="lbs" accent="#30d158" />
          </div>

          {/* Weekly consistency */}
          {sessions.length > 0 && (
            <section className="card p-5 space-y-4">
              <div>
                <h3 className="font-semibold text-sm">Weekly consistency</h3>
                <p className="text-xs text-text-muted mt-0.5">Workouts per week · last 8 weeks</p>
              </div>
              <div className="flex items-end gap-2 h-24">
                {weeklyData.map((w, i) => {
                  const pct = (w.count / maxWeeklyCount) * 100;
                  const isThisWeek = i === weeklyData.length - 1;
                  return (
                    <div key={i} className="flex-1 flex flex-col items-center gap-1.5">
                      <div className="relative w-full h-20 flex items-end">
                        <motion.div
                          initial={{ height: 0 }}
                          animate={{ height: `${Math.max(pct, 4)}%` }}
                          transition={{ duration: 0.6, delay: i * 0.05, ease: [0.16, 1, 0.3, 1] }}
                          className={cn(
                            'w-full rounded-t-md transition-colors',
                            w.count >= 5 ? 'bg-accent' :
                            w.count >= 3 ? 'bg-accent/60' :
                            w.count > 0 ? 'bg-accent/30' : 'bg-bg-elevated border border-border/40',
                            isThisWeek && 'shadow-glow'
                          )}
                        />
                        {w.count > 0 && (
                          <span className="absolute -top-5 left-0 right-0 text-center text-[10px] font-bold tabular">
                            {w.count}
                          </span>
                        )}
                      </div>
                      <span className={cn(
                        'text-[10px] font-medium tabular',
                        isThisWeek ? 'text-accent font-bold' : 'text-text-faint'
                      )}>
                        {w.week}
                      </span>
                    </div>
                  );
                })}
              </div>
            </section>
          )}

          {/* Volume chart */}
          {lift.length >= 2 && (
            <section className="card p-5 space-y-4">
              <div>
                <h3 className="font-semibold text-sm">Training volume</h3>
                <p className="text-xs text-text-muted mt-0.5">Total weight × reps per session</p>
              </div>
              <div className="h-48">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={lift} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#26262b" vertical={false} />
                    <XAxis
                      dataKey="dateLabel"
                      tick={{ fontSize: 10, fill: '#56565e' }}
                      tickLine={false}
                      axisLine={{ stroke: '#26262b' }}
                      interval="preserveStartEnd"
                    />
                    <YAxis
                      tick={{ fontSize: 10, fill: '#56565e' }}
                      tickLine={false}
                      axisLine={false}
                      width={50}
                    />
                    <Tooltip
                      contentStyle={{
                        background: '#141416',
                        border: '1px solid #26262b',
                        borderRadius: 8,
                        fontSize: 12,
                      }}
                      labelStyle={{ color: '#f5f5f7' }}
                    />
                    <Line
                      type="monotone"
                      dataKey="volume"
                      stroke="#ff6b35"
                      strokeWidth={2}
                      dot={{ fill: '#ff6b35', r: 3 }}
                      activeDot={{ r: 5 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </section>
          )}

          {/* Bodyweight */}
          <section className="card p-5 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-semibold text-sm">Bodyweight</h3>
                <p className="text-xs text-text-muted mt-0.5">
                  {bodyweight.length > 0 ? `Last: ${bodyweight[bodyweight.length - 1].weight} lbs` : 'Log your weight to track trends'}
                </p>
              </div>
            </div>

            <div className="flex gap-2">
              <input
                type="number"
                inputMode="decimal"
                step="0.1"
                placeholder="Today's weight"
                value={bodyweightInput}
                onChange={(e) => setBodyweightInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && submitBodyweight()}
                className="input-base flex-1 text-sm"
              />
              <button
                onClick={submitBodyweight}
                disabled={!bodyweightInput}
                className="btn-primary px-4 text-sm disabled:opacity-40"
              >
                Log
              </button>
            </div>

            {bodyweight.length >= 2 && (
              <div className="h-32">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={bodyweight.slice(-30)} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#26262b" vertical={false} />
                    <XAxis
                      dataKey="date"
                      tick={{ fontSize: 10, fill: '#56565e' }}
                      tickFormatter={(v) => formatDateShort(v)}
                      tickLine={false}
                      axisLine={{ stroke: '#26262b' }}
                    />
                    <YAxis
                      domain={['auto', 'auto']}
                      tick={{ fontSize: 10, fill: '#56565e' }}
                      tickLine={false}
                      axisLine={false}
                      width={50}
                    />
                    <Tooltip
                      contentStyle={{ background: '#141416', border: '1px solid #26262b', borderRadius: 8, fontSize: 12 }}
                    />
                    <Line type="monotone" dataKey="weight" stroke="#4d7cff" strokeWidth={2} dot={{ fill: '#4d7cff', r: 2 }} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            )}
          </section>

          {sessions.length === 0 && (
            <EmptyState
              title="No workouts yet"
              subtitle="Complete your first session to start tracking progress"
              action={() => navigate({ name: 'today' })}
              actionLabel="Go to today"
            />
          )}
        </motion.div>
      )}

      {view === 'exercises' && (
        <motion.div key="exercises" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
          <ExerciseProgress sessions={sessions} />
        </motion.div>
      )}

      {view === 'history' && (
        <motion.div key="history" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="space-y-2">
          {sessions.length === 0 ? (
            <EmptyState
              title="No sessions yet"
              subtitle="Your workout history will show here"
              action={() => navigate({ name: 'today' })}
              actionLabel="Start today"
            />
          ) : (
            sessions.map(s => {
              const day = program[s.dayIndex];
              const completedSets = Object.values(s.exercises).reduce(
                (acc, ex) => acc + ex.sets.filter(set => set.completed).length, 0
              );
              const volume = Object.values(s.exercises).reduce((acc, ex) =>
                acc + ex.sets.reduce((a, set) =>
                  a + (set.completed && set.weight && set.reps ? set.weight * set.reps : 0), 0
                ), 0
              );
              return (
                <button
                  key={s.id}
                  onClick={() => navigate({ name: 'workout', dayIndex: s.dayIndex })}
                  className="card card-hover w-full p-4 flex items-center gap-4 text-left"
                >
                  <div
                    className="h-10 w-10 rounded-xl flex items-center justify-center shrink-0"
                    style={{ background: `${day.color}15`, color: day.color }}
                  >
                    <Dumbbell size={18} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <p className="font-semibold text-sm truncate">{day.title}</p>
                    </div>
                    <p className="text-xs text-text-muted mt-0.5 tabular">
                      {relativeDay(s.id)} · {completedSets} sets
                      {s.durationSec && ` · ${formatDuration(s.durationSec)}`}
                      {volume > 0 && ` · ${volume.toLocaleString()} lbs vol`}
                    </p>
                  </div>
                  <ChevronRight size={16} className="text-text-faint shrink-0" />
                </button>
              );
            })
          )}
        </motion.div>
      )}
    </div>
  );
}

function BigStat({ icon: Icon, label, value, suffix, accent }: { icon: React.ElementType; label: string; value: string | number; suffix: string; accent: string }) {
  return (
    <div className="card p-5 relative overflow-hidden">
      <div
        className="absolute -top-8 -right-8 w-24 h-24 rounded-full opacity-10 blur-2xl"
        style={{ background: accent }}
      />
      <Icon size={16} style={{ color: accent }} />
      <div className="mt-3 flex items-baseline gap-1.5 tabular">
        <span className="h-display text-4xl font-semibold text-text">{value}</span>
        <span className="text-[10px] text-text-faint uppercase tracking-[0.15em] font-medium">{suffix}</span>
      </div>
      <p className="label-imperial mt-1.5" style={{ fontSize: '9px' }}>{label}</p>
    </div>
  );
}

function EmptyState({ title, subtitle, action, actionLabel }: { title: string; subtitle: string; action: () => void; actionLabel: string }) {
  return (
    <div className="card p-10 text-center space-y-4">
      <Dumbbell size={32} className="text-text-faint mx-auto opacity-50" />
      <div className="space-y-1">
        <p className="font-semibold text-text">{title}</p>
        <p className="text-sm text-text-muted">{subtitle}</p>
      </div>
      <button onClick={action} className="btn-primary px-4 py-2 text-sm">
        {actionLabel}
      </button>
    </div>
  );
}

function ExerciseProgress({ sessions }: { sessions: ReturnType<typeof getCompletedSessions> }) {
  const [search, setSearch] = useState('');

  // Build a per-exercise history
  const exercises = useMemo(() => {
    const map = new Map<string, { id: string; name: string; color: string; entries: { date: string; weight: number; reps: number }[] }>();
    for (const s of sessions) {
      const day = program[s.dayIndex];
      for (const ex of day.exercises) {
        const log = s.exercises[ex.id];
        if (!log) continue;
        for (const set of log.sets) {
          if (set.completed && set.weight !== null && set.reps !== null) {
            if (!map.has(ex.id)) {
              map.set(ex.id, { id: ex.id, name: ex.name, color: day.color, entries: [] });
            }
            map.get(ex.id)!.entries.push({ date: s.id, weight: set.weight, reps: set.reps });
          }
        }
      }
    }
    return Array.from(map.values()).sort((a, b) => b.entries.length - a.entries.length);
  }, [sessions]);

  const filtered = exercises.filter(e => e.name.toLowerCase().includes(search.toLowerCase()));

  if (exercises.length === 0) {
    return (
      <div className="card p-10 text-center space-y-3">
        <Dumbbell size={32} className="text-text-faint mx-auto opacity-50" />
        <div>
          <p className="font-semibold">No exercise data yet</p>
          <p className="text-sm text-text-muted mt-1">Complete sets with weight + reps to see progression</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="relative">
        <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-faint" />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search exercises..."
          className="input-base w-full pl-9 text-sm"
        />
      </div>
      <div className="space-y-3">
        {filtered.map(e => {
          const best = e.entries.reduce((p, c) => (c.weight > p.weight || (c.weight === p.weight && c.reps > p.reps) ? c : p));
          const latest = e.entries[e.entries.length - 1];
          const chartData = e.entries.slice(-12).map(entry => ({
            date: formatDateShort(entry.date),
            weight: entry.weight,
          }));
          return (
            <div key={e.id} className="card p-4 space-y-3">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h4 className="font-semibold text-sm">{e.name}</h4>
                  <p className="text-[11px] text-text-muted mt-0.5 tabular">
                    {e.entries.length} sets logged · PR {best.weight}×{best.reps}
                  </p>
                </div>
                <span className="chip bg-accent/10 text-accent border border-accent/20 tabular shrink-0">
                  {latest.weight}×{latest.reps}
                </span>
              </div>
              {chartData.length >= 2 && (
                <div className="h-20 -mx-2">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={chartData} margin={{ top: 5, right: 10, left: 10, bottom: 0 }}>
                      <Line type="monotone" dataKey="weight" stroke={e.color} strokeWidth={2} dot={{ fill: e.color, r: 2 }} />
                      <Tooltip contentStyle={{ background: '#141416', border: '1px solid #26262b', borderRadius: 8, fontSize: 11, padding: '4px 8px' }} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
