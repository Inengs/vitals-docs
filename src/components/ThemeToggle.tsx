"use client";

import { useSyncExternalStore } from "react";
import { useTheme } from "next-themes";

export default function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const mounted = useSyncExternalStore(() => () => {}, () => true, () => false);

  const mode = mounted ? theme ?? "system" : "system";
  const next = mode === "system" ? "light" : mode === "light" ? "dark" : "system";
  const label = mounted ? `Theme: ${mode}. Activate to switch to ${next} theme.` : "Change color theme";

  return <button type="button" aria-label={label} title={label} onClick={() => setTheme(next)} className="inline-flex size-9 items-center justify-center rounded-full border border-border bg-surface text-text-secondary transition-colors hover:bg-surface-hover hover:text-text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring">{mode === "light" ? "☼" : mode === "dark" ? "☾" : "◐"}</button>;
}
