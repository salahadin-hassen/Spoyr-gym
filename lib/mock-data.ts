import type {
  ActivityPoint,
  DietPlan,
  KpiMetric,
  Program,
  ScheduledSession,
  Testimonial,
  Trainer,
  UserProfile,
  WeeklyProgress,
  WorkoutHighlight,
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
  },
  {
    id: "veg",
    title: "Vegetables only",
    description: "Greens, chickpeas and sweet potato.",
    day: 2,
    image: "/images/bowl-veg.webp",
    imageAlt: "Salad bowl with avocado, chickpeas, tomatoes and greens",
  },
  {
    id: "mixed",
    title: "Fruit and veg",
    description: "Stone fruit with your usual greens.",
    day: 3,
    image: "/images/bowl-fruit.webp",
    imageAlt: "Bowl of apricots, apples and plums",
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
