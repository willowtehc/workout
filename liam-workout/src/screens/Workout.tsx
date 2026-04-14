import { useEffect, useState, useCallback, useMemo } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, Flag, Clock, CheckCircle2 } from 'lucide-react';
import { program, type Day } from '../data/program';
import { getCurrentSession, setCurrentSession, saveSession, getSession, loadSettings } from '../lib/storage';
import type { WorkoutSession, ExerciseLog, SetLog } from '../lib/storage';
import type { Route } from '../App';
import ExerciseCard from '../components/ExerciseCard';
import RestTimer from '../components/RestTimer';
import FinishCelebration from '../components/FinishCelebration';
import { formatDuration, todayISO } from '../lib/utils';

interface Props {
  dayIndex: number;
  navigate: (route: Route) => void;
}

const emptySets = (n: number): SetLog[] => Array.from({ length: n }, () => ({ weight: null, reps: null, completed: false }));

const createSession = (day: Day): WorkoutSession => {
  const exercises: Record<string, ExerciseLog> = {};
  for (const ex of day.exercises) {
    exercises[ex.id] = { exerciseId: ex.id, sets: emptySets(ex.sets) };
  }
  return {
    id: todayISO(),
    dayId: day.id,
    dayIndex: day.index,
    startedAt: new Date().toISOString(),
    exercises,
  };
};

export default function Workout({ dayIndex, navigate }: Props) {
  const day = program[dayIndex];
  const [session, setSession] = useState<WorkoutSession | null>(null);
  const [timerSec, setTimerSec] = useState<number>(0);
  const [timerShow, setTimerShow] = useState(false);
  const [timerKey, setTimerKey] = useState(0);
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [elapsedMs, setElapsedMs] = useState(0);
  const [showFinish, setShowFinish] = useState(false);
  const [showQuit, setShowQuit] = useState(false);
  const [feelRating, setFeelRating] = useState<1 | 2 | 3 | 4 | 5 | null>(null);

  // Initialize session
  useEffect(() => {
    const current = getCurrentSession();
    const todaySession = getSession(todayISO());
    let s: WorkoutSession;
    if (current && current.dayIndex === dayIndex && !current.completedAt) {
      s = current;
    } else if (todaySession && todaySession.dayIndex === dayIndex) {
      s = todaySession;
    } else {
      s = createSession(day);
    }
    setSession(s);
    // Auto-expand first incomplete exercise
    const firstIncomplete = day.exercises.find(ex => {
      const log = s.exercises[ex.id];
      return !log || log.sets.some(set => !set.completed);
    });
    if (firstIncomplete) setExpandedId(firstIncomplete.id);
  }, [dayIndex, day]);

  // Persist session changes
  useEffect(() => {
    if (!session) return;
    if (session.completedAt) {
      saveSession(session);
      setCurrentSession(null);
    } else {
      setCurrentSession(session);
      saveSession(session);
    }
  }, [session]);

  // Elapsed time ticker
  useEffect(() => {
    if (!session || session.completedAt) return;
    const update = () => setElapsedMs(Date.now() - new Date(session.startedAt).getTime());
    update();
    const interval = setInterval(update, 1000);
    return () => clearInterval(interval);
  }, [session]);

  const handleExerciseUpdate = useCallback((exerciseId: string, log: ExerciseLog) => {
    setSession(s => s ? { ...s, exercises: { ...s.exercises, [exerciseId]: log } } : s);
  }, []);

  const handleSetCompleted = useCallback((restSec: number) => {
    const settings = loadSettings();
    if (restSec > 0 && settings.autoStartRest) {
      setTimerSec(restSec);
      setTimerShow(true);
      setTimerKey(k => k + 1);
    }
  }, []);

  const finish = () => {
    if (!session) return;
    const completedExercises = Object.values(session.exercises).filter(e => e.sets.some(s => s.completed));
    if (completedExercises.length === 0) {
      // Don't save empty sessions
      setCurrentSession(null);
      navigate({ name: 'today' });
      return;
    }
    const completed: WorkoutSession = {
      ...session,
      completedAt: new Date().toISOString(),
      durationSec: Math.floor(elapsedMs / 1000),
      feelRating: feelRating ?? undefined,
    };
    saveSession(completed);
    setCurrentSession(null);
    setSession(completed);
    setShowFinish(false);
    setTimeout(() => navigate({ name: 'today' }), 300);
  };

  const totalVolume = useMemo(() => {
    if (!session) return 0;
    let v = 0;
    for (const ex of Object.values(session.exercises)) {
      for (const set of ex.sets) {
        if (set.completed && set.weight !== null && set.reps !== null) {
          v += set.weight * set.reps;
        }
      }
    }
    return v;
  }, [session]);

  const quit = () => {
    // Keep current session active if any sets were logged — so resume banner shows
    if (!session || stats.completedSets === 0) {
      setCurrentSession(null);
    }
    setShowQuit(false);
    navigate({ name: 'today' });
  };

  const stats = useMemo(() => {
    if (!session) return { totalSets: 0, completedSets: 0, completedExercises: 0 };
    let totalSets = 0;
    let completedSets = 0;
    let completedExercises = 0;
    for (const ex of day.exercises) {
      const log = session.exercises[ex.id];
      if (!log) {
        totalSets += ex.sets;
        continue;
      }
      totalSets += log.sets.length;
      const done = log.sets.filter(s => s.completed).length;
      completedSets += done;
      if (done === log.sets.length && done > 0) completedExercises++;
    }
    return { totalSets, completedSets, completedExercises };
  }, [session, day]);

  const progress = stats.totalSets > 0 ? stats.completedSets / stats.totalSets : 0;

  if (!session) {
    return <div className="py-20 text-center text-text-muted">Loading...</div>;
  }

  const elapsedSec = Math.floor(elapsedMs / 1000);
  const isComplete = !!session.completedAt;

  return (
    <div className="pb-4 md:pb-8">
      {/* Sticky header */}
      <div className="sticky top-0 z-30 -mx-4 md:-mx-6 px-4 md:px-6 bg-bg/80 backdrop-blur-xl border-b border-border/40 safe-top">
        <div className="py-3 flex items-center gap-3">
          <button
            onClick={() => isComplete ? navigate({ name: 'today' }) : setShowQuit(true)}
            className="btn-ghost h-10 w-10 rounded-full shrink-0"
            aria-label="Back"
          >
            <ArrowLeft size={18} />
          </button>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2">
              <span
                className="chip"
                style={{ background: `${day.color}18`, color: day.color, border: `1px solid ${day.color}30` }}
              >
                {day.dayShort}
              </span>
              <h1 className="h-display text-lg font-semibold truncate">{day.title}</h1>
            </div>
            <div className="flex items-center gap-2 mt-0.5 text-[10px] text-text-muted tabular tracking-wide">
              <span className="flex items-center gap-1">
                <Clock size={9} />
                {formatDuration(elapsedSec)}
              </span>
              <span className="text-text-faint/50">·</span>
              <span>{stats.completedSets}/{stats.totalSets} sets</span>
              <span className="text-text-faint/50">·</span>
              <span>{stats.completedExercises}/{day.exercises.length} done</span>
            </div>
          </div>
          {!isComplete && (
            <button
              onClick={() => setShowFinish(true)}
              className="btn-primary px-3.5 py-2 text-xs rounded-lg shrink-0 font-bold tracking-[0.14em] uppercase disabled:opacity-40"
              disabled={stats.completedSets === 0}
            >
              <Flag size={12} />
              Finish
            </button>
          )}
        </div>
        {/* Progress bar */}
        <div className="h-px bg-bg-elevated overflow-hidden">
          <motion.div
            className="h-full"
            style={{ background: day.color, width: `${progress * 100}%` }}
            animate={{ width: `${progress * 100}%` }}
            transition={{ duration: 0.3 }}
          />
        </div>
      </div>

      <div className="py-6 space-y-5">
        {/* Goal + warmup */}
        <section className="space-y-3">
          <div className="card p-5 space-y-4">
            <div>
              <p className="label-imperial-gold mb-1.5">Goal</p>
              <p className="text-[15px] text-text-muted leading-relaxed italic font-serif">{day.goal}</p>
            </div>
            <div className="rule-gold" style={{ opacity: 0.4 }} />
            <div>
              <p className="label-imperial mb-1.5">Warm-up · 5 min</p>
              <p className="text-sm text-text-muted leading-relaxed">{day.warmup}</p>
            </div>
          </div>
        </section>

        {/* Exercises */}
        <section className="space-y-2">
          <div className="flex items-center justify-center py-1">
            <p className="label-imperial">The Work</p>
          </div>
          {day.exercises.map((ex) => {
            const log = session.exercises[ex.id] || { exerciseId: ex.id, sets: emptySets(ex.sets) };
            return (
              <ExerciseCard
                key={ex.id}
                exercise={ex}
                log={log}
                onUpdate={(l) => handleExerciseUpdate(ex.id, l)}
                onSetCompleted={handleSetCompleted}
                accentColor={day.color}
                expanded={expandedId === ex.id}
                onToggleExpand={() => setExpandedId(expandedId === ex.id ? null : ex.id)}
              />
            );
          })}
        </section>

        {/* Finisher */}
        {day.finisher && (
          <section className="card p-5">
            <p className="label-imperial-gold mb-2">Finisher</p>
            <p className="text-[15px] text-text leading-relaxed italic font-serif">{day.finisher}</p>
          </section>
        )}

        {/* Notes */}
        {day.notes.length > 0 && (
          <section className="card p-5 space-y-3 bg-bg-card/50">
            <p className="label-imperial">Notes</p>
            <ul className="space-y-2.5 text-[13px] text-text-muted leading-relaxed">
              {day.notes.map((note, i) => (
                <li key={i} className="flex gap-2.5">
                  <span className="text-accent/60 shrink-0 mt-1.5 text-[6px]">◆</span>
                  <span>{note}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        {!isComplete && (
          <button
            onClick={() => setShowFinish(true)}
            disabled={stats.completedSets === 0}
            className="btn-primary w-full py-4 text-sm font-bold tracking-[0.2em] uppercase mt-4 disabled:opacity-40 disabled:cursor-not-allowed disabled:shadow-none"
          >
            <Flag size={14} />
            Finish Workout
          </button>
        )}

        {isComplete && (
          <div className="card p-6 text-center space-y-3 border-success/30 bg-success/5">
            <CheckCircle2 size={30} className="text-success mx-auto" />
            <p className="h-display text-2xl font-semibold text-text">Workout complete</p>
            <p className="text-xs text-text-muted tabular tracking-wide uppercase">
              {stats.completedSets} sets · {formatDuration(session.durationSec ?? elapsedSec)}
            </p>
          </div>
        )}
      </div>

      {/* Rest timer */}
      <AnimatePresence>
        {timerShow && (
          <RestTimer
            key={timerKey}
            seconds={timerSec}
            onDismiss={() => setTimerShow(false)}
          />
        )}
      </AnimatePresence>

      {/* Finish celebration */}
      <FinishCelebration
        open={showFinish}
        completedSets={stats.completedSets}
        totalSets={stats.totalSets}
        completedExercises={stats.completedExercises}
        totalExercises={day.exercises.length}
        volume={totalVolume}
        durationSec={elapsedSec}
        dayColor={day.color}
        dayTitle={day.title}
        rating={feelRating}
        onRatingChange={setFeelRating}
        onClose={() => setShowFinish(false)}
        onSave={finish}
      />

      {/* Quit confirmation */}
      <ConfirmDialog
        open={showQuit}
        title="Exit workout?"
        body={
          <div className="space-y-2 text-sm text-text-muted">
            <p>Your progress will be saved and you can resume later. {stats.completedSets > 0 && 'To finalize, tap Finish instead.'}</p>
          </div>
        }
        confirmLabel={stats.completedSets > 0 ? 'Save & exit' : 'Exit without saving'}
        confirmColor="#ff453a"
        onConfirm={quit}
        onCancel={() => setShowQuit(false)}
      />
    </div>
  );
}

function ConfirmDialog({
  open,
  title,
  body,
  confirmLabel,
  confirmColor,
  onConfirm,
  onCancel,
}: {
  open: boolean;
  title: string;
  body: React.ReactNode;
  confirmLabel: string;
  confirmColor: string;
  onConfirm: () => void;
  onCancel: () => void;
}) {
  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onCancel}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 380, damping: 32 }}
            className="fixed inset-x-4 bottom-6 md:inset-auto md:top-1/2 md:left-1/2 md:-translate-x-1/2 md:-translate-y-1/2 md:w-[420px] z-50"
          >
            <div className="bg-bg-elevated border border-border rounded-2xl p-5 shadow-2xl space-y-4">
              <div className="space-y-2">
                <h3 className="text-lg font-bold tracking-tight">{title}</h3>
                {body}
              </div>
              <div className="flex gap-2">
                <button onClick={onCancel} className="btn-secondary flex-1 py-2.5 text-sm">
                  Cancel
                </button>
                <button
                  onClick={onConfirm}
                  className="btn flex-1 py-2.5 text-sm font-semibold text-white"
                  style={{ background: confirmColor, boxShadow: `0 4px 16px -4px ${confirmColor}80` }}
                >
                  {confirmLabel}
                </button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
