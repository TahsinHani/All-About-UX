import { setTheme, useTheme } from "../../app/theme/theme";

/**
 * The light/dark switch: one toggle button, pressed when the light theme is on.
 * The header shows the icon-only version; on phones, the Territories menu shows a labelled row
 * (`inMenu`) instead, because the header bar has no room for it there.
 */
export function ThemeToggle({ inMenu = false }) {
  const theme = useTheme();
  const light = theme === "light";
  return (
    <button
      type="button"
      className={inMenu ? "theme-btn theme-btn-menu" : "theme-btn"}
      aria-pressed={light}
      title={inMenu ? undefined : light ? "Light theme is on" : "Light theme is off"}
      onClick={() => setTheme(light ? "dark" : "light")}
    >
      <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        {light ? (
          <g fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <circle cx="12" cy="12" r="4.5" />
            <path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8" />
          </g>
        ) : (
          <path
            d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinejoin="round"
          />
        )}
      </svg>
      <span className={inMenu ? undefined : "vh"}>Light theme</span>
      {inMenu && (
        <span className="theme-state" aria-hidden="true">
          {light ? "On" : "Off"}
        </span>
      )}
    </button>
  );
}
