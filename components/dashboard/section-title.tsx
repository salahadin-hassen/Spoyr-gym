import Link from "next/link";
import { cn } from "@/lib/utils";

/** Title with the short orange bar from inspo 1 ("Diet Plan", "Scheduled"). */
export function SectionTitle({
  id,
  children,
  href,
  tone = "ink",
}: {
  id: string;
  children: React.ReactNode;
  href?: string;
  tone?: "ink" | "panel";
}) {
  return (
    <div className="flex items-center justify-between">
      <h2
        id={id}
        className={cn(
          "flex items-center gap-3 text-xl font-semibold",
          tone === "panel" ? "text-on-panel" : "text-ink",
        )}
      >
        <span aria-hidden className="h-6 w-1 rounded-full bg-orange" />
        {children}
      </h2>
      {href && (
        <Link
          href={href}
          className={cn(
            "text-sm font-medium hover:underline",
            tone === "panel" ? "text-on-panel-2 hover:text-on-panel" : "text-ink hover:text-orange-ink",
          )}
        >
          View all
        </Link>
      )}
    </div>
  );
}
