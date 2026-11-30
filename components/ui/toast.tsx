"use client";

import { Check, Info, X } from "lucide-react";
import { createContext, useCallback, useContext, useRef, useState } from "react";
import { cn } from "@/lib/utils";

type Tone = "success" | "info";
interface Toast {
  id: number;
  message: string;
  tone: Tone;
  leaving: boolean;
}

const VISIBLE_MS = 3200;
const EXIT_MS = 220;

const ToastContext = createContext<(message: string, tone?: Tone) => void>(() => {});

/** Confirms an action in one short line, e.g. "Class booked". */
export function useToast() {
  return useContext(ToastContext);
}

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);
  const nextId = useRef(0);

  const dismiss = useCallback((id: number) => {
    setToasts((ts) => ts.map((t) => (t.id === id ? { ...t, leaving: true } : t)));
    setTimeout(() => setToasts((ts) => ts.filter((t) => t.id !== id)), EXIT_MS);
  }, []);

  const push = useCallback(
    (message: string, tone: Tone = "success") => {
      const id = nextId.current++;
      setToasts((ts) => [...ts.slice(-2), { id, message, tone, leaving: false }]);
      setTimeout(() => dismiss(id), VISIBLE_MS);
    },
    [dismiss],
  );

  return (
    <ToastContext.Provider value={push}>
      {children}
      <div
        role="status"
        aria-live="polite"
        className="pointer-events-none fixed inset-x-3 bottom-24 z-50 flex flex-col items-center gap-2 md:bottom-6 md:left-auto md:right-6 md:items-end"
      >
        {toasts.map((t) => (
          <div
            key={t.id}
            className={cn(
              "theme-dash pointer-events-auto flex min-w-[16rem] max-w-sm items-center gap-3 rounded-tile border border-hairline bg-card py-2.5 pl-3 pr-2 text-sm text-ink shadow-card-hover backdrop-blur-window",
              t.leaving
                ? "[animation:toast-out_var(--dur-fast)_var(--ease-out)_forwards]"
                : "[animation:toast-in_var(--dur-base)_var(--ease-spring)]",
            )}
          >
            <span
              className={cn(
                "grid size-6 shrink-0 place-items-center rounded-full text-white",
                t.tone === "success" ? "bg-fill-green" : "bg-fill-blue",
              )}
            >
              {t.tone === "success" ? (
                <Check aria-hidden className="size-3.5" strokeWidth={3} />
              ) : (
                <Info aria-hidden className="size-3.5" strokeWidth={2.5} />
              )}
            </span>
            <span className="flex-1">{t.message}</span>
            <button
              type="button"
              aria-label="Dismiss"
              onClick={() => dismiss(t.id)}
              className="grid size-7 place-items-center rounded-full text-ink-2 hover:bg-hairline hover:text-ink"
            >
              <X aria-hidden className="size-3.5" />
            </button>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}
