// Colour theme: dark (the default, the site's original look) or light.
// The choice is saved in this browser only, and applied as <html data-theme="light">.
// index.html applies a saved choice before the first paint, so the page never flashes dark.
import { useSyncExternalStore } from "react";

export const THEME_KEY = "aaux.theme.v1";
const TOOLBAR = { dark: "#0f1512", light: "#f7f4ec" };
const listeners = new Set();

function readTheme() {
  return document.documentElement.dataset.theme === "light" ? "light" : "dark";
}

export function setTheme(theme) {
  const root = document.documentElement;
  if (theme === "light") root.dataset.theme = "light";
  else delete root.dataset.theme;
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", TOOLBAR[theme]);
  try {
    window.localStorage.setItem(THEME_KEY, theme);
  } catch {
    // Storage can be blocked; the theme still applies for this visit.
  }
  listeners.forEach((listener) => listener());
}

function subscribe(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export const useTheme = () => useSyncExternalStore(subscribe, readTheme, () => "dark");
