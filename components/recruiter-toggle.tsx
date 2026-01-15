"use client";

import { UserCheck } from "lucide-react";
import { useRecruiterMode } from "@/lib/recruiter-mode-provider";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function RecruiterToggle({ compact = false }: { compact?: boolean }) {
  const { enabled, setMode } = useRecruiterMode();

  return (
    <Button
      variant={enabled ? "default" : "outline"}
      size={compact ? "sm" : "default"}
      onClick={() => setMode(enabled ? "off" : "on")}
      className={cn(compact ? "h-8 px-3 text-xs" : "h-9")}
      aria-pressed={enabled}
      aria-label="Toggle Recruiter Mode"
    >
      <UserCheck className="h-4 w-4" />
      <span className="ml-2">Recruiter Mode</span>
    </Button>
  );
}
