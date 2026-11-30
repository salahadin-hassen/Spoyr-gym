import "server-only";
import * as mock from "@/lib/mock-data";
import { addDays, toIsoDate } from "@/lib/date";
import type { DashboardData, ScheduledSession, TrainingLog } from "@/lib/types";

/**
 * The single seam between the UI and wherever health data comes from.
 *
 * To connect a real wearable or health platform, implement `HealthDataSource`
 * (for example by calling your API or a vendor SDK) and return it from
 * `getHealthDataSource()`. Components only ever see `DashboardData`.
 */
export interface HealthDataSource {
  getDashboard(today: Date): Promise<DashboardData>;
}

class MockHealthDataSource implements HealthDataSource {
  async getDashboard(today: Date): Promise<DashboardData> {
    const trainingLog: TrainingLog = {};
    for (const { offset, status } of mock.trainingLogOffsets) {
      trainingLog[toIsoDate(addDays(today, offset))] = status;
    }

    const scheduled: ScheduledSession[] = mock.scheduledTemplates.map(
      ({ startOffset, lengthDays, ...session }) => ({
        ...session,
        start: toIsoDate(addDays(today, startOffset)),
        end: toIsoDate(addDays(today, startOffset + lengthDays)),
      }),
    );

    const workouts = mock.workoutTemplates.map(({ offset, ...w }) => ({
      ...w,
      date: toIsoDate(addDays(today, offset)),
    }));

    return {
      profile: mock.profile,
      kpis: mock.kpis,
      activity: { monthly: mock.activityMonthly, weekly: mock.activityWeekly },
      workout: mock.workout,
      diet: mock.diet,
      trainingLog,
      scheduled,
      workouts,
      heartZones: mock.heartZones,
      notifications: mock.notifications,
      devices: mock.devices,
      records: mock.records,
    };
  }
}

export function getHealthDataSource(): HealthDataSource {
  // e.g. if (process.env.HEALTH_API_URL) return new HttpHealthDataSource(process.env.HEALTH_API_URL)
  return new MockHealthDataSource();
}

export async function getDashboardData(today = new Date()): Promise<DashboardData> {
  return getHealthDataSource().getDashboard(today);
}
