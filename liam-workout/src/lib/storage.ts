// LocalStorage persistence layer

export interface SetLog {
  weight: number | null;
  reps: number | null;
  completed: boolean;
}

export interface ExerciseLog {
  exerciseId: string;
  sets: SetLog[];
  notes?: string;
}

export interface WorkoutSession {
  id: string; // ISO date YYYY-MM-DD
  dayId: string;
  dayIndex: number;
  startedAt: string; // ISO
  completedAt?: string; // ISO
  durationSec?: number;
  exercises: Record<string, ExerciseLog>;
  bodyweight?: number;
  feelRating?: 1 | 2 | 3 | 4 | 5;
  notes?: string;
}

export interface Settings {
  weightUnit: 'lbs' | 'kg';
  restSoundEnabled: boolean;
  restVibrationEnabled: boolean;
  autoStartRest: boolean;
  startDate: string; // ISO date of program start
}

const STORAGE_KEYS = {
  sessions: 'liam-workout:sessions',
  currentSession: 'liam-workout:current-session',
  settings: 'liam-workout:settings',
  bodyweight: 'liam-workout:bodyweight-log',
} as const;

// ------- Sessions -------
export const loadSessions = (): Record<string, WorkoutSession> => {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.sessions);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
};

export const saveSessions = (sessions: Record<string, WorkoutSession>) => {
  localStorage.setItem(STORAGE_KEYS.sessions, JSON.stringify(sessions));
};

export const getSession = (id: string): WorkoutSession | undefined => {
  return loadSessions()[id];
};

export const saveSession = (session: WorkoutSession) => {
  const sessions = loadSessions();
  sessions[session.id] = session;
  saveSessions(sessions);
};

export const deleteSession = (id: string) => {
  const sessions = loadSessions();
  delete sessions[id];
  saveSessions(sessions);
};

export const getAllSessions = (): WorkoutSession[] => {
  const sessions = loadSessions();
  return Object.values(sessions).sort((a, b) => b.startedAt.localeCompare(a.startedAt));
};

export const getCompletedSessions = (): WorkoutSession[] => {
  return getAllSessions().filter(s => s.completedAt);
};

// ------- Current active session -------
export const getCurrentSession = (): WorkoutSession | null => {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.currentSession);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
};

export const setCurrentSession = (session: WorkoutSession | null) => {
  if (session) {
    localStorage.setItem(STORAGE_KEYS.currentSession, JSON.stringify(session));
  } else {
    localStorage.removeItem(STORAGE_KEYS.currentSession);
  }
};

// ------- Settings -------
const DEFAULT_SETTINGS: Settings = {
  weightUnit: 'lbs',
  restSoundEnabled: true,
  restVibrationEnabled: true,
  autoStartRest: true,
  startDate: new Date().toISOString().slice(0, 10),
};

export const loadSettings = (): Settings => {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.settings);
    return raw ? { ...DEFAULT_SETTINGS, ...JSON.parse(raw) } : DEFAULT_SETTINGS;
  } catch {
    return DEFAULT_SETTINGS;
  }
};

export const saveSettings = (settings: Settings) => {
  localStorage.setItem(STORAGE_KEYS.settings, JSON.stringify(settings));
};

// ------- Exercise history (for previous performance) -------
export const getExerciseHistory = (exerciseId: string, limit = 5) => {
  const sessions = getCompletedSessions();
  const history: { date: string; sets: SetLog[] }[] = [];
  for (const s of sessions) {
    const log = s.exercises[exerciseId];
    if (log && log.sets.some(set => set.completed)) {
      history.push({
        date: s.id,
        sets: log.sets.filter(set => set.completed),
      });
    }
    if (history.length >= limit) break;
  }
  return history;
};

export const getLastExerciseLog = (exerciseId: string): ExerciseLog | null => {
  const history = getExerciseHistory(exerciseId, 1);
  if (history.length === 0) return null;
  const sessions = getCompletedSessions();
  for (const s of sessions) {
    if (s.exercises[exerciseId] && s.exercises[exerciseId].sets.some(set => set.completed)) {
      return s.exercises[exerciseId];
    }
  }
  return null;
};

// ------- Streak calculation -------
export const getStreak = (): number => {
  const sessions = getCompletedSessions();
  if (sessions.length === 0) return 0;
  const dates = new Set(sessions.map(s => s.id));
  let streak = 0;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  for (let i = 0; i < 365; i++) {
    const d = new Date(today);
    d.setDate(today.getDate() - i);
    const iso = d.toISOString().slice(0, 10);
    if (dates.has(iso)) {
      streak++;
    } else if (i > 0) {
      break;
    }
  }
  return streak;
};

export const getWeeklyCount = (): number => {
  const sessions = getCompletedSessions();
  const weekAgo = new Date();
  weekAgo.setDate(weekAgo.getDate() - 7);
  return sessions.filter(s => new Date(s.startedAt) >= weekAgo).length;
};

export const getTotalWorkouts = (): number => {
  return getCompletedSessions().length;
};

// ------- Export / Import -------
export const exportData = (): string => {
  return JSON.stringify({
    version: 1,
    exportedAt: new Date().toISOString(),
    sessions: loadSessions(),
    settings: loadSettings(),
  }, null, 2);
};

export const importData = (raw: string): boolean => {
  try {
    const data = JSON.parse(raw);
    if (data.sessions) saveSessions(data.sessions);
    if (data.settings) saveSettings(data.settings);
    return true;
  } catch {
    return false;
  }
};

export const clearAllData = () => {
  localStorage.removeItem(STORAGE_KEYS.sessions);
  localStorage.removeItem(STORAGE_KEYS.currentSession);
  localStorage.removeItem(STORAGE_KEYS.bodyweight);
};

// ------- Bodyweight -------
export interface BodyweightEntry {
  date: string;
  weight: number;
}

export const loadBodyweight = (): BodyweightEntry[] => {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.bodyweight);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
};

export const saveBodyweight = (entries: BodyweightEntry[]) => {
  localStorage.setItem(STORAGE_KEYS.bodyweight, JSON.stringify(entries));
};

export const addBodyweight = (weight: number, date?: string) => {
  const entries = loadBodyweight();
  const d = date || new Date().toISOString().slice(0, 10);
  const filtered = entries.filter(e => e.date !== d);
  filtered.push({ date: d, weight });
  filtered.sort((a, b) => a.date.localeCompare(b.date));
  saveBodyweight(filtered);
};

// ------- PR tracking -------
export const getExercisePR = (exerciseId: string): { weight: number; reps: number; date: string } | null => {
  const sessions = getCompletedSessions();
  let best: { weight: number; reps: number; date: string } | null = null;
  for (const s of sessions) {
    const log = s.exercises[exerciseId];
    if (!log) continue;
    for (const set of log.sets) {
      if (!set.completed || set.weight === null || set.reps === null) continue;
      if (!best || set.weight > best.weight || (set.weight === best.weight && set.reps > best.reps)) {
        best = { weight: set.weight, reps: set.reps, date: s.id };
      }
    }
  }
  return best;
};
