import { CtaBand, Footer } from "@/components/landing/cta-footer";
import { DashboardPreview } from "@/components/landing/dashboard-preview";
import { Hero } from "@/components/landing/hero";
import { HowItWorks } from "@/components/landing/how-it-works";
import { Programs } from "@/components/landing/programs";
import { Testimonials } from "@/components/landing/testimonials";
import { MotionProvider } from "@/components/ui/motion-provider";
import { landingContent as c } from "@/lib/services/content";

export default function LandingPage() {
  return (
    <MotionProvider>
      <a
        href="#main"
        className="sr-only z-50 rounded-full bg-white px-4 py-2 text-blue-800 focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>
      <Hero
        progress={c.weeklyProgress}
        trainer={c.trainer}
        avatars={c.memberAvatars}
        memberCount={c.memberCount}
      />
      <main id="main">
        <Programs programs={c.programs} />
        <HowItWorks />
        <DashboardPreview />
        <Testimonials items={c.testimonials} />
        <CtaBand />
      </main>
      <Footer />
    </MotionProvider>
  );
}
