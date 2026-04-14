import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, Info, Clock, History, ChevronDown } from 'lucide-react';
import type { Exercise } from '../data/program';
import type { SetLog, ExerciseLog } from '../lib/storage';
import { getLastExerciseLog, getExercisePR } from '../lib/storage';
import { cn, haptic, parseRepCount } from '../lib/utils';
import { toRoman } from './Ornaments';

interface Props {
  exercise: Exercise;
  log: ExerciseLog;
  onUpdate: (log: ExerciseLog) => void;
  onSetCompleted: (restSec: number) => void;
  accentColor: string;
  expanded: boolean;
  onToggleExpand: () => void;
}

export default function ExerciseCard({
  exercise,
  log,
  onUpdate,
  onSetCompleted,
  accentColor,
  expanded,
  onToggleExpand,
}: Props) {
  const [showInfo, setShowInfo] = useState(false);
  const [lastLog, setLastLog] = useState<ExerciseLog | null>(null);
  const [pr, setPR] = useState<ReturnType<typeof getExercisePR>>(null);

  useEffect(() => {
    setLastLog(getLastExerciseLog(exercise.id));
    setPR(getExercisePR(exercise.id));
  }, [exercise.id]);

  const completedCount = log.sets.filter(s => s.completed).length;
  const isDone = completedCount === exercise.sets;

  const updateSet = (setIdx: number, updates: Partial<SetLog>) => {
    const newSets = [...log.sets];
    newSets[setIdx] = { ...newSets[setIdx], ...updates };
    onUpdate({ ...log, sets: newSets });
  };

  const toggleSet = (setIdx: number) => {
    const wasCompleted = log.sets[setIdx].completed;
    updateSet(setIdx, { completed: !wasCompleted });
    if (!wasCompleted) {
      haptic(15);
      onSetCompleted(exercise.restSec);
    }
  };

  return (
    <motion.div
      layout
      className={cn(
        'card overflow-hidden transition-colors',
        isDone && 'bg-bg-card/60 border-success/25'
      )}
    >
      {/* Header */}
      <button
        onClick={onToggleExpand}
        className="w-full p-4 flex items-start gap-3 text-left hover:bg-bg-hover/30 transition-colors"
      >
        <div className="flex-1 min-w-0 space-y-1.5">
          <div className="flex items-center gap-2 flex-wrap">
            <h3 className={cn(
              'h-display text-lg md:text-xl font-semibold leading-tight transition-all text-text',
              isDone && 'text-text-muted'
            )}>
              {exercise.name}
            </h3>
            {pr && (
              <span className="chip bg-accent/10 text-accent border border-accent/25 shrink-0">
                PR {pr.weight}×{pr.reps}
              </span>
            )}
          </div>
          <div className="flex items-center gap-2 text-[11px] text-text-muted tabular tracking-wide">
            <span className="font-semibold">
              <span className="text-text">{exercise.sets}</span>
              <span className="text-text-faint mx-1">×</span>
              <span className="text-text">{exercise.reps}</span>
            </span>
            <span className="text-text-faint/40">·</span>
            <span className="flex items-center gap-1">
              <Clock size={10} />
              {exercise.rest}
            </span>
            {!['Controlled', 'Easy', 'Hold', 'Slow', 'Explosive', 'Max effort'].includes(exercise.tempo) && (
              <>
                <span className="text-text-faint/40">·</span>
                <span className="font-mono text-[10px]">{exercise.tempo}</span>
              </>
            )}
          </div>
        </div>
        <div className="flex items-center gap-2.5 shrink-0">
          <div className="relative h-9 w-9">
            <svg viewBox="0 0 36 36" className="h-9 w-9 -rotate-90">
              <circle cx="18" cy="18" r="15" stroke="currentColor" strokeWidth="2" fill="none" className="text-bg-elevated" />
              <motion.circle
                cx="18"
                cy="18"
                r="15"
                stroke={isDone ? '#7a9473' : accentColor}
                strokeWidth="2"
                fill="none"
                strokeDasharray={`${(completedCount / exercise.sets) * 94.25} 94.25`}
                strokeLinecap="round"
                animate={{ strokeDasharray: `${(completedCount / exercise.sets) * 94.25} 94.25` }}
                transition={{ duration: 0.3 }}
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              {isDone ? (
                <Check size={14} className="text-success" strokeWidth={3} />
              ) : (
                <span className="text-[10px] font-bold tabular">{completedCount}/{exercise.sets}</span>
              )}
            </div>
          </div>
          <motion.div animate={{ rotate: expanded ? 180 : 0 }} transition={{ duration: 0.2 }}>
            <ChevronDown size={16} className="text-text-faint" />
          </motion.div>
        </div>
      </button>

      {/* Expanded content */}
      <AnimatePresence initial={false}>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
          >
            <div className="px-4 pb-4 space-y-3">
              <button
                onClick={() => setShowInfo(!showInfo)}
                className="w-full flex items-start gap-2 text-left"
              >
                <Info size={12} className="text-text-muted mt-0.5 shrink-0" />
                <p className={cn(
                  'text-xs text-text-muted leading-relaxed italic font-serif',
                  !showInfo && 'line-clamp-2'
                )}>
                  {exercise.cue}
                </p>
              </button>

              {lastLog && (
                <div className="flex items-center gap-2 text-[10px] text-text-faint bg-bg-elevated/50 rounded-md px-2.5 py-1.5 border border-border/40">
                  <History size={10} />
                  <span className="font-bold uppercase tracking-[0.18em]">Last</span>
                  <span className="tabular font-mono text-text-muted">
                    {lastLog.sets
                      .filter(s => s.completed && s.weight !== null)
                      .map(s => `${s.weight ?? '—'}×${s.reps ?? '—'}`)
                      .join(', ') || 'bodyweight'}
                  </span>
                </div>
              )}

              <div className="space-y-1.5 pt-1">
                <div className="grid grid-cols-[32px_1fr_1fr_44px] gap-2 items-center text-[9px] font-bold uppercase tracking-[0.2em] text-text-faint px-1 pb-1">
                  <span className="text-center">Set</span>
                  <span className="text-center">Weight</span>
                  <span className="text-center">Reps</span>
                  <span className="text-center">Done</span>
                </div>
                {log.sets.map((set, idx) => (
                  <SetRow
                    key={idx}
                    setIdx={idx}
                    set={set}
                    targetReps={exercise.reps}
                    lastSet={lastLog?.sets[idx]}
                    onUpdate={(updates) => updateSet(idx, updates)}
                    onToggle={() => toggleSet(idx)}
                  />
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

function SetRow({
  setIdx,
  set,
  targetReps,
  lastSet,
  onUpdate,
  onToggle,
}: {
  setIdx: number;
  set: SetLog;
  targetReps: string;
  lastSet?: SetLog;
  onUpdate: (u: Partial<SetLog>) => void;
  onToggle: () => void;
}) {
  const weightRef = useRef<HTMLInputElement>(null);
  const repsRef = useRef<HTMLInputElement>(null);

  const placeholderWeight = lastSet?.weight ?? '';
  const placeholderReps = lastSet?.reps ?? parseRepCount(targetReps) ?? '';

  const handleWeightChange = (v: string) => {
    const n = v === '' ? null : parseFloat(v);
    onUpdate({ weight: n === null || isNaN(n) ? null : n });
  };
  const handleRepsChange = (v: string) => {
    const n = v === '' ? null : parseInt(v);
    onUpdate({ reps: n === null || isNaN(n) ? null : n });
  };

  return (
    <motion.div
      layout
      className={cn(
        'grid grid-cols-[32px_1fr_1fr_44px] gap-2 items-center p-1 rounded-md transition-colors',
        set.completed && 'bg-success/5'
      )}
    >
      <span className={cn(
        'h-display text-sm font-semibold text-center tabular',
        set.completed ? 'text-success' : 'text-text-muted'
      )}>
        {toRoman(setIdx + 1)}
      </span>
      <input
        ref={weightRef}
        type="number"
        inputMode="decimal"
        step="2.5"
        value={set.weight ?? ''}
        onChange={(e) => handleWeightChange(e.target.value)}
        placeholder={placeholderWeight.toString()}
        className={cn(
          'number-input w-full py-2 px-1',
          set.completed && 'border-success/30 bg-success/5 text-success'
        )}
      />
      <input
        ref={repsRef}
        type="number"
        inputMode="numeric"
        value={set.reps ?? ''}
        onChange={(e) => handleRepsChange(e.target.value)}
        placeholder={placeholderReps.toString()}
        className={cn(
          'number-input w-full py-2 px-1',
          set.completed && 'border-success/30 bg-success/5 text-success'
        )}
      />
      <button
        onClick={onToggle}
        className={cn(
          'h-10 w-10 rounded-md border flex items-center justify-center transition-all active:scale-95 mx-auto',
          set.completed
            ? 'bg-success border-success text-bg shadow-lg shadow-success/20'
            : 'border-border hover:border-accent/50 text-transparent hover:text-accent/40'
        )}
        aria-label={set.completed ? 'Uncomplete set' : 'Complete set'}
      >
        <Check size={16} strokeWidth={3} />
      </button>
    </motion.div>
  );
}
