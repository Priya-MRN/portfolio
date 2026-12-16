"use client";

import { Moon, Sun } from "lucide-react";

/**
 * The initial theme is set before paint by the inline script in layout.tsx,
 * so this button never needs to know the theme to render: CSS shows the
 * right icon (see .theme-icon-* in globals.css) and there is no hydration flash.
 */
export function ThemeToggle() {
  function toggle() {
    const root = document.documentElement;
    const dark = !root.classList.contains("dark");
    root.classList.toggle("dark", dark);
    try {
      localStorage.setItem("theme", dark ? "dark" : "light");
    } catch {
      // Storage can be unavailable (private mode); the toggle still works for this visit.
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Switch between light and dark theme"
      title="Switch theme"
      className="inline-flex size-9 items-center justify-center rounded-full border border-line text-muted transition-colors hover:border-line-strong hover:text-fg"
    >
      <Moon size={16} className="theme-icon-moon" aria-hidden="true" />
      <Sun size={16} className="theme-icon-sun" aria-hidden="true" />
    </button>
  );
}
