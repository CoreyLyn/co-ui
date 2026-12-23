import { t } from "./i18n";
import { createContext, useContext, useLayoutEffect, useState } from "react";
export const accents: Record<string, string[]> = {
  plum: [t("梅红 Plum"), "#93476b", "#d68bb0"],
  blue: [t("海洋蓝 Blue"), "#285f99", "#89bff5"],
  green: [t("森林绿 Green"), "#266542", "#82c99c"],
  amber: [t("琥珀金 Amber"), "#855609", "#edbd67"],
  indigo: [t("石板靛 Indigo"), "#474999", "#a3a6f2"],
  coral: [t("珊瑚红 Coral"), "#a83d38", "#f09289"],
};
export const defaults = {
  theme: "system",
  density: "default",
  radius: "default",
  accent: "plum",
  accentHex: "#93476b",
};
type State = typeof defaults;
export const valid = (s: string) => /^#[\da-f]{6}$/i.test(s);
function initial() {
  const s = { ...defaults };
  try {
    for (const k of Object.keys(s) as (keyof State)[]) s[k] = localStorage.getItem("coui." + k) || s[k];
  } catch {
    return defaults;
  }
  if (!valid(s.accentHex)) s.accentHex = defaults.accentHex;
  if (!Object.hasOwn(accents, s.accent) && s.accent !== "custom") s.accent = "plum";
  return s;
}
function variables(s: State) {
  const vars: Record<string, string> = {};
  if (s.accent !== "plum") {
    const [, base = s.accentHex, dark = `color-mix(in oklch, ${base} 68%, white)`] = accents[s.accent] ?? [];
    const y = [0.2126, 0.7152, 0.0722].reduce((sum, c, i) => {
      const x = parseInt(base.slice(i * 2 + 1, i * 2 + 3), 16) / 255;
      return sum + c * (x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4);
    }, 0);
    vars["--color-accent"] = `light-dark(${base}, ${dark})`;
    vars["--color-accent-soft"] =
      `light-dark(color-mix(in oklch, ${base} 12%, white), color-mix(in oklch, ${base} 24%, #1c1c1b))`;
    vars["--color-accent-strong"] =
      `light-dark(color-mix(in oklch, ${base} ${y > 0.18 ? 50 : 85}%, black), color-mix(in oklch, ${base} 55%, white))`;
    vars["--color-accent-fg"] =
      `light-dark(${y > 0.18 ? "#000000" : "#ffffff"}, ${s.accent === "custom" && y < 0.08 ? "#ffffff" : "#1c1c1b"})`;
  }
  if (s.radius !== "default")
    ["sm", "md", "lg", "xl", "2xl"].forEach(
      (key, i) =>
        (vars["--radius-" + key] = (s.radius === "sharp" ? [2, 3, 4, 5, 6] : [6, 8, 10, 12, 16])[i] + "px"),
    );
  return vars;
}
export function generateThemeCss(s: State) {
  const vars = variables(s);
  if (s.density !== "default") vars["--spacing"] = `var(--density-${s.density})`;
  return (
    "@theme static {\n" +
    (Object.entries(vars)
      .map(([k, v]) => "  " + k + ": " + v + ";")
      .join("\n") || "  /* --color-accent: light-dark(#93476b, #d68bb0); */") +
    "\n}" +
    (s.theme === "system" ? "" : "\n:root { color-scheme: " + s.theme + "; }")
  );
}
export function usePreferences() {
  const [state, set] = useState(initial);
  const [night, nightMode] = useState(matchMedia("(prefers-color-scheme: dark)").matches);
  useLayoutEffect(() => {
    const mq = matchMedia("(prefers-color-scheme: dark)");
    const change = () => nightMode(mq.matches);
    mq.addEventListener("change", change);
    return () => mq.removeEventListener("change", change);
  }, []);
  useLayoutEffect(() => {
    const root = document.documentElement;
    for (const [k, v] of Object.entries(state)) {
      try {
        localStorage.setItem("coui." + k, v);
      } catch {
        /* private session */
      }
      if (k === "theme" || k === "density") {
        if (v === defaults[k]) delete root.dataset[k];
        else root.dataset[k] = v;
      }
    }
    const vars = variables(state);
    for (const [k, v] of Object.entries(vars)) root.style.setProperty(k, v);
    return () => {
      for (const k of Object.keys(vars)) root.style.removeProperty(k);
    };
  }, [state]);
  return {
    state,
    dark: state.theme === "dark" || (state.theme === "system" && night),
    update: (patch: Partial<State>) => set((s) => ({ ...s, ...patch })),
  };
}
export const Theme = createContext<ReturnType<typeof usePreferences> | null>(null);
export const useTheme = () => useContext(Theme)!;
