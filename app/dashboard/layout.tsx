import type { Metadata } from "next";
import { MobileNav, Sidebar } from "@/components/dashboard/sidebar";
import { ToastProvider } from "@/components/ui/toast";

export const metadata: Metadata = { title: "Dashboard" };

/**
 * App shell: a sticky glass rail on the left and the page filling the rest of
 * the browser, over a softly tinted background. Phones get a bottom tab bar.
 */
export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <ToastProvider>
      <div className="theme-dash dash-bg min-h-svh">
        <div className="mx-auto flex max-w-[100rem] gap-6 px-3 pb-28 pt-4 md:px-6 md:pb-8 md:pt-6">
          <Sidebar />
          <main id="dash-main" className="min-w-0 flex-1">
            {children}
          </main>
        </div>
        <MobileNav />
      </div>
    </ToastProvider>
  );
}
