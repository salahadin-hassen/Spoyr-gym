import { cn } from "@/lib/utils";

/** The darker glass column on the right of the window (inspo 1). */
export function Panel({ children, className, label }: { children: React.ReactNode; className?: string; label: string }) {
  return (
    <aside
      aria-label={label}
      className={cn(
        "flex flex-col gap-4 bg-panel p-5 text-on-panel backdrop-blur-panel xl:border-l xl:border-white/15",
        className,
      )}
    >
      {children}
    </aside>
  );
}
