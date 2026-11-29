/**
 * Domain types for PULSE+. These describe what the UI needs, not what any
 * one vendor returns. Adapters in /lib/services map vendor payloads onto them.
 */

export type MetricKey = "calories" | "heartRate" | "steps" | "sleep";

export interface KpiMetric {
  key: MetricKey;
  label: string;
  value: number;
  unit: string;
  /** Fraction digits shown for `value`. */
  decimals: number;
  /** Optional daily goal; used by the steps ring. */
  goal?: number;
  /** Recent samples for the mini visualisation, oldest first. */
  samples: number[];
}

export interface ActivityPoint {
  label: string;
  /** Share of the activity goal met in this period, 0–100. */
  percent: number;
  /** Top speed recorded in the period. */
  peakSpeedKmh: number;
}

export type ActivityRange = "weekly" | "monthly";

export interface WorkoutHighlight {
  title: string;
  todayKm: number;
  totalKm: number;
  image: string;
  imageAlt: string;
}

export interface DietPlan {
  id: string;
  title: string;
  description: string;
  day: number;
  image: string;
  imageAlt: string;
}

export interface UserProfile {
  firstName: string;
  fullName: string;
  handle: string;
  avatar: string;
  weightKg: number;
  heightCm: number;
  age: number;
}

export type DayStatus = "completed" | "missed";

/** ISO date (YYYY-MM-DD) → status of the planned session on that day. */
export type TrainingLog = Record<string, DayStatus>;

export interface ScheduledSession {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  start: string; // ISO date
  end: string; // ISO date
  image: string;
  imageAlt: string;
}

export interface DashboardData {
  profile: UserProfile;
  kpis: KpiMetric[];
  activity: Record<ActivityRange, ActivityPoint[]>;
  workout: WorkoutHighlight;
  diet: DietPlan[];
  trainingLog: TrainingLog;
  scheduled: ScheduledSession[];
}

/* Landing page content ---------------------------------------------------- */

export interface WeeklyProgress {
  percent: number;
  workouts: { done: number; planned: number };
  caloriesBurned: number;
  activeDays: number;
  hoursTrained: number;
}

export interface Trainer {
  name: string;
  role: string;
  photo: string;
}

export interface Program {
  id: string;
  title: string;
  summary: string;
  weeks: number;
  sessionsPerWeek: number;
  level: string;
  image: string;
  imageAlt: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  name: string;
  detail: string;
  avatar: string;
}
