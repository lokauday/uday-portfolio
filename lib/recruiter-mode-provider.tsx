"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";

type RecruiterMode = "on" | "off";

interface RecruiterModeContextValue {
  mode: RecruiterMode;
  setMode: (mode: RecruiterMode) => void;
  enabled: boolean;
}

const RecruiterModeContext = createContext<RecruiterModeContextValue | undefined>(undefined);

export function RecruiterModeProvider({ children }: { children: React.ReactNode }) {
  const [mode, setModeState] = useState<RecruiterMode>("off");

  useEffect(() => {
    const stored = window.localStorage.getItem("recruiter-mode") as RecruiterMode | null;
    if (stored) {
      setModeState(stored);
    }
  }, []);

  useEffect(() => {
    const root = window.document.documentElement;
    if (mode === "on") {
      root.classList.add("recruiter-mode");
    } else {
      root.classList.remove("recruiter-mode");
    }
  }, [mode]);

  const setMode = (next: RecruiterMode) => {
    setModeState(next);
    window.localStorage.setItem("recruiter-mode", next);
  };

  const value = useMemo(
    () => ({
      mode,
      setMode,
      enabled: mode === "on",
    }),
    [mode]
  );

  return <RecruiterModeContext.Provider value={value}>{children}</RecruiterModeContext.Provider>;
}

export function useRecruiterMode() {
  const context = useContext(RecruiterModeContext);
  if (!context) {
    throw new Error("useRecruiterMode must be used within RecruiterModeProvider");
  }
  return context;
}
