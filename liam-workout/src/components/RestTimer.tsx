import { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Plus, Minus } from 'lucide-react';
import { formatTime, haptic } from '../lib/utils';
import { playDone, playCountdown } from '../lib/sound';
import { loadSettings } from '../lib/storage';

interface Props {
  seconds: number;
  onDismiss: () => void;
  onComplete?: () => void;
}

export default function RestTimer({ seconds, onDismiss, onComplete }: Props) {
  const [remaining, setRemaining] = useState(seconds);
  const [total, setTotal] = useState(seconds);
  const startRef = useRef(Date.now());
  const firedRef = useRef(false);
  const lastBeepRef = useRef(-1);

  useEffect(() => {
    setRemaining(seconds);
    setTotal(seconds);
    startRef.current = Date.now();
    firedRef.current = false;
    lastBeepRef.current = -1;
  }, [seconds]);

  useEffect(() => {
    const settings = loadSettings();
    const interval = setInterval(() => {
      const elapsed = Math.floor((Date.now() - startRef.current) / 1000);
      const r = Math.max(0, total - elapsed);
      setRemaining(r);
      if (r <= 3 && r > 0 && lastBeepRef.current !== r && settings.restSoundEnabled) {
        lastBeepRef.current = r;
        playCountdown();
        if (settings.restVibrationEnabled) haptic(20);
      }
      if (r === 0 && !firedRef.current) {
        firedRef.current = true;
        if (settings.restSoundEnabled) playDone();
        if (settings.restVibrationEnabled) haptic([80, 60, 80]);
        onComplete?.();
      }
    }, 250);
    return () => clearInterval(interval);
  }, [total, onComplete]);

  const adjust = (delta: number) => {
    const newTotal = Math.max(10, total + delta);
    const elapsed = total - remaining;
    setTotal(newTotal);
    startRef.current = Date.now() - elapsed * 1000;
    firedRef.current = false;
  };

  const progress = total > 0 ? remaining / total : 0;
  const circumference = 2 * Math.PI * 70;
  const offset = circumference * (1 - progress);

  return (
    <motion.div
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      exit={{ y: 100, opacity: 0 }}
      transition={{ type: 'spring', stiffness: 340, damping: 32 }}
      className="fixed bottom-4 inset-x-4 md:bottom-6 md:left-1/2 md:-translate-x-1/2 md:inset-x-auto md:w-[420px] z-50"
    >
      <div
        className="relative bg-bg-elevated border border-accent/30 rounded-lg shadow-2xl overflow-hidden"
        style={{
          boxShadow: '0 20px 60px -10px rgba(0,0,0,0.8), 0 0 0 1px rgba(212, 165, 116, 0.15), inset 0 1px 0 rgba(212, 165, 116, 0.1)',
        }}
      >
        {/* Gold progress rail */}
        <div className="absolute inset-x-0 top-0 h-px bg-accent/10">
          <motion.div
            className="h-full bg-gradient-to-r from-accent/60 via-accent to-accent/60"
            style={{ width: `${progress * 100}%` }}
          />
        </div>

        <div className="p-4 flex items-center gap-4">
          {/* Bronze circular timer */}
          <div className="relative shrink-0">
            <svg width="72" height="72" viewBox="0 0 160 160" className="-rotate-90">
              <circle cx="80" cy="80" r="70" stroke="#2a221c" strokeWidth="6" fill="none" />
              <circle
                cx="80"
                cy="80"
                r="70"
                stroke="url(#goldGrad)"
                strokeWidth="6"
                fill="none"
                strokeDasharray={circumference}
                strokeDashoffset={offset}
                strokeLinecap="round"
                style={{ transition: 'stroke-dashoffset 0.25s linear' }}
              />
              <defs>
                <linearGradient id="goldGrad" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#e6c28e" />
                  <stop offset="100%" stopColor="#b88957" />
                </linearGradient>
              </defs>
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="h-display text-xl font-semibold tabular text-text">{formatTime(remaining)}</span>
            </div>
          </div>

          <div className="flex-1 min-w-0">
            <p className="label-imperial-gold">Rest</p>
            <p className="text-sm text-text-muted font-serif italic mt-0.5">
              {remaining === 0 ? 'Next set' : `${formatTime(total)} total`}
            </p>
            <div className="flex items-center gap-1.5 mt-2">
              <button
                onClick={() => adjust(-15)}
                className="btn-secondary px-2.5 py-1 text-[10px] font-bold rounded tracking-wider uppercase"
                aria-label="Subtract 15 seconds"
              >
                <Minus size={10} />
                15s
              </button>
              <button
                onClick={() => adjust(15)}
                className="btn-secondary px-2.5 py-1 text-[10px] font-bold rounded tracking-wider uppercase"
                aria-label="Add 15 seconds"
              >
                <Plus size={10} />
                15s
              </button>
            </div>
          </div>

          <button
            onClick={onDismiss}
            className="btn-ghost h-9 w-9 rounded-full shrink-0"
            aria-label="Close timer"
          >
            <X size={16} />
          </button>
        </div>
      </div>
    </motion.div>
  );
}

export function RestTimerProvider({ seconds, show, onDismiss }: { seconds: number; show: boolean; onDismiss: () => void }) {
  return (
    <AnimatePresence>
      {show && <RestTimer seconds={seconds} onDismiss={onDismiss} />}
    </AnimatePresence>
  );
}
