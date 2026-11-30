import type {
  ActivityPoint,
  Device,
  DietPlan,
  HeartZone,
  Notification,
  PersonalRecord,
  KpiMetric,
  Program,
  ScheduledSession,
  Testimonial,
  Trainer,
  UserProfile,
  WeeklyProgress,
  WorkoutHighlight,
  WorkoutLogEntry,
} from "./types";

/**
 * Static demo data. The service layer (lib/services/health.ts) reads from
 * here today. Replace the source in that file, not in the components.
 */

export const profile: UserProfile = {
  firstName: "Maya",
  fullName: "Maya Okafor",
  handle: "@mayaruns",
  avatar: "/images/src/face-1.jpg",
  memberSince: "2025-03-14",
  weightKg: 62,
  heightCm: 171,
  age: 29,
};

export const kpis: KpiMetric[] = [
  {
    key: "calories",
    label: "Calories",
    value: 1428,
    unit: "kcal",
    decimals: 0,
    samples: [42, 70, 55, 88, 64, 96, 50, 78, 60, 84, 46, 72, 58],
  },
  {
    key: "heartRate",
    label: "Heart rate",
    value: 104,
    unit: "bpm",
    decimals: 0,
    samples: [72, 74, 71, 104, 66, 78, 73, 75, 72, 98, 64, 76, 73],
  },
  {
    key: "steps",
    label: "Steps",
    value: 9886,
    unit: "steps",
    decimals: 0,
    goal: 12000,
    samples: [],
  },
  {
    key: "sleep",
    label: "Sleep",
    value: 8.5,
    unit: "hrs",
    decimals: 1,
    samples: [60, 82, 48, 92, 70, 54, 86, 66, 94, 58, 76, 50, 80],
  },
];

export const activityMonthly: ActivityPoint[] = [
  { label: "Jan", percent: 22, peakSpeedKmh: 14 },
  { label: "Feb", percent: 38, peakSpeedKmh: 16 },
  { label: "Mar", percent: 31, peakSpeedKmh: 15 },
  { label: "Apr", percent: 52, peakSpeedKmh: 18 },
  { label: "May", percent: 45, peakSpeedKmh: 17 },
  { label: "Jun", percent: 61, peakSpeedKmh: 20 },
  { label: "Jul", percent: 84, peakSpeedKmh: 24 },
  { label: "Aug", percent: 63, peakSpeedKmh: 21 },
  { label: "Sep", percent: 78, peakSpeedKmh: 22 },
  { label: "Oct", percent: 70, peakSpeedKmh: 21 },
];

export const activityWeekly: ActivityPoint[] = [
  { label: "Mon", percent: 46, peakSpeedKmh: 17 },
  { label: "Tue", percent: 62, peakSpeedKmh: 19 },
  { label: "Wed", percent: 38, peakSpeedKmh: 15 },
  { label: "Thu", percent: 81, peakSpeedKmh: 23 },
  { label: "Fri", percent: 57, peakSpeedKmh: 18 },
  { label: "Sat", percent: 74, peakSpeedKmh: 21 },
  { label: "Sun", percent: 33, peakSpeedKmh: 14 },
];

export const workout: WorkoutHighlight = {
  title: "Running with resistance band",
  todayKm: 12,
  totalKm: 428,
  image: "/images/workout-runner.webp",
  imageAlt: "Runner mid-stride in a white vest and grey shorts",
};

export const diet: DietPlan[] = [
  {
    id: "fruit",
    title: "Fruits only",
    description: "Berries and yoghurt, light on the gut.",
    day: 1,
    image: "/images/bowl-berries.webp",
    imageAlt: "Bowl of fresh blueberries",
    kcalTarget: 1850,
    macros: [
      { key: "protein", label: "Protein", grams: 74, target: 95 },
      { key: "carbs", label: "Carbs", grams: 248, target: 230 },
      { key: "fat", label: "Fat", grams: 46, target: 60 },
    ],
    meals: [
      { id: "f1", time: "07:30", name: "Greek yoghurt, blueberries and honey", kcal: 380 },
      { id: "f2", time: "10:30", name: "Banana and a handful of almonds", kcal: 260 },
      { id: "f3", time: "13:00", name: "Mango, pineapple and cottage cheese", kcal: 520 },
      { id: "f4", time: "19:00", name: "Baked apple with oats and cinnamon", kcal: 610 },
    ],
  },
  {
    id: "veg",
    title: "Vegetables only",
    description: "Greens, chickpeas and sweet potato.",
    day: 2,
    image: "/images/bowl-veg.webp",
    imageAlt: "Salad bowl with avocado, chickpeas, tomatoes and greens",
    kcalTarget: 2050,
    macros: [
      { key: "protein", label: "Protein", grams: 92, target: 95 },
      { key: "carbs", label: "Carbs", grams: 214, target: 230 },
      { key: "fat", label: "Fat", grams: 71, target: 70 },
    ],
    meals: [
      { id: "v1", time: "07:30", name: "Spinach and mushroom omelette", kcal: 420 },
      { id: "v2", time: "12:30", name: "Chickpea, avocado and sweet potato bowl", kcal: 640 },
      { id: "v3", time: "16:00", name: "Hummus with carrot and cucumber", kcal: 240 },
      { id: "v4", time: "19:30", name: "Lentil and roasted vegetable stew", kcal: 690 },
    ],
  },
  {
    id: "mixed",
    title: "Fruit and veg",
    description: "Stone fruit with your usual greens.",
    day: 3,
    image: "/images/bowl-fruit.webp",
    imageAlt: "Bowl of apricots, apples and plums",
    kcalTarget: 2200,
    macros: [
      { key: "protein", label: "Protein", grams: 104, target: 110 },
      { key: "carbs", label: "Carbs", grams: 252, target: 260 },
      { key: "fat", label: "Fat", grams: 64, target: 70 },
    ],
    meals: [
      { id: "m1", time: "07:00", name: "Porridge with apricots and walnuts", kcal: 480 },
      { id: "m2", time: "12:30", name: "Chicken, quinoa and roasted veg", kcal: 690 },
      { id: "m3", time: "16:00", name: "Apple slices with peanut butter", kcal: 280 },
      { id: "m4", time: "19:30", name: "Salmon, greens and plum salsa", kcal: 720 },
    ],
  },
];

/** Relative offsets (days from today) keep the calendar meaningful on any date. */
export const trainingLogOffsets: { offset: number; status: "completed" | "missed" }[] = [
  { offset: -12, status: "completed" },
  { offset: -10, status: "completed" },
  { offset: -8, status: "missed" },
  { offset: -6, status: "completed" },
  { offset: -4, status: "completed" },
  { offset: -2, status: "missed" },
  { offset: -1, status: "completed" },
];

export const scheduledTemplates: (Omit<ScheduledSession, "start" | "end"> & {
  startOffset: number;
  lengthDays: number;
})[] = [
  {
    id: "s1",
    tag: "Strength",
    title: "Resistance band circuit",
    subtitle: "Full-body, 40 minutes",
    startOffset: 1,
    lengthDays: 4,
    coach: "Daniel Reyes",
    spotsLeft: 6,
    image: "/images/src/class-bands.jpg",
    imageAlt: "Group class working with resistance bands",
  },
  {
    id: "s2",
    tag: "Cardio",
    title: "Interval run club",
    subtitle: "6 × 400 m at 5K pace",
    startOffset: 3,
    lengthDays: 3,
    coach: "Amara Lewis",
    spotsLeft: 2,
    image: "/images/src/class-lunge.jpg",
    imageAlt: "Indoor class doing lunges",
  },
  {
    id: "s3",
    tag: "Mobility",
    title: "Dumbbell flow",
    subtitle: "Shoulders and hips, 30 minutes",
    startOffset: 6,
    lengthDays: 2,
    coach: "Daniel Reyes",
    spotsLeft: 9,
    image: "/images/src/class-dumbbell.jpg",
    imageAlt: "Women training with light dumbbells in a studio",
  },
];

/* Landing ------------------------------------------------------------------ */

export const weeklyProgress: WeeklyProgress = {
  percent: 78,
  workouts: { done: 5, planned: 6 },
  caloriesBurned: 2450,
  activeDays: 6,
  hoursTrained: 4.8,
};

export const trainer: Trainer = {
  name: "Daniel Reyes",
  role: "Strength coach",
  photo: "/images/src/trainer.jpg",
};

export const memberAvatars = [
  "/images/src/face-2.jpg",
  "/images/src/face-3.jpg",
  "/images/src/face-4.jpg",
  "/images/src/face-1.jpg",
];

export const programs: Program[] = [
  {
    id: "strength",
    title: "Strength foundations",
    summary: "Learn the big lifts with a coach checking your form on video every week.",
    weeks: 8,
    sessionsPerWeek: 3,
    level: "Beginner",
    image: "/images/src/program-strength.jpg",
    imageAlt: "Two athletes lifting barbells in a gym",
  },
  {
    id: "run",
    title: "First half marathon",
    summary: "Build from 5 km to 21.1 km with paces set from your own heart-rate zones.",
    weeks: 12,
    sessionsPerWeek: 4,
    level: "Intermediate",
    image: "/images/src/program-run.jpg",
    imageAlt: "Group of runners training outdoors",
  },
  {
    id: "mobility",
    title: "Move better",
    summary: "Short daily mobility work for desk-bound backs, hips and shoulders.",
    weeks: 6,
    sessionsPerWeek: 5,
    level: "All levels",
    image: "/images/src/program-mobility.jpg",
    imageAlt: "Woman in a running pose against a white wall",
  },
];

export const testimonials: Testimonial[] = [
  {
    id: "t1",
    quote:
      "I'd tried three apps before this. PULSE+ is the first one where my coach actually saw I'd slept badly and moved my long run.",
    name: "Priya N.",
    detail: "Ran her first half marathon in 2:04",
    avatar: "/images/src/face-2.jpg",
  },
  {
    id: "t2",
    quote:
      "The weekly progress card keeps me honest. Five out of six sessions feels a lot better when you can see it.",
    name: "Marcus T.",
    detail: "Strength foundations, week 7",
    avatar: "/images/src/face-3.jpg",
  },
  {
    id: "t3",
    quote:
      "My watch, my scale and my meal plan finally live in one place. I check the dashboard every morning with coffee.",
    name: "Hannah L.",
    detail: "Member since March",
    avatar: "/images/src/face-1.jpg",
  },
];

/* Dashboard detail pages --------------------------------------------------- */

/** Day offsets match the "completed" entries in trainingLogOffsets, plus today's run. */
export const workoutTemplates: (Omit<WorkoutLogEntry, "date"> & { offset: number })[] = [
  { id: "w0", offset: 0, type: "run", title: "Resistance band run", durationMin: 64, distanceKm: 12, avgHr: 148, kcal: 742, note: "Kept the band on for the first 3 km. Legs felt fresh." },
  { id: "w1", offset: -1, type: "strength", title: "Lower body strength", durationMin: 48, avgHr: 122, kcal: 386, note: "Deadlift 3 × 5 at 70 kg. Coach asked for a slower lowering phase." },
  { id: "w2", offset: -4, type: "run", title: "Tempo run", durationMin: 41, distanceKm: 8.2, avgHr: 162, kcal: 498, note: "Two 10-minute blocks at threshold pace." },
  { id: "w3", offset: -6, type: "mobility", title: "Hips and shoulders flow", durationMin: 30, avgHr: 96, kcal: 118, note: "Tight left hip, eased off by the end." },
  { id: "w4", offset: -10, type: "run", title: "Long easy run", durationMin: 92, distanceKm: 15.6, avgHr: 139, kcal: 1012, note: "Conversational pace throughout. New longest run this block." },
  { id: "w5", offset: -12, type: "strength", title: "Upper body and core", durationMin: 45, avgHr: 118, kcal: 342, note: "Added a third set of pull-ups." },
];

export const heartZones: HeartZone[] = [
  { zone: 1, label: "Recovery", range: "< 114 bpm", minutes: 46 },
  { zone: 2, label: "Endurance", range: "114–133 bpm", minutes: 128 },
  { zone: 3, label: "Tempo", range: "134–152 bpm", minutes: 74 },
  { zone: 4, label: "Threshold", range: "153–171 bpm", minutes: 38 },
  { zone: 5, label: "Maximum", range: "> 171 bpm", minutes: 9 },
];

export const notifications: Notification[] = [
  { id: "n1", title: "Daniel left a note on your tempo run", body: "Great pacing. Hold the same effort on Thursday.", ago: "12 min ago", href: "/dashboard/activity" },
  { id: "n2", title: "Resistance band circuit starts tomorrow", body: "Bring a light band. The session runs for 40 minutes.", ago: "2 h ago", href: "/dashboard/schedule" },
  { id: "n3", title: "You hit 5 of 6 sessions last week", body: "One more session this week to reach your goal.", ago: "Yesterday", href: "/dashboard/profile" },
];

export const devices: Device[] = [
  { id: "watch", name: "Running watch", detail: "Heart rate, GPS, sleep", connected: true },
  { id: "scale", name: "Smart scale", detail: "Weight and body composition", connected: true },
  { id: "phone", name: "Phone health app", detail: "Steps and active minutes", connected: false },
];

export const records: PersonalRecord[] = [
  { id: "r1", label: "5 km", value: "24:12", date: "2026-10-18" },
  { id: "r2", label: "10 km", value: "51:40", date: "2026-09-27" },
  { id: "r3", label: "Longest run", value: "15.6 km", date: "2026-11-19" },
  { id: "r4", label: "Deadlift", value: "80 kg", date: "2026-11-02" },
];
