"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";

export type ColorMode = "light" | "dark";

export interface ColorModeContextValue {
  mode: ColorMode;
  toggleColorMode: () => void;
}

const STORAGE_KEY = "color-mode";

const ColorModeContext = createContext<ColorModeContextValue | undefined>(
  undefined,
);

/**
 * Owns the app-wide light/dark preference. Toggling flips the `.dark` class on
 * `document.documentElement` (enabling Tailwind's `dark:` variants + flipping
 * tokens) and persists the choice to `localStorage["color-mode"]`.
 *
 * The initial value defaults to `"light"` on both server and first client
 * render, then the persisted value is read in an effect so hydration never
 * mismatches.
 */
export function ColorModeProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [mode, setMode] = useState<ColorMode>("light");

  // Read the persisted preference after mount (avoids SSR/CSR mismatch).
  useEffect(() => {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === "light" || stored === "dark") {
      setMode(stored);
    }
  }, []);

  // Reflect the current mode onto <html> and persist it.
  useEffect(() => {
    const root = document.documentElement;
    if (mode === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
    window.localStorage.setItem(STORAGE_KEY, mode);
  }, [mode]);

  const toggleColorMode = useCallback(() => {
    setMode((prev) => (prev === "light" ? "dark" : "light"));
  }, []);

  return (
    <ColorModeContext.Provider value={{ mode, toggleColorMode }}>
      {children}
    </ColorModeContext.Provider>
  );
}

export function useColorMode(): ColorModeContextValue {
  const ctx = useContext(ColorModeContext);
  if (!ctx) {
    throw new Error("useColorMode must be used within a ColorModeProvider");
  }
  return ctx;
}
