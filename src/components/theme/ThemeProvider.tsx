"use client";

import { createContext, useContext } from "react";

type Theme = "dark" | "light";
interface ThemeContextType {
  theme: Theme;
  toggleTheme: () => void;
  setTheme: (theme: Theme) => void;
}
const lightTheme: ThemeContextType = { theme: "light", toggleTheme: () => {}, setTheme: () => {} };
const ThemeContext = createContext(lightTheme);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  return <ThemeContext.Provider value={lightTheme}>{children}</ThemeContext.Provider>;
}
export function useTheme() { return useContext(ThemeContext); }
// A theme selector is intentionally absent while the site has one supported theme.
export function ThemeToggle() { return null; }
