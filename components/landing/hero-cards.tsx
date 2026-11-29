"use client";

import { m, useReducedMotion } from "framer-motion";
import { MessageCircle, Phone, Plus, Video } from "lucide-react";
import Image from "next/image";
import { IconButton } from "@/components/ui/button";
import type { Trainer, WeeklyProgress } from "@/lib/types";
import { cn, formatNumber } from "@/lib/utils";

const EASE = [0.22, 1, 0.36, 1] as const;
const BASE_DELAY_S = 0.6;
const STAGGER_S = 0.08;

function useCardMotion(index: number) {
  const reduce = useReducedMotion();
  return {
    initial: reduce ? false : { opacity: 0, y: 28 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.7, ease: EASE, delay: BASE_DELAY_S + index * STAGGER_S },
  } as const;
}

export function MembersCard({
  count,
  avatars,
  index,
}: {
  count: number;
  avatars: string[];
  index: number;
}) {
  const motionProps = useCardMotion(index);
  const shown = `${Math.round(count / 1000)}K+`;
  return (
    <m.div
      {...motionProps}
      className="glass-blue flex items-center justify-between gap-5 rounded-card p-card xl:w-fit"
    >
      <div>
        <p className="font-display text-stat-lg font-bold tabular text-white">{shown}</p>
        <p className="mt-1 whitespace-nowrap text-sm text-on-blue-2">Active members</p>
      </div>
      <div className="flex -space-x-3">
        {avatars.map((src) => (
          <Image
            key={src}
            src={src}
            alt=""
            width={40}
            height={40}
            className="size-10 shrink-0 rounded-full object-cover ring-2 ring-blue-600"
          />
        ))}
        <span
          role="img"
          aria-label={`and ${formatNumber(count - avatars.length)} more`}
          className="grid size-10 shrink-0 place-items-center rounded-full bg-white/20 ring-2 ring-blue-600 backdrop-blur"
        >
          <Plus aria-hidden className="size-4" />
        </span>
      </div>
    </m.div>
  );
}

export function ProgressCard({ progress, index }: { progress: WeeklyProgress; index: number }) {
  const motionProps = useCardMotion(index);
  const reduce = useReducedMotion();
  const stats = [
    { label: "Workouts", value: `${progress.workouts.done}/${progress.workouts.planned}` },
    { label: "Calories", value: formatNumber(progress.caloriesBurned) },
    { label: "Active days", value: String(progress.activeDays) },
    { label: "Hours trained", value: progress.hoursTrained.toFixed(1) },
  ];
  return (
    <m.div
      {...motionProps}
      className="rounded-card bg-white p-card text-paper-ink shadow-glass md:order-first md:col-span-2 xl:order-none xl:col-span-1 xl:w-[28rem] xl:-translate-x-6"
    >
      <div className="flex items-baseline justify-between">
        <h2 className="text-sm font-semibold">This week&rsquo;s progress</h2>
        <p className="font-display text-stat font-bold tabular">{progress.percent}%</p>
      </div>
      <div
        role="progressbar"
        aria-label="Weekly goal"
        aria-valuenow={progress.percent}
        aria-valuemin={0}
        aria-valuemax={100}
        className="mt-3 h-2 overflow-hidden rounded-full bg-blue-100"
      >
        <m.div
          className="h-full rounded-full bg-gradient-to-r from-blue-500 to-blue-600"
          initial={{ width: reduce ? `${progress.percent}%` : "0%" }}
          animate={{ width: `${progress.percent}%` }}
          transition={{ duration: 1.4, ease: EASE, delay: BASE_DELAY_S + 0.4 }}
        />
      </div>
      <dl className="mt-4 grid grid-cols-4 gap-3 border-t border-black/5 pt-4">
        {stats.map((s, i) => (
          <div key={s.label} className={cn(i > 0 && "border-l border-black/5 pl-3")}>
            <dt className="text-micro text-paper-ink-2">{s.label}</dt>
            <dd className="mt-1 font-display text-lg font-bold tabular">{s.value}</dd>
          </div>
        ))}
      </dl>
    </m.div>
  );
}

export function TrainerCard({ trainer, index }: { trainer: Trainer; index: number }) {
  const motionProps = useCardMotion(index);
  return (
    <m.div
      {...motionProps}
      className="glass-blue flex items-center gap-4 rounded-card p-3 pr-card xl:ml-auto xl:max-w-[22rem]"
    >
      <Image
        src={trainer.photo}
        alt={`${trainer.name}, ${trainer.role.toLowerCase()}`}
        width={96}
        height={96}
        className="size-24 shrink-0 rounded-tile object-cover object-[50%_20%]"
      />
      <div className="min-w-0">
        <p className="text-caption text-on-blue-2">Your trainer</p>
        <p className="mt-0.5 font-semibold text-white">{trainer.name}</p>
        <p className="text-caption text-on-blue-2">{trainer.role}</p>
        <div className="mt-3 flex gap-2">
          <IconButton label={`Message ${trainer.name}`} size="sm">
            <MessageCircle aria-hidden className="size-4" />
          </IconButton>
          <IconButton label={`Video call ${trainer.name}`} size="sm">
            <Video aria-hidden className="size-4" />
          </IconButton>
          <IconButton label={`Call ${trainer.name}`} size="sm">
            <Phone aria-hidden className="size-4" />
          </IconButton>
        </div>
      </div>
    </m.div>
  );
}
