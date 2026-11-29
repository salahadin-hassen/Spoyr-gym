import type { Metadata } from "next";
import { PageHeader } from "@/components/dashboard/page-header";
import { ThemeSwitch } from "@/components/ui/theme";

export const metadata: Metadata = { title: "Settings" };

export default function SettingsPage() {
  return (
    <div className="flex flex-col gap-6 p-4 sm:p-window">
      <PageHeader title="Settings" subtitle="Appearance and connected data." />
      <section aria-labelledby="appearance" className="dash-card max-w-xl p-5">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h2 id="appearance" className="font-semibold text-ink">
              Appearance
            </h2>
            <p className="mt-1 text-sm text-ink-2">Light or dark glass. Saved on this device.</p>
          </div>
          <ThemeSwitch orientation="horizontal" />
        </div>
      </section>
      <section aria-labelledby="sources" className="dash-card max-w-xl p-5">
        <h2 id="sources" className="font-semibold text-ink">
          Data sources
        </h2>
        <p className="mt-1 text-sm text-ink-2">
          You&rsquo;re viewing demo data. Connect a watch or health app to replace it with your own
          readings.
        </p>
      </section>
    </div>
  );
}
