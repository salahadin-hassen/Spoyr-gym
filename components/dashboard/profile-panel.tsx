"use client";

import * as Dropdown from "@radix-ui/react-dropdown-menu";
import { ChevronDown, MoreHorizontal } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { UserProfile } from "@/lib/types";
import { usePreference } from "@/lib/use-preference";
import { cn } from "@/lib/utils";

const menuItem =
  "block cursor-pointer rounded-chip px-3 py-2 outline-none data-[highlighted]:bg-orange-soft";

export function ProfileHeader({ profile }: { profile: UserProfile }) {
  return (
    <div className="flex items-center gap-3">
      <Image
        src={profile.avatar}
        alt=""
        width={48}
        height={48}
        className="size-12 shrink-0 rounded-full object-cover ring-2 ring-orange"
      />
      <div className="min-w-0 flex-1">
        <p className="flex items-center gap-1 font-semibold text-on-panel">
          {profile.fullName}
          <ChevronDown aria-hidden className="size-4 text-on-panel-2" />
        </p>
        <p className="text-caption text-on-panel-2">{profile.handle}</p>
      </div>
      <Dropdown.Root>
        <Dropdown.Trigger
          aria-label="Profile options"
          className="grid size-10 place-items-center rounded-full bg-white/10 text-on-panel transition-colors hover:bg-white/20"
        >
          <MoreHorizontal aria-hidden className="size-5" />
        </Dropdown.Trigger>
        <Dropdown.Portal>
          <Dropdown.Content
            align="end"
            sideOffset={6}
            className="theme-dash z-50 min-w-[10rem] rounded-tile border border-hairline bg-card p-1 text-sm text-ink shadow-card-hover backdrop-blur-window"
          >
            <Dropdown.Item asChild className={menuItem}>
              <Link href="/dashboard/profile">View profile</Link>
            </Dropdown.Item>
            <Dropdown.Item asChild className={menuItem}>
              <Link href="/dashboard/settings">Settings</Link>
            </Dropdown.Item>
            <Dropdown.Item asChild className={menuItem}>
              <Link href="/">Sign out</Link>
            </Dropdown.Item>
          </Dropdown.Content>
        </Dropdown.Portal>
      </Dropdown.Root>
    </div>
  );
}

const KG_PER_LB = 0.45359237;
const CM_PER_IN = 2.54;

/** Reads the same on-device values the Profile page edits. */
export function BodyStats({ profile }: { profile: UserProfile }) {
  const [units] = usePreference<"metric" | "imperial">("units", "metric");
  const [body] = usePreference("body", {
    weightKg: profile.weightKg,
    heightCm: profile.heightCm,
    age: profile.age,
  });
  const inches = Math.round(body.heightCm / CM_PER_IN);
  const stats = [
    {
      label: "Weight",
      value: units === "metric" ? `${body.weightKg} kg` : `${Math.round(body.weightKg / KG_PER_LB)} lb`,
    },
    {
      label: "Height",
      value: units === "metric" ? `${body.heightCm} cm` : `${Math.floor(inches / 12)}′${inches % 12}″`,
    },
    { label: "Age", value: `${body.age} yrs` },
  ];
  return (
    <dl className="grid grid-cols-3 rounded-tile bg-tile py-4">
      {stats.map((s, i) => (
        <div
          key={s.label}
          className={cn("flex flex-col-reverse text-center", i > 0 && "border-l border-white/10")}
        >
          <dt className="text-caption text-on-panel-2">{s.label}</dt>
          <dd className="font-display text-lg font-bold text-on-panel">{s.value}</dd>
        </div>
      ))}
    </dl>
  );
}
