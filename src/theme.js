const MODE_KEY = "sap-ai-theme-mode";
const COLOR_KEY = "sap-ai-theme-color";
const THEME_COLORS = ["blue", "purple", "green", "orange", "red", "teal"];

function safeGet(key) {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function safeSet(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch {
    // Ignore storage failures; theme still applies for this session.
  }
}

export function getStoredMode() {
  return safeGet(MODE_KEY) === "light" ? "light" : "dark";
}

export function getStoredColor() {
  const color = safeGet(COLOR_KEY);
  return THEME_COLORS.includes(color) ? color : "blue";
}

export function applyTheme({ mode = getStoredMode(), color = getStoredColor() } = {}) {
  const root = document.documentElement;
  root.classList.toggle("light", mode === "light");
  THEME_COLORS.forEach((c) => root.classList.remove(`theme-${c}`));
  root.classList.add(`theme-${color}`);
}

export function persistMode(mode) {
  safeSet(MODE_KEY, mode === "light" ? "light" : "dark");
  applyTheme({ mode, color: getStoredColor() });
}

export function persistColor(color) {
  const next = THEME_COLORS.includes(color) ? color : "blue";
  safeSet(COLOR_KEY, next);
  applyTheme({ mode: getStoredMode(), color: next });
}

export function applyStoredTheme() {
  applyTheme();
}

export function readCssVar(name, fallback) {
  const value = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  return value || fallback;
}
