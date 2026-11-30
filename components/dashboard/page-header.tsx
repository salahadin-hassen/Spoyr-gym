"use client";

import * as Popover from "@radix-ui/react-popover";
import { Bell, CornerDownLeft, Search } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useId, useMemo, useRef, useState } from "react";
import { ThemeSwitch } from "@/components/ui/theme";
import { usePreference } from "@/lib/use-preference";
import type { Notification } from "@/lib/types";
import { cn } from "@/lib/utils";
import { searchEntries } from "./search-index";

export function PageHeader({
  title,
  subtitle,
  notifications = [],
}: {
  title: React.ReactNode;
  subtitle: string;
  notifications?: Notification[];
}) {
  return (
    <header className="relative z-20 flex flex-wrap items-start justify-between gap-4">
      <div className="min-w-0">
        <h1 className="font-display text-greeting font-medium text-ink">{title}</h1>
        <p className="mt-1 text-sm text-ink-2">{subtitle}</p>
      </div>

      <div className="flex w-full items-center gap-3 sm:w-auto">
        <SearchBox />
        <Notifications items={notifications} />
        <ThemeSwitch orientation="horizontal" className="md:hidden" />
      </div>
    </header>
  );
}

/* Search ------------------------------------------------------------------ */

function SearchBox() {
  const router = useRouter();
  const id = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const results = useMemo(() => searchEntries(query), [query]);
  const listId = `${id}-list`;

  // "/" focuses search from anywhere on the dashboard
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (e.key !== "/" || t.closest("input, textarea, [contenteditable=true]")) return;
      e.preventDefault();
      inputRef.current?.focus();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  function go(href: string) {
    setOpen(false);
    setQuery("");
    inputRef.current?.blur();
    router.push(href);
  }

  function onKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      setOpen(true);
      if (!results.length) return;
      setActive((a) => (a + (e.key === "ArrowDown" ? 1 : -1) + results.length) % results.length);
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (results[active]) go(results[active].href);
    } else if (e.key === "Escape") {
      setOpen(false);
    }
  }

  const showList = open && query.trim().length > 0;

  return (
    <div className="relative min-w-0 flex-1 sm:w-72 sm:flex-none">
      <label htmlFor={`${id}-input`} className="sr-only">
        Search the dashboard
      </label>
      <Search
        aria-hidden
        className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-ink-2"
      />
      <input
        ref={inputRef}
        id={`${id}-input`}
        type="text"
        role="combobox"
        autoComplete="off"
        aria-expanded={showList}
        aria-controls={listId}
        aria-autocomplete="list"
        aria-activedescendant={showList && results[active] ? `${id}-${results[active].id}` : undefined}
        value={query}
        onChange={(e) => {
          setQuery(e.target.value);
          setActive(0);
          setOpen(true);
        }}
        onFocus={() => setOpen(true)}
        onBlur={() => setTimeout(() => setOpen(false), 120)}
        onKeyDown={onKeyDown}
        placeholder="Search runs, meals…"
        className="peer h-11 w-full rounded-full border border-hairline bg-card pl-11 pr-10 text-sm text-ink shadow-card transition-[box-shadow,border-color] duration-200 placeholder:text-ink-2 hover:border-ink-3/40 focus:shadow-card-hover focus:outline-none focus-visible:ring-2 focus-visible:ring-orange"
      />
      <kbd
        aria-hidden
        className="pointer-events-none absolute right-3 top-1/2 hidden -translate-y-1/2 rounded-md border border-hairline px-1.5 text-micro text-ink-2 transition-opacity peer-focus:opacity-0 sm:block"
      >
        /
      </kbd>

      {showList && (
        <div className="menu-surface absolute inset-x-0 top-full z-30 mt-2 overflow-hidden rounded-tile border border-hairline bg-card p-1.5 shadow-card-hover backdrop-blur-window [animation:pop-in_var(--dur-fast)_var(--ease-out)]">
          {results.length ? (
            <ul id={listId} role="listbox" aria-label="Search results">
              {results.map((r, i) => (
                <li
                  key={r.id}
                  id={`${id}-${r.id}`}
                  role="option"
                  aria-selected={i === active}
                  onMouseDown={(e) => {
                    e.preventDefault();
                    go(r.href);
                  }}
                  onMouseEnter={() => setActive(i)}
                  className={cn(
                    "flex cursor-pointer items-center justify-between gap-3 rounded-chip px-3 py-2 text-sm transition-colors",
                    i === active ? "bg-orange-soft text-ink" : "text-ink",
                  )}
                >
                  <span className="truncate">{r.label}</span>
                  <span className="flex shrink-0 items-center gap-2 text-micro text-ink-2">
                    {r.group}
                    {i === active && <CornerDownLeft aria-hidden className="size-3" />}
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <p id={listId} className="px-3 py-2 text-caption text-ink-2">
              Nothing matches &ldquo;{query}&rdquo;. Try &ldquo;tempo&rdquo;, &ldquo;salad&rdquo; or
              &ldquo;band&rdquo;.
            </p>
          )}
        </div>
      )}
    </div>
  );
}

/* Notifications ----------------------------------------------------------- */

function Notifications({ items }: { items: Notification[] }) {
  const [readIds, setReadIds] = usePreference<string[]>("notifications-read", []);
  const unread = items.filter((n) => !readIds.includes(n.id));
  const markRead = (id: string) => setReadIds((ids) => (ids.includes(id) ? ids : [...ids, id]));

  return (
    <Popover.Root>
      <Popover.Trigger
        aria-label={unread.length ? `Notifications, ${unread.length} unread` : "Notifications"}
        className="press relative grid size-12 shrink-0 place-items-center rounded-full border border-hairline bg-card text-ink shadow-card transition-colors hover:text-orange-ink data-[state=open]:shadow-card-hover"
      >
        <Bell aria-hidden className={cn("size-5", unread.length && "origin-top [animation:bell-ring_1s_var(--ease-out)_0.8s]")} />
        {unread.length > 0 && (
          <span
            aria-hidden
            className="absolute right-2.5 top-2.5 grid size-4 place-items-center rounded-full bg-orange-ink text-[0.625rem] font-bold text-white ring-2 ring-white dark:ring-transparent"
          >
            {unread.length}
          </span>
        )}
      </Popover.Trigger>
      <Popover.Portal>
        <Popover.Content
          align="end"
          sideOffset={8}
          collisionPadding={12}
          className="theme-dash menu-surface z-50 w-[min(22rem,calc(100vw-1.5rem))] rounded-card border border-hairline bg-card p-2 text-ink shadow-card-hover backdrop-blur-window"
        >
          <div className="flex items-center justify-between px-2 py-1.5">
            <h2 className="font-semibold">Notifications</h2>
            {unread.length > 0 && (
              <button
                type="button"
                onClick={() => setReadIds(items.map((n) => n.id))}
                className="text-caption font-medium text-orange-ink hover:underline"
              >
                Mark all as read
              </button>
            )}
          </div>
          <ul className="stagger mt-1 grid gap-1">
            {items.map((n) => {
              const isUnread = !readIds.includes(n.id);
              return (
                <li key={n.id}>
                  <Popover.Close asChild>
                    <Link
                      href={n.href}
                      onClick={() => markRead(n.id)}
                      className="flex gap-3 rounded-tile px-2 py-2.5 transition-colors hover:bg-hairline"
                    >
                      <span
                        aria-hidden
                        className={cn(
                          "mt-1.5 size-2 shrink-0 rounded-full transition-colors",
                          isUnread ? "bg-orange-strong" : "bg-transparent",
                        )}
                      />
                      <span className="min-w-0">
                        <span className={cn("block text-sm", isUnread ? "font-semibold" : "font-medium text-ink-2")}>
                          {n.title}
                          {isUnread && <span className="sr-only"> (unread)</span>}
                        </span>
                        <span className="mt-0.5 block text-caption text-ink-2">{n.body}</span>
                        <span className="mt-1 block text-micro text-ink-2">{n.ago}</span>
                      </span>
                    </Link>
                  </Popover.Close>
                </li>
              );
            })}
          </ul>
          {unread.length === 0 && (
            <p className="px-2 pb-1 pt-2 text-caption text-ink-2">You&rsquo;re all caught up.</p>
          )}
        </Popover.Content>
      </Popover.Portal>
    </Popover.Root>
  );
}
