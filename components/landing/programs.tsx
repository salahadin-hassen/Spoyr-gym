import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { Program } from "@/lib/types";
import { SectionHeading } from "./section-heading";

export function Programs({ programs }: { programs: Program[] }) {
  return (
    <section id="programs" aria-labelledby="programs-title" className="bg-surface-2 py-24 lg:py-32">
      <div className="mx-auto max-w-shell px-gutter">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            id="programs-title"
            title="Programs that fit the week you actually have"
            intro="Every plan adjusts when life gets in the way. Miss a session and your coach moves the load, rather than stacking it onto Sunday."
          />
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-1 text-sm font-semibold text-blue-600 hover:underline dark:text-blue-300"
          >
            See all programs <ArrowUpRight aria-hidden className="size-4" />
          </Link>
        </div>

        <ul className="mt-14 grid gap-6 md:grid-cols-3">
          {programs.map((p) => (
            <li
              key={p.id}
              className="group overflow-hidden rounded-card bg-surface shadow-card ring-1 ring-hairline"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={p.image}
                  alt={p.imageAlt}
                  fill
                  sizes="(min-width: 768px) 30vw, 100vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-caption font-semibold text-paper-ink backdrop-blur">
                  {p.level}
                </span>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold text-ink">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-2">{p.summary}</p>
                <dl className="mt-6 flex gap-8 border-t border-hairline pt-4">
                  <div>
                    <dt className="text-caption text-ink-2">Length</dt>
                    <dd className="font-display text-lg font-bold text-ink">{p.weeks} weeks</dd>
                  </div>
                  <div>
                    <dt className="text-caption text-ink-2">Sessions</dt>
                    <dd className="font-display text-lg font-bold text-ink">
                      {p.sessionsPerWeek} a week
                    </dd>
                  </div>
                </dl>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
