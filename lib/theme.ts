/** Runs before first paint. Dark is the default; only an explicit choice switches to light. */
export const THEME_SCRIPT = `try{if(localStorage.getItem("theme")==="light")document.documentElement.dataset.theme="light"}catch{}`;

export function toggleTheme() {
  const root = document.documentElement;
  const next = root.dataset.theme === "light" ? "dark" : "light";
  root.dataset.theme = next;
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", next === "light" ? "#fbfbf8" : "#130c26");
  try {
    localStorage.setItem("theme", next);
  } catch {
    /* The choice just won't be remembered. */
  }
  return next;
}
