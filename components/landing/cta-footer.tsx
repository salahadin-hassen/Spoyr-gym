import Link from "next/link";
import { PillButton } from "@/components/ui/button";
import { Logo } from "@/components/ui/logo";

export function CtaBand() {
  return (
    <section id="contact" aria-labelledby="cta-title" className="bg-surface px-gutter py-16 lg:py-24">
      <div className="relative mx-auto max-w-shell overflow-hidden rounded-window bg-blue-600 px-8 py-16 text-center text-white shadow-cta md:px-16 lg:py-24">
        <div
          aria-hidden
          className="absolute inset-0 bg-[radial-gradient(70%_100%_at_50%_0%,rgb(var(--blue-500))_0%,transparent_70%),radial-gradient(60%_80%_at_50%_120%,rgb(var(--blue-900))_0%,transparent_70%)]"
        />
        <div className="relative">
          <h2
            id="cta-title"
            className="mx-auto max-w-3xl text-balance font-display text-display-1 font-extrabold uppercase"
          >
            Your first week starts Monday
          </h2>
          <p className="mx-auto mt-5 max-w-prose text-on-blue-2">
            Pick a goal, connect your watch and meet your coach. You can change plans or pause
            whenever you need to.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <PillButton asChild variant="light" size="lg">
              <Link href="/dashboard">
                Start your journey
                <span aria-hidden>↗</span>
              </Link>
            </PillButton>
            <PillButton asChild variant="ghost" size="lg">
              <a href="mailto:coaches@pulseplus.example">Talk to a coach</a>
            </PillButton>
          </div>
        </div>
      </div>
    </section>
  );
}

const footerLinks = [
  { heading: "Train", links: ["Programs", "Coaching", "Nutrition", "Classes"] },
  { heading: "Company", links: ["About", "Careers", "Press"] },
  { heading: "Help", links: ["Support", "Privacy", "Terms"] },
];

export function Footer() {
  return (
    <footer id="about" className="bg-blue-900 text-on-blue">
      <div className="mx-auto grid max-w-shell gap-12 px-gutter py-16 md:grid-cols-[minmax(0,1.4fr)_repeat(3,minmax(0,1fr))]">
        <div>
          <Logo className="text-3xl text-white" />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-on-blue-2">
            Personal fitness tracking with a coach in the loop. Built for people who train around
            jobs, kids and everything else.
          </p>
        </div>
        {footerLinks.map((col) => (
          <nav key={col.heading} aria-label={col.heading}>
            <h2 className="text-sm font-semibold text-white">{col.heading}</h2>
            <ul className="mt-4 grid gap-2 text-sm text-on-blue-2">
              {col.links.map((l) => (
                <li key={l}>
                  <a href="#" className="hover:text-white">
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <div className="border-t border-white/10">
        <p className="mx-auto max-w-shell px-gutter py-6 text-caption text-on-blue-2">
          © {new Date().getFullYear()} PULSE+. Demo product; photos from Unsplash.
        </p>
      </div>
    </footer>
  );
}
