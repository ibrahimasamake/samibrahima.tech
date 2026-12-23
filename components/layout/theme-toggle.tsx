"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useSyncExternalStore } from "react";
import { t, type Locale } from "@/lib/i18n";
import { cn } from "@/lib/utils";

const subscribe = () => () => {};

export function ThemeToggle({ className, locale = "en" }: { className?: string; locale?: Locale }) {
  const d = t(locale).theme;
  const { resolvedTheme, setTheme } = useTheme();
  // True only after hydration, so the icon matches the real theme.
  const mounted = useSyncExternalStore(subscribe, () => true, () => false);
  const isDark = !mounted || resolvedTheme === "dark";

  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className={cn(
        "inline-flex size-10 items-center justify-center rounded-full text-muted transition-colors hover:bg-surface-2 hover:text-fg",
        className,
      )}
      aria-label={isDark ? d.toLight : d.toDark}
      title={isDark ? d.light : d.dark}
    >
      {isDark ? <Sun className="size-[18px]" aria-hidden /> : <Moon className="size-[18px]" aria-hidden />}
    </button>
  );
}
