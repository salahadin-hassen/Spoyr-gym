import type { Metadata } from "next";
import { Backdrop } from "@/components/dashboard/backdrop";
import { BrowserBar } from "@/components/dashboard/browser-bar";
import { MobileNav, Sidebar } from "@/components/dashboard/sidebar";

export const metadata: Metadata = { title: "Dashboard" };

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="theme-dash relative min-h-svh px-3 pb-28 pt-3 md:px-gutter md:pb-8 md:pt-4">
      <Backdrop />
      <a
        href="#dash-main"
        className="sr-only z-50 rounded-full bg-white px-4 py-2 text-ink focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>
      <BrowserBar />
      <div className="mx-auto mt-4 flex max-w-[90rem] gap-6">
        <Sidebar />
        <main
          id="dash-main"
          className="glass-window min-w-0 flex-1 overflow-hidden rounded-window"
        >
          {children}
        </main>
      </div>
      <MobileNav />
    </div>
  );
}
