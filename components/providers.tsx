"use client";

import { MotionConfig } from "framer-motion";
import { ThemeProvider } from "@/lib/theme-provider";
import { RecruiterModeProvider, useRecruiterMode } from "@/lib/recruiter-mode-provider";

function MotionWrapper({ children }: { children: React.ReactNode }) {
  const { enabled } = useRecruiterMode();

  return <MotionConfig reducedMotion={enabled ? "always" : "user"}>{children}</MotionConfig>;
}

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider>
      <RecruiterModeProvider>
        <MotionWrapper>{children}</MotionWrapper>
      </RecruiterModeProvider>
    </ThemeProvider>
  );
}
