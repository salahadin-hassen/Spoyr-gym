import Image from "next/image";
import type { Testimonial } from "@/lib/types";
import { SectionHeading } from "./section-heading";

export function Testimonials({ items }: { items: Testimonial[] }) {
  return (
    <section id="stories" aria-labelledby="stories-title" className="bg-surface-2 py-24 lg:py-32">
      <div className="mx-auto max-w-shell px-gutter">
        <SectionHeading id="stories-title" title="Stories from members" />
        <ul className="mt-14 grid gap-6 md:grid-cols-3">
          {items.map((t, i) => (
            <li
              key={t.id}
              className={
                i === 1
                  ? "flex flex-col rounded-card bg-blue-600 p-8 text-white shadow-cta"
                  : "flex flex-col rounded-card bg-surface p-8 shadow-card ring-1 ring-hairline"
              }
            >
              <blockquote className="flex-1">
                <p className={i === 1 ? "text-lg leading-relaxed" : "text-lg leading-relaxed text-ink"}>
                  &ldquo;{t.quote}&rdquo;
                </p>
              </blockquote>
              <div className="mt-8 flex items-center gap-3">
                <Image
                  src={t.avatar}
                  alt=""
                  width={44}
                  height={44}
                  className="size-11 rounded-full object-cover"
                />
                <div>
                  <p className={i === 1 ? "font-semibold" : "font-semibold text-ink"}>{t.name}</p>
                  <p className={i === 1 ? "text-caption text-on-blue-2" : "text-caption text-ink-2"}>
                    {t.detail}
                  </p>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
