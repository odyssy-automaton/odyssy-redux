/** Runs before first paint. Dark is the default; only an explicit choice switches to light. */
export const THEME_SCRIPT = `try{if(localStorage.getItem("theme")==="light")document.documentElement.dataset.theme="light"}catch{}`;
