import { motion, AnimatePresence } from 'framer-motion';
import { Trophy, Clock, Target, X, Sparkles } from 'lucide-react';
import { formatDuration } from '../lib/utils';
import { haptic } from '../lib/utils';
import { useEffect } from 'react';
import { DiamondOrnament } from './Ornaments';

type Rating = 1 | 2 | 3 | 4 | 5;

interface Props {
  open: boolean;
  completedSets: number;
  totalSets: number;
  completedExercises: number;
  totalExercises: number;
  volume: number;
  durationSec: number;
  dayColor: string;
  dayTitle: string;
  onRatingChange: (r: Rating) => void;
  rating: Rating | null;
  onClose: () => void;
  onSave: () => void;
}

const RATINGS: { value: Rating; emoji: string; label: string }[] = [
  { value: 1, emoji: '😵', label: 'Wrecked' },
  { value: 2, emoji: '😮‍💨', label: 'Rough' },
  { value: 3, emoji: '🙂', label: 'Good' },
  { value: 4, emoji: '💪', label: 'Strong' },
  { value: 5, emoji: '🔥', label: 'On fire' },
];

export default function FinishCelebration({
  open,
  completedSets,
  totalSets,
  completedExercises,
  totalExercises,
  volume,
  durationSec,
  dayColor,
  dayTitle,
  onRatingChange,
  rating,
  onClose,
  onSave,
}: Props) {
  useEffect(() => {
    if (open) haptic([20, 60, 20, 60, 30]);
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md"
            onClick={onClose}
          />

          {/* Golden particles */}
          <div className="fixed inset-0 z-50 pointer-events-none overflow-hidden">
            {Array.from({ length: 20 }).map((_, i) => {
              const angle = (i / 20) * Math.PI * 2;
              const distance = 200 + Math.random() * 220;
              const duration = 1.2 + Math.random() * 0.9;
              return (
                <motion.div
                  key={i}
                  initial={{ x: 0, y: 0, opacity: 0, scale: 0 }}
                  animate={{
                    x: Math.cos(angle) * distance,
                    y: Math.sin(angle) * distance + 100,
                    opacity: [0, 1, 1, 0],
                    scale: [0, 1, 1, 0.5],
                    rotate: Math.random() * 720,
                  }}
                  transition={{ duration, ease: [0.1, 0.8, 0.3, 1], delay: 0.1 + i * 0.015 }}
                  className="absolute top-1/2 left-1/2"
                  style={{
                    width: 6,
                    height: 10,
                    background: i % 2 === 0 ? '#d4a574' : dayColor,
                    borderRadius: 1,
                  }}
                />
              );
            })}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 280, damping: 28 }}
            className="fixed inset-x-4 top-[7%] md:inset-auto md:top-1/2 md:left-1/2 md:-translate-x-1/2 md:-translate-y-1/2 md:w-[440px] z-50"
          >
            <div
              className="relative bg-bg-elevated rounded-xl p-7 shadow-2xl space-y-6 max-h-[86vh] overflow-y-auto"
              style={{
                border: '1px solid rgba(212, 165, 116, 0.25)',
                boxShadow:
                  '0 30px 80px -15px rgba(0,0,0,0.9), 0 0 0 1px rgba(212, 165, 116, 0.1), inset 0 1px 0 rgba(212, 165, 116, 0.15)',
              }}
            >
              <button onClick={onClose} className="absolute top-4 right-4 btn-ghost h-8 w-8 rounded-full">
                <X size={14} />
              </button>

              {/* Header — laurel / imperial crown feel */}
              <div className="text-center space-y-3 pt-2">
                <motion.div
                  initial={{ scale: 0, rotate: -180 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ type: 'spring', stiffness: 200, damping: 15, delay: 0.1 }}
                  className="h-16 w-16 rounded-xl mx-auto flex items-center justify-center"
                  style={{
                    background: 'linear-gradient(180deg, #e6c28e 0%, #d4a574 45%, #b88957 100%)',
                    boxShadow:
                      'inset 0 1px 0 rgba(255, 234, 200, 0.6), inset 0 -1px 0 rgba(107, 78, 46, 0.4), 0 15px 40px -10px rgba(212, 165, 116, 0.5)',
                  }}
                >
                  <Trophy size={26} className="text-bg" strokeWidth={2.5} />
                </motion.div>
                <div>
                  <p className="label-imperial-gold">Victoria</p>
                  <h2 className="h-display text-3xl font-semibold mt-1">Workout complete</h2>
                  <p className="text-sm text-text-muted italic font-serif mt-1">{dayTitle}</p>
                </div>
                <DiamondOrnament color={dayColor} />
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-2">
                <StatBox icon={Target} value={`${completedSets}`} label={`of ${totalSets} sets`} />
                <StatBox icon={Sparkles} value={`${completedExercises}`} label={`of ${totalExercises} ex`} />
                <StatBox icon={Clock} value={formatDuration(durationSec)} label="total time" />
              </div>

              {volume > 0 && (
                <div className="text-center bg-bg-card/60 rounded-md p-4 border border-accent/15">
                  <p className="label-imperial">Total Volume</p>
                  <p className="h-display text-3xl font-semibold tabular mt-1 text-accent">
                    {volume.toLocaleString()} <span className="text-sm text-text-muted font-normal">lbs</span>
                  </p>
                </div>
              )}

              {/* Rating */}
              <div className="space-y-3">
                <p className="label-imperial text-center">How did it feel?</p>
                <div className="grid grid-cols-5 gap-1.5">
                  {RATINGS.map(r => (
                    <button
                      key={r.value}
                      onClick={() => { onRatingChange(r.value); haptic(15); }}
                      className={`aspect-square rounded-md border-2 flex items-center justify-center transition-all active:scale-95 ${
                        rating === r.value
                          ? 'border-accent bg-accent/10 shadow-glow'
                          : 'border-border bg-bg-card/60 hover:border-border-hover'
                      }`}
                    >
                      <span className="text-2xl">{r.emoji}</span>
                    </button>
                  ))}
                </div>
                {rating && (
                  <motion.p
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-xs text-accent text-center font-bold tracking-[0.2em] uppercase"
                  >
                    {RATINGS.find(r => r.value === rating)?.label}
                  </motion.p>
                )}
              </div>

              <button
                onClick={onSave}
                className="btn-primary w-full py-3.5 text-sm font-bold tracking-[0.2em] uppercase relative overflow-hidden"
              >
                <span className="absolute inset-0 gold-shimmer pointer-events-none" />
                <span className="relative">Save Workout</span>
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

function StatBox({ icon: Icon, value, label }: { icon: React.ElementType; value: string; label: string }) {
  return (
    <div className="bg-bg-card/60 rounded-md p-3 border border-border/40 text-center">
      <Icon size={12} className="text-accent/80 mx-auto mb-1" />
      <p className="h-display text-xl font-semibold tabular leading-tight text-text">{value}</p>
      <p className="text-[9px] font-bold uppercase tracking-[0.15em] text-text-faint mt-0.5">{label}</p>
    </div>
  );
}
