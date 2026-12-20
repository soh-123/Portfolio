/** Shared with the inline pre-paint script in BaseLayout. Same key Framer used, so returning visitors keep their choice. */
export const THEME_KEY = "sl-theme";
export type Theme = "light" | "dark";

export function readTheme(): Theme {
  try {
    return localStorage.getItem(THEME_KEY) === "dark" ? "dark" : "light";
  } catch {
    return "light";
  }
}

export function applyTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme;
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch {}
  window.dispatchEvent(new CustomEvent("sl-theme-change", { detail: theme }));
}
