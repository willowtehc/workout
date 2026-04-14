import { useState, useEffect, useCallback } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Home, TrendingUp, BookOpen, Settings as SettingsIcon } from 'lucide-react';
import { cn } from './lib/utils';
import { unlockAudio } from './lib/sound';
import Today from './screens/Today';
import Workout from './screens/Workout';
import Program from './screens/Program';
import Progress from './screens/Progress';
import SettingsScreen from './screens/Settings';

export type Route =
  | { name: 'today' }
  | { name: 'workout'; dayIndex: number }
  | { name: 'program' }
  | { name: 'progress' }
  | { name: 'settings' };

const tabs = [
  { name: 'today' as const, label: 'Today', icon: Home },
  { name: 'program' as const, label: 'Program', icon: BookOpen },
  { name: 'progress' as const, label: 'Progress', icon: TrendingUp },
  { name: 'settings' as const, label: 'Settings', icon: SettingsIcon },
];

export default function App() {
  const [route, setRoute] = useState<Route>({ name: 'today' });

  const navigate = useCallback((r: Route) => {
    setRoute(r);
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  // Unlock audio on first interaction
  useEffect(() => {
    const unlock = () => {
      unlockAudio();
      window.removeEventListener('click', unlock);
      window.removeEventListener('touchstart', unlock);
    };
    window.addEventListener('click', unlock);
    window.addEventListener('touchstart', unlock);
    return () => {
      window.removeEventListener('click', unlock);
      window.removeEventListener('touchstart', unlock);
    };
  }, []);

  const isWorkoutView = route.name === 'workout';

  return (
    <div className="min-h-screen flex flex-col noise">
      {/* Main content area */}
      <main className="flex-1 pb-28 md:pb-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={route.name + ('dayIndex' in route ? route.dayIndex : '')}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-3xl mx-auto px-4 md:px-6 safe-top"
          >
            {route.name === 'today' && <Today navigate={navigate} />}
            {route.name === 'workout' && <Workout dayIndex={route.dayIndex} navigate={navigate} />}
            {route.name === 'program' && <Program navigate={navigate} />}
            {route.name === 'progress' && <Progress navigate={navigate} />}
            {route.name === 'settings' && <SettingsScreen />}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Bottom nav — hidden during active workout */}
      {!isWorkoutView && (
        <nav
          className="fixed bottom-0 inset-x-0 z-40 bg-bg/85 backdrop-blur-xl safe-bottom"
          style={{
            borderTop: '1px solid rgba(212, 165, 116, 0.1)',
            boxShadow: 'inset 0 1px 0 rgba(212, 165, 116, 0.08)',
          }}
        >
          <div className="max-w-3xl mx-auto px-2">
            <div className="flex items-center justify-around">
              {tabs.map(tab => {
                const active = route.name === tab.name;
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.name}
                    onClick={() => navigate({ name: tab.name } as Route)}
                    className={cn(
                      'flex flex-col items-center justify-center gap-1 py-2.5 px-4 min-w-[64px] rounded-lg transition-all relative',
                      active ? 'text-accent' : 'text-text-faint hover:text-text-muted'
                    )}
                  >
                    {active && (
                      <motion.div
                        layoutId="tab-indicator-top"
                        className="absolute top-0 left-1/2 -translate-x-1/2 h-0.5 w-6 bg-accent rounded-b-full"
                        transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                      />
                    )}
                    <Icon size={20} strokeWidth={active ? 2 : 1.75} />
                    <span className={cn('text-[9px] font-bold tracking-[0.2em] uppercase', active && 'text-accent')}>
                      {tab.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </nav>
      )}
    </div>
  );
}
