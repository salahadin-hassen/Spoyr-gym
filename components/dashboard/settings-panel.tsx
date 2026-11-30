"use client";

import { Loader2, Scale, Smartphone, Watch, type LucideIcon } from "lucide-react";
import { useEffect, useState } from "react";
import { Segmented } from "@/components/ui/segmented";
import { Switch } from "@/components/ui/switch";
import { ThemeSwitch } from "@/components/ui/theme";
import { useToast } from "@/components/ui/toast";
import { usePreference } from "@/lib/use-preference";
import type { Device } from "@/lib/types";
import { cn } from "@/lib/utils";

const CONNECT_DELAY_MS = 1200;
const deviceIcon: Record<string, LucideIcon> = { watch: Watch, scale: Scale, phone: Smartphone };

const notificationPrefs = [
  { key: "class-reminders", label: "Class reminders", detail: "An hour before a booked class starts." },
  { key: "coach-messages", label: "Coach messages", detail: "When your coach comments on a workout." },
  { key: "weekly-summary", label: "Weekly summary", detail: "Sunday evening recap of your week." },
] as const;

function Row({ title, detail, children }: { title: string; detail: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-3 py-4 first:pt-0 last:pb-0">
      <div className="min-w-0 flex-1 basis-48">
        <h3 className="font-medium text-ink">{title}</h3>
        <p className="text-caption text-ink-2">{detail}</p>
      </div>
      {children}
    </div>
  );
}

export function SettingsPanel({ devices }: { devices: Device[] }) {
  const toast = useToast();
  const [motion, setMotion] = usePreference<"system" | "off">("motion", "system");
  const [units, setUnits] = usePreference<"metric" | "imperial">("units", "metric");
  const [notify, setNotify] = usePreference<Record<string, boolean>>("notify", {
    "class-reminders": true,
    "coach-messages": true,
    "weekly-summary": false,
  });
  const [linked, setLinked] = usePreference<Record<string, boolean>>(
    "devices",
    Object.fromEntries(devices.map((d) => [d.id, d.connected])),
  );
  const [pending, setPending] = useState<string | null>(null);

  // Mirror the animation preference onto <html> (CSS in globals.css)
  useEffect(() => {
    if (motion === "off") document.documentElement.dataset.motion = "off";
    else delete document.documentElement.dataset.motion;
  }, [motion]);

  function toggleDevice(d: Device) {
    if (linked[d.id]) {
      setLinked((l) => ({ ...l, [d.id]: false }));
      toast(`${d.name} disconnected`, "info");
      return;
    }
    setPending(d.id);
    setTimeout(() => {
      setLinked((l) => ({ ...l, [d.id]: true }));
      setPending(null);
      toast(`${d.name} connected. First sync takes about a minute.`);
    }, CONNECT_DELAY_MS);
  }

  function resetDemo() {
    try {
      Object.keys(localStorage)
        .filter((k) => k.startsWith("pulse-pref:"))
        .forEach((k) => localStorage.removeItem(k));
    } catch {
      /* storage unavailable */
    }
    window.dispatchEvent(new Event("pulse-preference"));
    toast("Demo data reset", "info");
  }

  return (
    <div className="stagger grid items-start gap-4 lg:grid-cols-2">
      <section aria-labelledby="appearance-title" className="dash-card divide-y divide-hairline p-5">
        <h2 id="appearance-title" className="pb-4 text-lg font-semibold text-ink">
          Appearance
        </h2>
        <Row title="Theme" detail="Light or dark glass. Saved on this device.">
          <ThemeSwitch orientation="horizontal" />
        </Row>
        <Row title="Animations" detail="Turn off motion if it's distracting. Follows your system by default.">
          <Segmented
            label="Animations"
            size="sm"
            value={motion}
            onChange={(v) => {
              setMotion(v);
              toast(v === "off" ? "Animations turned off" : "Animations follow your system", "info");
            }}
            options={[
              { value: "system", label: "System" },
              { value: "off", label: "Off" },
            ]}
          />
        </Row>
        <Row title="Units" detail="Used for weight, height and distance.">
          <Segmented
            label="Units"
            size="sm"
            value={units}
            onChange={(v) => {
              setUnits(v);
              toast(v === "metric" ? "Showing kilograms and centimetres" : "Showing pounds, feet and inches", "info");
            }}
            options={[
              { value: "metric", label: "Metric" },
              { value: "imperial", label: "Imperial" },
            ]}
          />
        </Row>
      </section>

      <section aria-labelledby="notify-title" className="dash-card divide-y divide-hairline p-5">
        <h2 id="notify-title" className="pb-4 text-lg font-semibold text-ink">
          Notifications
        </h2>
        {notificationPrefs.map((n) => (
          <Row key={n.key} title={n.label} detail={n.detail}>
            <Switch
              label={n.label}
              checked={!!notify[n.key]}
              onChange={(on) => {
                setNotify((p) => ({ ...p, [n.key]: on }));
                toast(`${n.label} ${on ? "on" : "off"}`, "info");
              }}
            />
          </Row>
        ))}
      </section>

      <section aria-labelledby="devices-title" className="dash-card p-5 lg:col-span-2">
        <header className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 id="devices-title" className="text-lg font-semibold text-ink">
            Connected devices
          </h2>
          <p className="text-caption text-ink-2">
            {Object.values(linked).filter(Boolean).length} of {devices.length} connected
          </p>
        </header>
        <ul className="stagger mt-4 grid gap-3 md:grid-cols-3">
          {devices.map((d) => {
            const Icon = deviceIcon[d.id] ?? Watch;
            const on = !!linked[d.id];
            const busy = pending === d.id;
            return (
              <li
                key={d.id}
                className={cn(
                  "flex flex-col gap-4 rounded-tile border p-4 transition-[border-color,background-color] duration-300",
                  on ? "border-steps/50 bg-steps/5" : "border-hairline",
                )}
              >
                <div className="flex items-start gap-3">
                  <span
                    className={cn(
                      "grid size-10 shrink-0 place-items-center rounded-full transition-colors duration-300",
                      on ? "bg-fill-green text-white" : "bg-hairline text-ink-2",
                    )}
                  >
                    <Icon aria-hidden className="size-5" />
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-medium text-ink">{d.name}</h3>
                    <p className="text-caption text-ink-2">{d.detail}</p>
                  </div>
                </div>
                <div className="mt-auto flex items-center justify-between">
                  <span className="flex items-center gap-1.5 text-caption text-ink-2" aria-live="polite">
                    <span
                      aria-hidden
                      className={cn("size-2 rounded-full", on ? "bg-steps" : "bg-ink-3", busy && "animate-pulse bg-orange")}
                    />
                    {busy ? "Connecting…" : on ? "Syncing" : "Not connected"}
                  </span>
                  <button
                    type="button"
                    disabled={busy}
                    onClick={() => toggleDevice(d)}
                    className={cn(
                      "press flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-sm font-semibold transition-colors duration-200 disabled:opacity-70",
                      on
                        ? "border border-hairline text-ink hover:bg-hairline"
                        : "bg-orange-ink text-white shadow-orange hover:brightness-110",
                    )}
                  >
                    {busy && <Loader2 aria-hidden className="size-4 animate-spin" />}
                    {on ? "Disconnect" : busy ? "Connecting" : "Connect"}
                  </button>
                </div>
              </li>
            );
          })}
        </ul>
      </section>

      <section aria-labelledby="data-title" className="dash-card flex flex-wrap items-center justify-between gap-4 p-5 lg:col-span-2">
        <div>
          <h2 id="data-title" className="font-semibold text-ink">
            Demo data
          </h2>
          <p className="text-caption text-ink-2">
            Bookings, meals, water, goals and preferences are stored in this browser only.
          </p>
        </div>
        <button
          type="button"
          onClick={resetDemo}
          className="press rounded-full border border-hairline px-4 py-2 text-sm font-medium text-ink transition-colors hover:bg-hairline"
        >
          Reset demo data
        </button>
      </section>
    </div>
  );
}
