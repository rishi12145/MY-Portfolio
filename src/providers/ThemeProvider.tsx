"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";

export type ThemeMode = "dark" | "light";
export type SkyMode = "night" | "purple-pink" | "aurora";

interface ThemeContextValue {
  theme: ThemeMode;
  skyMode: SkyMode;
  toggleTheme: () => void;
  setSkyMode: (mode: SkyMode) => void;
}

const ThemeContext = createContext<ThemeContextValue>({
  theme: "dark",
  skyMode: "night",
  toggleTheme: () => {},
  setSkyMode: () => {},
});

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<ThemeMode>("dark");
  const [skyMode, setSkyModeState] = useState<SkyMode>("night");

  useEffect(() => {
    const savedTheme = window.localStorage.getItem("rg-portfolio-theme");
    if (savedTheme === "light" || savedTheme === "dark") {
      setTheme(savedTheme);
      document.documentElement.dataset.theme = savedTheme;
    } else {
      document.documentElement.dataset.theme = "dark";
    }

    const savedSky = window.localStorage.getItem("rg-portfolio-sky");
    if (savedSky === "night" || savedSky === "purple-pink" || savedSky === "aurora") {
      setSkyModeState(savedSky);
    }
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next: ThemeMode = prev === "dark" ? "light" : "dark";
      document.documentElement.dataset.theme = next;
      window.localStorage.setItem("rg-portfolio-theme", next);
      return next;
    });
  }, []);

  const setSkyMode = useCallback((mode: SkyMode) => {
    setSkyModeState(mode);
    window.localStorage.setItem("rg-portfolio-sky", mode);
  }, []);

  return (
    <ThemeContext.Provider value={{ theme, skyMode, toggleTheme, setSkyMode }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
