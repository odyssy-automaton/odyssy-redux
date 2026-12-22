"use client";

export default function ThemeToggle() {
  function toggle() {
    const root = document.documentElement;
    const next = root.dataset.theme === "light" ? "dark" : "light";
    root.dataset.theme = next;
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", next === "light" ? "#fbfbf8" : "#130c26");
    try {
      localStorage.setItem("theme", next);
    } catch {
      /* The choice just won't be remembered. */
    }
  }
  return (
    <button type="button" className="theme-toggle" onClick={toggle}>
      <span className="to-light">Light</span>
      <span className="to-dark">Dark</span>
      <span className="sr-only"> mode</span>
    </button>
  );
}
