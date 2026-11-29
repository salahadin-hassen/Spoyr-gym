"use client";

import { m, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { Play } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { PillButton } from "@/components/ui/button";
import type { Trainer, WeeklyProgress } from "@/lib/types";
import { HeroBackdrop } from "./hero-backdrop";
import { MembersCard, ProgressCard, TrainerCard } from "./hero-cards";
import { Navbar } from "./navbar";

const EASE = [0.22, 1, 0.36, 1] as const;
const PARALLAX_RANGE_PX = 700;
const PARALLAX_SHIFT_PX = 110;

interface HeroProps {
  progress: WeeklyProgress;
  trainer: Trainer;
  avatars: string[];
  memberCount: number;
}

export function Hero({ progress, trainer, avatars, memberCount }: HeroProps) {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const athleteY = useTransform(scrollY, [0, PARALLAX_RANGE_PX], [0, reduce ? 0 : PARALLAX_SHIFT_PX]);

  return (
    <section
      aria-labelledby="hero-title"
      className="hero relative isolate overflow-hidden text-on-blue"
    >
      <HeroBackdrop />
      <Navbar />

      <div className="hero-stage relative mx-auto max-w-shell px-gutter">
        {/* 1. Headline sits behind the athlete */}
        <m.h1
          id="hero-title"
          initial={reduce ? false : { opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: EASE }}
          className="hero-headline relative z-0 select-none text-center font-display text-mega font-extrabold uppercase text-white/90"
        >
          <span className="block">Stronger</span>
          <span className="block">Together</span>
        </m.h1>

        {/* 2. Athlete cutout overlaps line two */}
        <div className="hero-athlete pointer-events-none z-10 flex justify-center drop-shadow-[0_30px_60px_rgb(2_10_60/0.5)]">
          <m.div
            style={{ y: athleteY }}
            className="hero-athlete-figure relative"
          >
            <Image
            src="/images/hero-runner.webp"
            alt="Runner in a dark training shirt sprinting forward"
            fill
            priority
            sizes="(min-width: 1280px) 34rem, 60vw"
              className="object-contain object-top"
            />
          </m.div>
        </div>

        {/* 3. Side copy */}
        <m.div
          initial={reduce ? false : { opacity: 0, x: -16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, ease: EASE, delay: 0.45 }}
          className="hero-left z-20"
        >
          <Link href="#how-it-works" className="group flex items-center gap-3">
            <span className="relative grid size-14 place-items-center rounded-full bg-blue-500 shadow-cta ring-8 ring-white/10 transition-transform group-hover:scale-105">
              <Play aria-hidden className="ml-0.5 size-5 fill-white" />
            </span>
            <span className="text-left leading-tight">
              <span className="block text-sm font-semibold text-white">Watch the tour</span>
              <span className="block text-caption text-on-blue-2">How a week with PULSE+ works</span>
            </span>
          </Link>
        </m.div>

        <m.div
          initial={reduce ? false : { opacity: 0, x: 16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, ease: EASE, delay: 0.5 }}
          className="hero-right z-20 max-w-[16rem]"
        >
          <p className="text-sm leading-relaxed text-on-blue-2">
            Personal training plans, a coach who reads your data, and progress you can measure
            week to week.
          </p>
          <PillButton asChild size="md" className="mt-5">
            <Link href="/dashboard">
              Start your journey
              <span aria-hidden>↗</span>
            </Link>
          </PillButton>
        </m.div>

        {/* 4. Floating cards */}
        <div className="hero-cards z-20 grid items-end gap-4 md:grid-cols-2 xl:grid-cols-[1fr_auto_1fr]">
          <MembersCard count={memberCount} avatars={avatars} index={0} />
          <ProgressCard progress={progress} index={1} />
          <TrainerCard trainer={trainer} index={2} />
        </div>
      </div>
    </section>
  );
}
