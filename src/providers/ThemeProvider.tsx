"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";

export type ThemeMode = "dark";
export type SkyMode = "night" | "purple-pink" | "aurora";

interface ThemeContextValue {
  theme: ThemeMode;
  skyMode: SkyMode;
  setSkyMode: (mode: SkyMode) => void;
}

const ThemeContext = createContext<ThemeContextValue>({
  theme: "dark",
  skyMode: "night",
  setSkyMode: () => {},
});

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [skyMode, setSkyModeState] = useState<SkyMode>("night");

  useEffect(() => {
    document.documentElement.dataset.theme = "dark";
    window.localStorage.removeItem("rg-portfolio-theme");

    const savedSky = window.localStorage.getItem("rg-portfolio-sky");
    if (savedSky === "night" || savedSky === "purple-pink" || savedSky === "aurora") {
      setSkyModeState(savedSky);
    }
  }, []);

  const setSkyMode = useCallback((mode: SkyMode) => {
    setSkyModeState(mode);
    window.localStorage.setItem("rg-portfolio-sky", mode);
  }, []);

  return (
    <ThemeContext.Provider value={{ theme: "dark", skyMode, setSkyMode }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
