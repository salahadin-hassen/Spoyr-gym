import { cn } from "@/lib/utils";

export function SectionHeading({
  id,
  title,
  intro,
  tone = "default",
  className,
}: {
  id: string;
  title: string;
  intro?: string;
  tone?: "default" | "on-blue";
  className?: string;
}) {
  return (
    <div className={cn("max-w-2xl", className)}>
      <h2
        id={id}
        className={cn(
          "text-balance font-display text-display-1 font-extrabold",
          tone === "on-blue" ? "text-white" : "text-ink",
        )}
      >
        {title}
      </h2>
      {intro && (
        <p
          className={cn(
            "mt-4 max-w-prose text-base leading-relaxed",
            tone === "on-blue" ? "text-on-blue-2" : "text-ink-2",
          )}
        >
          {intro}
        </p>
      )}
    </div>
  );
}
