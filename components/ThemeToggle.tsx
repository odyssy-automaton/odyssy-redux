"use client";
import { toggleTheme } from "@/lib/theme";

export default function ThemeToggle() {
  return (
    <button type="button" className="theme-toggle" onClick={toggleTheme}>
      <span className="to-light">Light</span>
      <span className="to-dark">Dark</span>
      <span className="sr-only"> mode</span>
    </button>
  );
}
