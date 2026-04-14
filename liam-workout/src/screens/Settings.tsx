import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Volume2, Vibrate, Play, Download, Upload, Trash2, AlertTriangle, Check } from 'lucide-react';
import { loadSettings, saveSettings, exportData, importData, clearAllData } from '../lib/storage';
import type { Settings } from '../lib/storage';
import { cn } from '../lib/utils';
import { DiamondOrnament, ImperialLabel } from '../components/Ornaments';

export default function SettingsScreen() {
  const [settings, setSettings] = useState<Settings>(loadSettings());
  const [showClearConfirm, setShowClearConfirm] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    saveSettings(settings);
  }, [settings]);

  const flash = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2000);
  };

  const handleExport = () => {
    const data = exportData();
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `liam-workout-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    flash('Backup downloaded');
  };

  const handleImport = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'application/json';
    input.onchange = (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result !== 'string') return;
        const ok = importData(reader.result);
        flash(ok ? 'Data imported' : 'Import failed — invalid file');
      };
      reader.readAsText(file);
    };
    input.click();
  };

  const handleClear = () => {
    clearAllData();
    setShowClearConfirm(false);
    flash('All data cleared');
    setTimeout(() => window.location.reload(), 800);
  };

  return (
    <div className="py-6 md:py-10 space-y-8">
      <header className="text-center space-y-2 pt-2">
        <p className="label-imperial-gold">Preferences</p>
        <h1 className="h-display text-5xl md:text-6xl font-semibold text-text">Settings</h1>
        <DiamondOrnament className="pt-2" />
      </header>

      {/* Units */}
      <Section title="Units">
        <Row label="Weight unit" subtitle="Shown throughout the app">
          <div className="bg-bg-elevated border border-border rounded-lg p-0.5 flex gap-0.5">
            {(['lbs', 'kg'] as const).map(u => (
              <button
                key={u}
                onClick={() => setSettings({ ...settings, weightUnit: u })}
                className={cn(
                  'px-3 py-1 text-xs font-bold uppercase tracking-wider rounded transition-all',
                  settings.weightUnit === u ? 'bg-accent text-white' : 'text-text-muted'
                )}
              >
                {u}
              </button>
            ))}
          </div>
        </Row>
      </Section>

      {/* Rest timer */}
      <Section title="Rest Timer">
        <Toggle
          icon={Play}
          label="Auto-start after set"
          subtitle="Automatically start rest timer when a set is marked complete"
          value={settings.autoStartRest}
          onChange={(v) => setSettings({ ...settings, autoStartRest: v })}
        />
        <Toggle
          icon={Volume2}
          label="Countdown beeps"
          subtitle="Beep at 3, 2, 1 and on completion"
          value={settings.restSoundEnabled}
          onChange={(v) => setSettings({ ...settings, restSoundEnabled: v })}
        />
        <Toggle
          icon={Vibrate}
          label="Vibration"
          subtitle="Haptic feedback on mobile"
          value={settings.restVibrationEnabled}
          onChange={(v) => setSettings({ ...settings, restVibrationEnabled: v })}
        />
      </Section>

      {/* Data */}
      <Section title="Data">
        <ActionRow icon={Download} label="Export backup" subtitle="Download all your workout data as JSON" onClick={handleExport} />
        <ActionRow icon={Upload} label="Import backup" subtitle="Restore from a previous export" onClick={handleImport} />
        <ActionRow
          icon={Trash2}
          label="Clear all data"
          subtitle="Permanently delete all sessions, history, and settings"
          danger
          onClick={() => setShowClearConfirm(true)}
        />
      </Section>

      <div className="text-center space-y-2 py-8">
        <DiamondOrnament />
        <p className="text-[10px] text-text-faint uppercase tracking-[0.24em] font-bold pt-2">Liam&apos;s Optimized · v1.0</p>
        <p className="text-xs text-text-faint/70 italic font-serif">Fortune favors the bold</p>
      </div>

      {/* Clear confirm */}
      {showClearConfirm && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setShowClearConfirm(false)}
        >
          <motion.div
            initial={{ scale: 0.95, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-bg-elevated border border-border rounded-2xl p-5 max-w-sm w-full space-y-4"
          >
            <div className="flex items-start gap-3">
              <div className="h-10 w-10 rounded-full bg-danger/15 flex items-center justify-center shrink-0">
                <AlertTriangle size={20} className="text-danger" />
              </div>
              <div>
                <h3 className="font-bold">Clear all data?</h3>
                <p className="text-sm text-text-muted mt-1 leading-relaxed">
                  This will permanently delete all sessions, progress, and settings. This cannot be undone.
                </p>
              </div>
            </div>
            <div className="flex gap-2">
              <button onClick={() => setShowClearConfirm(false)} className="btn-secondary flex-1 py-2.5 text-sm">
                Cancel
              </button>
              <button onClick={handleClear} className="btn flex-1 py-2.5 text-sm font-semibold bg-danger hover:bg-danger/90 text-white">
                Delete everything
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}

      {/* Toast */}
      {toast && (
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 30, opacity: 0 }}
          className="fixed bottom-24 left-1/2 -translate-x-1/2 bg-bg-elevated border border-border rounded-full px-4 py-2 shadow-2xl z-50 flex items-center gap-2"
        >
          <Check size={14} className="text-success" />
          <span className="text-xs font-medium">{toast}</span>
        </motion.div>
      )}
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="space-y-2">
      <div className="flex items-center justify-center gap-3 py-1">
        <div className="h-px w-10 bg-gradient-to-r from-transparent to-accent/40" />
        <ImperialLabel>{title}</ImperialLabel>
        <div className="h-px w-10 bg-gradient-to-l from-transparent to-accent/40" />
      </div>
      <div className="card divide-y divide-border/40">{children}</div>
    </section>
  );
}

function Row({ label, subtitle, children }: { label: string; subtitle?: string; children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-4 p-4">
      <div className="flex-1 min-w-0">
        <p className="font-semibold text-sm">{label}</p>
        {subtitle && <p className="text-xs text-text-muted mt-0.5 leading-relaxed">{subtitle}</p>}
      </div>
      {children}
    </div>
  );
}

function Toggle({ icon: Icon, label, subtitle, value, onChange }: { icon: React.ElementType; label: string; subtitle?: string; value: boolean; onChange: (v: boolean) => void }) {
  return (
    <div className="flex items-center gap-4 p-4">
      <Icon size={18} className={cn('shrink-0', value ? 'text-accent' : 'text-text-faint')} />
      <div className="flex-1 min-w-0">
        <p className="font-semibold text-sm">{label}</p>
        {subtitle && <p className="text-xs text-text-muted mt-0.5 leading-relaxed">{subtitle}</p>}
      </div>
      <button
        onClick={() => onChange(!value)}
        className={cn(
          'relative h-7 w-12 rounded-full transition-colors shrink-0',
          value ? 'bg-accent' : 'bg-border'
        )}
      >
        <motion.div
          animate={{ x: value ? 20 : 2 }}
          transition={{ type: 'spring', stiffness: 500, damping: 30 }}
          className="absolute top-0.5 h-6 w-6 bg-white rounded-full shadow-lg"
        />
      </button>
    </div>
  );
}

function ActionRow({ icon: Icon, label, subtitle, onClick, danger }: { icon: React.ElementType; label: string; subtitle?: string; onClick: () => void; danger?: boolean }) {
  return (
    <button onClick={onClick} className="w-full flex items-center gap-4 p-4 text-left hover:bg-bg-hover/30 transition-colors">
      <Icon size={18} className={cn('shrink-0', danger ? 'text-danger' : 'text-text-muted')} />
      <div className="flex-1 min-w-0">
        <p className={cn('font-semibold text-sm', danger && 'text-danger')}>{label}</p>
        {subtitle && <p className="text-xs text-text-muted mt-0.5 leading-relaxed">{subtitle}</p>}
      </div>
    </button>
  );
}
