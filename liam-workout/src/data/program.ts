// Liam's Optimized Program — Dumbbell Home Training + Pull-Up Bar
// Strength / Aesthetics / Health

export type DayType = 'push-str' | 'pull-str' | 'legs' | 'cardio' | 'push-hyp' | 'pull-hyp' | 'recovery';

export interface Exercise {
  id: string;
  name: string;
  sets: number;
  reps: string;
  restSec: number;
  rest: string;
  tempo: string;
  cue: string;
  isComplex?: boolean;
  complexGroup?: string;
}

export interface Day {
  id: DayType;
  index: number; // 0-6 (Mon-Sun)
  dayShort: string;
  dayLong: string;
  title: string;
  subtitle: string;
  goal: string;
  duration: string;
  color: string;
  colorClass: string;
  muscles: string;
  warmup: string;
  exercises: Exercise[];
  finisher?: string;
  notes: string[];
}

export const program: Day[] = [
  {
    id: 'push-str',
    index: 0,
    dayShort: 'Mon',
    dayLong: 'Monday',
    title: 'Push — Strength',
    subtitle: 'Max Force',
    goal: 'Build raw pressing power. Go heavy, rest fully.',
    duration: '50-55 min',
    color: '#c97b3e',
    colorClass: 'push',
    muscles: 'Chest, Shoulders, Triceps',
    warmup: 'Arm circles ×20, push-ups ×10, light OHP ×10',
    exercises: [
      { id: 'p1-floor-press', name: 'Floor Press', sets: 5, reps: '5', rest: '2-3 min', restSec: 150, tempo: '2-0-1-0', cue: 'Elbows at 45°, drive hard, full lockout.' },
      { id: 'p1-ohp', name: 'Standing Overhead Press', sets: 4, reps: '6-8', rest: '2 min', restSec: 120, tempo: '2-0-1-0', cue: 'Brace core, squeeze glutes, full lockout.' },
      { id: 'p1-incline-flyes', name: 'Incline Floor Flyes', sets: 3, reps: '12', rest: '90 sec', restSec: 90, tempo: '3-1-1-0', cue: 'Cushions under upper back for ~30° angle. Deep stretch at bottom.' },
      { id: 'p1-lat-raise', name: 'Lateral Raises', sets: 4, reps: '12-15', rest: '60 sec', restSec: 60, tempo: '2-1-1-0', cue: 'Slight forward lean, pinky high. Light weight, perfect form.' },
      { id: 'p1-shrugs', name: 'Dumbbell Shrugs', sets: 3, reps: '12', rest: '60 sec', restSec: 60, tempo: '1-2-1-0', cue: '2 sec peak squeeze. Go heavy.' },
      { id: 'p1-oh-tri', name: 'Overhead Tricep Extension', sets: 3, reps: '10-12', rest: '60 sec', restSec: 60, tempo: '3-0-1-0', cue: 'One DB, both hands. Deep stretch at bottom.' },
      { id: 'p1-lat-partials', name: 'Lateral Raise Partials', sets: 2, reps: '20', rest: '45 sec', restSec: 45, tempo: '1-0-1-0', cue: 'Bottom half of the range only. Light. Burn set.' },
      { id: 'p1-neck-curl', name: 'Neck Curls (face-up)', sets: 3, reps: '15-20', rest: '45 sec', restSec: 45, tempo: '2-1-2-0', cue: 'Light DB + towel on forehead. Start at 5 lbs.' },
    ],
    finisher: '10 min steady bike, Zone 2 (conversational pace).',
    notes: [
      'Tempo reads: Eccentric-Pause-Concentric-Pause (seconds). Example: 3-1-1-0 = 3 sec down, 1 sec hold, 1 sec up, no pause.',
      'Side delts hit 4+2 partial sets = high frequency is key for width.',
      'Neck: start at 5 lbs. Add 2.5 lbs when you can do 20 clean reps. Wrap DB in towel for comfort.',
      'For incline: stack 2-3 couch cushions or folded towels under upper back for ~30° angle.',
    ],
  },
  {
    id: 'pull-str',
    index: 1,
    dayShort: 'Tue',
    dayLong: 'Tuesday',
    title: 'Pull — Strength',
    subtitle: 'Max Force',
    goal: 'Build back thickness and pulling power. Pull-ups first, row heavy.',
    duration: '50-55 min',
    color: '#6b8db5',
    colorClass: 'pull',
    muscles: 'Back, Biceps, Traps, Rear Delts',
    warmup: 'Dead hang 30 sec, band pull-aparts or arm swings ×20, light bent rows ×10',
    exercises: [
      { id: 'p2-pullups', name: 'Pull-Ups', sets: 5, reps: '5', rest: '2-3 min', restSec: 150, tempo: '2-0-1-1', cue: 'Full dead hang at bottom, chin over bar, 1 sec hold at top. Add weight (backpack / DB between feet) when bodyweight feels easy.' },
      { id: 'p2-bent-row', name: 'Bent-Over Dumbbell Row', sets: 4, reps: '6-8', rest: '2 min', restSec: 120, tempo: '2-0-1-1', cue: 'Torso ~45°, pull to hip, 1 sec squeeze at top. Heavy.' },
      { id: 'p2-single-row', name: 'Single-Arm Row (knee on chair)', sets: 3, reps: '8 each', rest: '90 sec', restSec: 90, tempo: '2-0-1-1', cue: 'Full stretch at bottom, pull to hip crease.' },
      { id: 'p2-reverse-fly', name: 'Reverse Flyes (bent over)', sets: 4, reps: '15', rest: '60 sec', restSec: 60, tempo: '2-1-1-0', cue: 'Squeeze shoulder blades. Light weight, high quality.' },
      { id: 'p2-shrugs-heavy', name: 'Dumbbell Shrugs', sets: 3, reps: '10', rest: '90 sec', restSec: 90, tempo: '1-3-1-0', cue: '3 sec peak hold. Max weight. Ears to traps.' },
      { id: 'p2-hammer', name: 'Hammer Curls', sets: 4, reps: '8-10', rest: '60 sec', restSec: 60, tempo: '2-0-1-0', cue: 'No swing. Hits brachialis for arm width.' },
      { id: 'p2-rev-wrist', name: 'Reverse Wrist Curls', sets: 2, reps: '15-20', rest: '45 sec', restSec: 45, tempo: '2-0-1-0', cue: 'Forearms on knees, palms down. Extensor strength.' },
      { id: 'p2-neck-ext', name: 'Neck Extensions (face-down)', sets: 3, reps: '15-20', rest: '45 sec', restSec: 45, tempo: '2-1-2-0', cue: 'Light DB + towel on back of head.' },
    ],
    finisher: '10 min steady bike, Zone 2.',
    notes: [
      'Pull-ups are your #1 back builder — 5×5 clean bodyweight, then start adding weight (backpack / DB between feet).',
      'Torso angle on bent-over row should stay ~45°. Film yourself if unsure.',
      'Reverse wrist curls build the forearm extensors — the part visible when wearing a t-shirt.',
      'If 5×5 pull-ups is too hard yet: do negatives (jump to top, lower for 4-5 sec) or band-assisted pulls.',
    ],
  },
  {
    id: 'legs',
    index: 2,
    dayShort: 'Wed',
    dayLong: 'Wednesday',
    title: 'Legs & Core',
    subtitle: 'Strength + Size',
    goal: 'Heavy compound legs + visible core. Both DBs on split squats = 105 lbs.',
    duration: '50-55 min',
    color: '#8b5a9e',
    colorClass: 'legs',
    muscles: 'Quads, Glutes, Hams, Calves, Abs',
    warmup: 'Bodyweight squats ×15, hip circles ×10 each, walking lunges ×10, glute bridges ×10',
    exercises: [
      { id: 'p3-bulgarian', name: 'Bulgarian Split Squats', sets: 4, reps: '8 each leg', rest: '90 sec', restSec: 90, tempo: '3-1-1-0', cue: 'Back foot on chair/couch. Sink deep. 105 lb total (both DBs).' },
      { id: 'p3-rdl', name: 'Romanian Deadlifts', sets: 4, reps: '8-10', rest: '90 sec', restSec: 90, tempo: '3-0-1-1', cue: 'Hinge at hip, slight knee bend. Keep DBs close to legs.' },
      { id: 'p3-goblet', name: 'Goblet Squats', sets: 3, reps: '12-15', rest: '60 sec', restSec: 60, tempo: '3-1-1-0', cue: 'One heavy DB at chest. Go as deep as mobility allows.' },
      { id: 'p3-sumo', name: 'Dumbbell Sumo Squat', sets: 3, reps: '12', rest: '60 sec', restSec: 60, tempo: '2-1-1-0', cue: 'Wide stance, one heavy DB. Adductors + glutes.' },
      { id: 'p3-calf', name: 'Single-Leg Calf Raises', sets: 4, reps: '15-20 each', rest: '45 sec', restSec: 45, tempo: '2-2-1-0', cue: 'Edge of step, holding DB. Full stretch, 2 sec squeeze at top.' },
      { id: 'p3-hanging-raise', name: 'Hanging Leg Raises', sets: 3, reps: '10-12', rest: '45 sec', restSec: 45, tempo: '2-0-2-0', cue: 'From pull-up bar. Control the descent. Tuck knees if straight-leg is too hard at first.' },
      { id: 'p3-crunch', name: 'Weighted Crunch', sets: 3, reps: '15', rest: '45 sec', restSec: 45, tempo: '2-1-1-0', cue: 'Light DB on chest. Curl ribcage toward pelvis.' },
      { id: 'p3-side-plank', name: 'Side Plank Dumbbell Reach', sets: 3, reps: '10 each', rest: '45 sec', restSec: 45, tempo: 'Controlled', cue: 'Thread light DB under torso, extend up.' },
    ],
    notes: [
      'Bulgarian split squats are king. 105 lbs total (52.5 each hand) is serious load unilaterally.',
      'RDLs: keep DBs close to legs. Push hips BACK, not bend forward.',
      "Calves need high volume and full ROM. Don't bounce — hold stretch 2 sec at the bottom.",
      'Hanging leg raises are the new core anchor. Progress: tuck knees → full bent leg → straight leg.',
    ],
  },
  {
    id: 'cardio',
    index: 3,
    dayShort: 'Thu',
    dayLong: 'Thursday',
    title: 'Cardio & Conditioning',
    subtitle: 'Heart Health + Fat Loss',
    goal: 'Cardiovascular health + metabolic conditioning. Active recovery for muscles.',
    duration: '30-40 min',
    color: '#b85450',
    colorClass: 'cardio',
    muscles: 'Full Body / Cardiovascular',
    warmup: '5 min easy bike, gradually increase cadence',
    exercises: [
      { id: 'p4-hiit', name: 'Bike HIIT', sets: 8, reps: '30s sprint / 60s easy', rest: 'Built in', restSec: 60, tempo: 'Max effort', cue: 'RPE 9-10 on sprints. Easy = can talk. Start with 6 rounds if 8 is too much.' },
      { id: 'p4-thruster', name: 'DB Thrusters', sets: 3, reps: '8', rest: '0 sec', restSec: 0, tempo: 'Explosive', cue: 'Part of complex. No rest between exercises. ~20-30 lbs.', isComplex: true, complexGroup: 'metabolic' },
      { id: 'p4-renegade', name: 'Renegade Rows', sets: 3, reps: '6 each arm', rest: '0 sec', restSec: 0, tempo: 'Controlled', cue: 'Push-up position. Anti-rotation.', isComplex: true, complexGroup: 'metabolic' },
      { id: 'p4-lunge', name: 'Reverse Lunges (alternating)', sets: 3, reps: '8 each leg', rest: '0 sec', restSec: 0, tempo: '2-0-1-0', cue: 'Stay tall. Part of complex.', isComplex: true, complexGroup: 'metabolic' },
      { id: 'p4-pushup', name: 'Push-Ups', sets: 3, reps: '12', rest: '90 sec', restSec: 90, tempo: '1-0-1-0', cue: 'End of complex round. Rest 90s. Repeat ×3 rounds.', isComplex: true, complexGroup: 'metabolic' },
    ],
    finisher: '5 min easy bike cooldown + stretching.',
    notes: [
      'HIIT: Start with 6 rounds if 8 is too brutal. Add 1 round every 2 weeks up to 10.',
      'Complex: Use moderate weight (~20-30 lbs). The goal is continuous movement, not max load.',
      'This session should feel like controlled chaos. Heart rate stays elevated the entire time.',
      'If you feel run down from the week, swap HIIT for 30-40 min Zone 2. Recovery > one hard session.',
    ],
  },
  {
    id: 'push-hyp',
    index: 4,
    dayShort: 'Fri',
    dayLong: 'Friday',
    title: 'Push — Hypertrophy',
    subtitle: 'Muscle Growth',
    goal: 'Muscle growth. Lighter loads, slow eccentrics, maximum tension.',
    duration: '55-60 min',
    color: '#c97b3e',
    colorClass: 'push',
    muscles: 'Chest, Shoulders, Triceps',
    warmup: 'Arm circles ×20, push-ups ×10, light lateral raises ×15',
    exercises: [
      { id: 'p5-floor-slow', name: 'Floor Press (slow eccentric)', sets: 4, reps: '10-12', rest: '90 sec', restSec: 90, tempo: '4-1-1-0', cue: '4 sec down. Drop weight 20-30% from Day 1.' },
      { id: 'p5-arnold', name: 'Arnold Press', sets: 4, reps: '10-12', rest: '90 sec', restSec: 90, tempo: '3-0-2-0', cue: 'Full rotation. Hits all three delt heads.' },
      { id: 'p5-incline-fly', name: 'Incline Flyes', sets: 4, reps: '12-15', rest: '60 sec', restSec: 60, tempo: '3-1-1-0', cue: 'Cushions under back. Deep stretch, squeeze at top.' },
      { id: 'p5-lat-raise', name: 'Lateral Raises', sets: 4, reps: '15-18', rest: '60 sec', restSec: 60, tempo: '2-1-2-0', cue: '2 sec negative. Control the descent.' },
      { id: 'p5-squeeze', name: 'Dumbbell Squeeze Press', sets: 3, reps: '12', rest: '60 sec', restSec: 60, tempo: '2-1-2-0', cue: 'Press DBs together the entire time. Inner chest.' },
      { id: 'p5-diamond', name: 'Diamond Push-Ups', sets: 3, reps: 'to failure', rest: '60 sec', restSec: 60, tempo: '2-0-1-0', cue: 'True failure every set. Triceps + inner chest.' },
      { id: 'p5-21s', name: 'Lateral Raise 21s', sets: 2, reps: '21', rest: '60 sec', restSec: 60, tempo: 'Controlled', cue: '7 bottom half, 7 top half, 7 full ROM. Use 5-10 lbs. Brutal.' },
      { id: 'p5-neck-curl', name: 'Neck Curls', sets: 3, reps: '15-20', rest: '45 sec', restSec: 45, tempo: '2-1-2-0', cue: 'Same as Day 1. Light, controlled.' },
    ],
    finisher: '10 min steady bike, Zone 2.',
    notes: [
      'This is NOT a strength day. Drop weight 20-30% from Day 1. Chase the pump and time under tension.',
      'Arnold press is the best single shoulder exercise for aesthetics — hits front, side, and rear.',
      'Lateral raise 21s: will burn intensely. Use 5-10 lbs. These are a finisher, not a working set.',
      'Side delts again = 4 working sets + 2 brutal 21s sets. This frequency drives growth.',
    ],
  },
  {
    id: 'pull-hyp',
    index: 5,
    dayShort: 'Sat',
    dayLong: 'Saturday',
    title: 'Pull — Hypertrophy',
    subtitle: 'Muscle Growth',
    goal: 'Muscle growth. Chin-ups first, squeeze every rep.',
    duration: '55-60 min',
    color: '#6b8db5',
    colorClass: 'pull',
    muscles: 'Back, Biceps, Traps, Rear Delts',
    warmup: 'Dead hang 30 sec, arm swings, light rows ×10',
    exercises: [
      { id: 'p6-chinups', name: 'Chin-Ups (palms facing you)', sets: 4, reps: '8-12', rest: '90 sec', restSec: 90, tempo: '3-0-2-0', cue: '3 sec negative. Lats + biceps together. Can\'t hit 8? Do negatives (jump up, lower 4-5 sec).' },
      { id: 'p6-wide-row', name: 'Bent-Over Row (wide grip)', sets: 4, reps: '10-12', rest: '90 sec', restSec: 90, tempo: '3-1-1-0', cue: 'Elbows flared = upper back focus. 1 sec squeeze.' },
      { id: 'p6-single-row', name: 'Single-Arm Row (chest supported)', sets: 3, reps: '12 each', rest: '60 sec', restSec: 60, tempo: '2-1-1-0', cue: 'Lean on incline surface. Isolate lats.' },
      { id: 'p6-reverse-fly', name: 'Reverse Flyes', sets: 4, reps: '15-18', rest: '60 sec', restSec: 60, tempo: '2-1-1-0', cue: 'Pinch shoulder blades. Rear delt growth + posture.' },
      { id: 'p6-pullover', name: 'Dumbbell Pullover', sets: 3, reps: '15', rest: '60 sec', restSec: 60, tempo: '3-0-2-0', cue: 'Light, focus on lat stretch and squeeze.' },
      { id: 'p6-curl', name: 'Bicep Curl (full supination)', sets: 4, reps: '12-15', rest: '60 sec', restSec: 60, tempo: '2-0-2-0', cue: 'Rotate pinky outward at top. Full supination.' },
      { id: 'p6-wrist-curl', name: 'Wrist Curls (palms up)', sets: 3, reps: '15-20', rest: '45 sec', restSec: 45, tempo: '2-0-1-0', cue: 'Forearms on knees. Inner forearm mass.' },
      { id: 'p6-neck-ext', name: 'Neck Extensions', sets: 3, reps: '15-20', rest: '45 sec', restSec: 45, tempo: '2-1-2-0', cue: 'Light. Same form as Day 2.' },
    ],
    finisher: '10 min steady bike, Zone 2.',
    notes: [
      'Chin-ups and pull-ups together = the anchor of your back. Total weekly pull-up bar volume: 9+ sets.',
      "Wide-grip rows vs Day 2's close-grip rows hit different parts of the back. Both needed.",
      'Wrist curls build the meaty inner forearm. Combined with Day 2 reverse curls = full forearm.',
      'Total weekly neck volume: 12 sets across 4 days. Visible results in 8-12 weeks.',
    ],
  },
  {
    id: 'recovery',
    index: 6,
    dayShort: 'Sun',
    dayLong: 'Sunday',
    title: 'Active Recovery + Zone 2',
    subtitle: 'Recovery + Health',
    goal: 'Recovery, cardiovascular health, and maintenance work. Nothing to failure.',
    duration: '35-45 min',
    color: '#7a9473',
    colorClass: 'recovery',
    muscles: 'Cardio, Mobility, Grip, Core',
    warmup: 'No warm-up needed — the whole day is low intensity.',
    exercises: [
      { id: 'p7-zone2', name: 'Zone 2 Bike', sets: 1, reps: '30-40 min', rest: 'N/A', restSec: 0, tempo: 'Easy', cue: 'Conversational pace. You could talk in full sentences.' },
      { id: 'p7-dead-hangs', name: 'Dead Hangs', sets: 3, reps: '30-45 sec', rest: '30 sec', restSec: 30, tempo: 'Hold', cue: 'Pull-up bar. Grip strength, shoulder decompression, spine health.' },
      { id: 'p7-squat-hold', name: 'Deep Squat Hold', sets: 3, reps: '30-45 sec', rest: '30 sec', restSec: 30, tempo: 'Hold', cue: 'Push knees out, upright torso.' },
      { id: 'p7-hip9090', name: 'Hip 90/90 Switches', sets: 3, reps: '8 each side', rest: '30 sec', restSec: 30, tempo: 'Slow', cue: 'Huge for hip mobility. YouTube it if unfamiliar.' },
      { id: 'p7-pass-thru', name: 'Shoulder Pass-Throughs', sets: 3, reps: '10', rest: '30 sec', restSec: 30, tempo: 'Slow', cue: 'Towel or band. Opens chest, improves posture.' },
      { id: 'p7-dead-bug', name: 'Dead Bug', sets: 2, reps: '10 each side', rest: '30 sec', restSec: 30, tempo: 'Controlled', cue: 'Press lower back into floor. Core stability.' },
      { id: 'p7-neck', name: 'Neck Curls + Extensions', sets: 2, reps: '20 each', rest: '30 sec', restSec: 30, tempo: '2-1-2-0', cue: 'Light maintenance volume.' },
      { id: 'p7-foam-roll', name: 'Foam Roll / Stretch', sets: 1, reps: '10 min', rest: 'N/A', restSec: 0, tempo: 'Relaxed', cue: 'Quads, hip flexors, lats, pecs, hamstrings.' },
    ],
    notes: [
      "Zone 2 is the single best thing for long-term heart health. Don't skip this day.",
      'Total weekly Zone 2: ~80-100 min (10 min × 4 lifting days + 30-40 here). Aim for 150+ eventually.',
      'Dead hangs decompress the spine and build grip — compounds with pull-ups and chin-ups.',
      "If you feel wrecked, skip everything except the bike and stretching. Recovery > heroics.",
    ],
  },
];

export const looksmaxxingMuscles = [
  { rank: 1, muscle: 'Side Delts', reason: 'V-taper, shoulder width — biggest visual ROI', volume: '16-20 sets' },
  { rank: 2, muscle: 'Back (Lats + Upper)', reason: 'V-taper + posture. Pull-ups are the anchor now', volume: '18-20 sets' },
  { rank: 3, muscle: 'Arms (Biceps + Forearm)', reason: 'Most visible muscle in casual clothes', volume: '16 sets' },
  { rank: 4, muscle: 'Chest (esp. Upper)', reason: 'T-shirt fullness, front posture', volume: '14-16 sets' },
  { rank: 5, muscle: 'Legs', reason: 'Proportionality, hormonal stimulus', volume: '14 sets' },
  { rank: 6, muscle: 'Neck', reason: 'Frames face, jawline appearance, masculinity', volume: '12 sets' },
  { rank: 7, muscle: 'Core', reason: 'Visible abs at low BF%, hanging leg raises anchor', volume: '12 sets' },
  { rank: 8, muscle: 'Rear Delts', reason: '3D shoulder look + anti-slouch posture', volume: '8-10 sets' },
  { rank: 9, muscle: 'Traps', reason: 'Visual mass from every angle', volume: '6 direct + indirect' },
];

export const weeklyVolume = [
  { muscle: 'Side delts', sets: '~16-20 sets (4 days/week)', note: 'Your #1 aesthetic muscle — most frequency' },
  { muscle: 'Neck', sets: '~12 sets across 4 days', note: 'Visible results in 8-12 weeks' },
  { muscle: 'Back', sets: '~18-20 sets across 2 days', note: 'Pull-ups + chin-ups are now the anchors' },
  { muscle: 'Chest', sets: '~14-16 sets across 2 days', note: 'Flyes + floor press + squeeze press covers all angles' },
  { muscle: 'Traps', sets: '~6 direct + indirect', note: 'From rows and pulls' },
  { muscle: 'Arms', sets: '~16 sets across 2 days', note: 'Plus heavy indirect from rows and chin-ups' },
  { muscle: 'Forearms', sets: '~5 direct across 2 days', note: 'Both sides: extensors and flexors' },
  { muscle: 'Legs', sets: '~14 sets', note: 'Heavy unilateral work compensates for DB weight ceiling' },
  { muscle: 'Core', sets: '~12 sets across 3 days', note: 'Hanging leg raises are the anchor' },
  { muscle: 'Zone 2 cardio', sets: '~80-100 min/week', note: 'Build toward 150+ eventually' },
];

export const equipment = [
  '2× Adjustable Dumbbells (5–52.5 lbs each)',
  'Exercise Bike (for Zone 2 + HIIT)',
  'Tension-Mount Pull-Up Bar (anchors back + core training)',
];

export const recommendedAdds = [
  'Resistance bands ($15 — face pulls for posture + shoulder health)',
  'Towel / belt (for backpack loaded pull-ups as you progress)',
];

export const hacks = [
  'Stack couch cushions or folded towels for incline pressing (30° angle)',
  'Backpack + books/plates = weighted pull-ups and chin-ups once bodyweight feels easy',
];

export const progressionRules = [
  { phase: '1. Add Reps', rule: 'Hit top of rep range on ALL sets → add reps next session', example: 'Floor press 5×5 @ 45 lbs → try 5×6 next week' },
  { phase: '2. Add Weight', rule: 'Hit top of rep range + extra reps → bump weight', example: 'OHP 4×8 @ 35 → move to 37.5 lbs, reset to 4×6' },
  { phase: '3. Slow Tempo', rule: 'Maxed at 52.5? Increase eccentric to 4-5 sec', example: 'Floor press 52.5 × 5 → 52.5 × 5 with 5s negatives' },
  { phase: '4. Add Pauses', rule: 'After tempo: add 2-3 sec pause at hardest point', example: 'Bulgarian split squat with 3s pause at bottom' },
  { phase: '5. Add Sets', rule: 'After tempo + pauses: add 1 set per exercise', example: 'Rows go from 5×5 to 6×5' },
  { phase: '6. 1.5 Reps', rule: 'Full rep + half rep = 1 rep. Doubles time under tension', example: 'Goblet squat: down, halfway up, back down, all the way up = 1' },
  { phase: '7. Drop Sets', rule: 'After failure: reduce weight, continue immediately', example: 'Lateral raise 25×12, immediately 15×10, then 10×8' },
  { phase: '8. Loaded Pull-Ups', rule: 'Bodyweight 5×5 clean → add weight (backpack / DB between feet)', example: 'Pull-ups 5×5 BW → add 10 lb backpack, reset to 5×3' },
];

export const deloadProtocol = [
  'Cut all weights by 40-50%. Keep reps and exercises the same.',
  'Replace HIIT with Zone 2 cardio for the week.',
  'This is NOT laziness. Muscles grow during recovery, not during the workout.',
  "After deload: you'll typically come back and hit PRs the following week.",
];

export const cardioProgression = [
  { weeks: 'Weeks 1-4', plan: 'HIIT: 6 rounds (30s/60s). Zone 2: 20 min on Day 7. 10 min post-lifting.' },
  { weeks: 'Weeks 5-8', plan: 'HIIT: 8 rounds. Zone 2: 30 min on Day 7. 10 min post-lifting.' },
  { weeks: 'Weeks 9-12', plan: 'HIIT: 8 rounds (30s/45s rest). Zone 2: 35-40 min on Day 7. Consider adding 15 min morning walks.' },
  { weeks: 'Weeks 13+', plan: 'HIIT: 10 rounds OR reduce rest to 30s. Zone 2: 40 min. Walk daily.' },
];

export const nutrition = [
  { label: 'Protein', value: '0.8–1g per pound of bodyweight. Non-negotiable for muscle growth.' },
  { label: 'Gaining size', value: 'Eat at maintenance + 200-300 cal surplus. Lean bulk, not dirty bulk.' },
  { label: 'Leaning out', value: 'Maintenance minus 300-500 cal. Keep protein high to preserve muscle.' },
  { label: 'Creatine', value: '5g monohydrate daily. Cheapest, most proven supplement. Take forever.' },
  { label: 'Sleep', value: '7-9 hours. More important than any supplement. Growth hormone peaks during deep sleep.' },
  { label: 'Water', value: 'Half your bodyweight (lbs) in ounces. More on training days.' },
];

export const getDayByIndex = (idx: number): Day => program[idx];
export const getDayById = (id: DayType): Day | undefined => program.find(d => d.id === id);

// Today is index 0 = Monday, 6 = Sunday
export const getTodayIndex = (): number => {
  const jsDay = new Date().getDay(); // 0 = Sun, 1 = Mon ... 6 = Sat
  return jsDay === 0 ? 6 : jsDay - 1;
};
