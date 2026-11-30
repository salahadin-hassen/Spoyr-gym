/**
 * Templates remount on every navigation, so the entrance animation replays
 * when moving between dashboard pages. Each page staggers its own sections.
 */
export default function DashboardTemplate({ children }: { children: React.ReactNode }) {
  return <div className="animate-fade">{children}</div>;
}
