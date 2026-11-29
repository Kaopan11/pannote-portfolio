"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";

// Slide the knob between the sun and the moon.
export function ThemeToggle() {
  const { setTheme } = useTheme();

  // Read the class on html, which next-themes already set.
  function toggleTheme() {
    const isDark = document.documentElement.classList.contains("dark");
    setTheme(isDark ? "light" : "dark");
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label="สลับโหมดสี"
      className="relative h-8 w-14 cursor-pointer rounded-full bg-tint focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
    >
      {/* The .dark class on html moves the knob and swaps the icon. */}
      <span className="absolute top-1 left-1 flex size-6 items-center justify-center rounded-full bg-primary text-on-primary transition-transform in-dark:translate-x-6">
        <Sun aria-hidden="true" size={14} className="in-dark:hidden" />
        <Moon aria-hidden="true" size={14} className="hidden in-dark:block" />
      </span>
    </button>
  );
}
