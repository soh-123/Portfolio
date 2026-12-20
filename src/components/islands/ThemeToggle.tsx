import { useEffect, useState } from "react";
import { applyTheme, readTheme, type Theme } from "./theme";
import "./ThemeToggle.css";

/**
 * Light/dark toggle (port of Framer ThemeToggle.tsx).
 * Framer overrode token CSS variables at runtime; here the tokens already have
 * light + dark values, so the toggle only flips <html data-theme>.
 * Both icons are rendered and swapped with CSS so there is no hydration flash.
 */
export default function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>("light");

  useEffect(() => {
    setTheme(readTheme());
    const sync = (e: Event) => setTheme((e as CustomEvent<Theme>).detail);
    window.addEventListener("sl-theme-change", sync);
    return () => window.removeEventListener("sl-theme-change", sync);
  }, []);

  const isDark = theme === "dark";
  const toggle = () => applyTheme(isDark ? "light" : "dark");

  return (
    <button
      type="button"
      className="theme-toggle"
      onClick={toggle}
      aria-label="Dark mode"
      aria-pressed={isDark}
      title={isDark ? "Light mode" : "Dark mode"}
    >
      {/* moon (shown in light mode) */}
      <svg className="theme-toggle__icon theme-toggle__icon--moon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
      </svg>
      {/* sun (shown in dark mode) */}
      <svg className="theme-toggle__icon theme-toggle__icon--sun" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="4.5" />
        <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
      </svg>
    </button>
  );
}
