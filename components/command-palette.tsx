"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Command, Mail, Moon, Sun, UserCheck, FileText, Link as LinkIcon, Home, FolderKanban, Phone } from "lucide-react";
import { profile } from "@/data/profile";
import { useTheme } from "@/lib/theme-provider";
import { useRecruiterMode } from "@/lib/recruiter-mode-provider";

interface CommandItem {
  id: string;
  label: string;
  action: () => void;
}

export function CommandPalette() {
  const router = useRouter();
  const { resolvedTheme, setTheme } = useTheme();
  const { enabled, setMode } = useRecruiterMode();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");

  useEffect(() => {
    const handler = (event: KeyboardEvent) => {
      const isCommand = (event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k";
      if (isCommand) {
        event.preventDefault();
        setOpen((prev) => !prev);
      }
      if (event.key === "Escape") {
        setOpen(false);
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  const commands = useMemo<CommandItem[]>(() => {
    const base: CommandItem[] = [
      { id: "home", label: "Go to Home", action: () => router.push("/") },
      { id: "projects", label: "Go to Projects", action: () => router.push("/projects") },
      { id: "resume", label: "Open Resume", action: () => router.push("/resume") },
      { id: "contact", label: "Go to Contact", action: () => router.push("/contact") },
      {
        id: "copy-email",
        label: `Copy Email (${profile.personal.email})`,
        action: () => navigator.clipboard.writeText(profile.personal.email),
      },
      {
        id: "copy-phone",
        label: `Copy Phone (${profile.personal.phone})`,
        action: () => navigator.clipboard.writeText(profile.personal.phone),
      },
      {
        id: "toggle-theme",
        label: resolvedTheme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode",
        action: () => setTheme(resolvedTheme === "dark" ? "light" : "dark"),
      },
      {
        id: "toggle-recruiter",
        label: enabled ? "Disable Recruiter Mode" : "Enable Recruiter Mode",
        action: () => setMode(enabled ? "off" : "on"),
      },
    ];

    if (profile.personal.linkedin) {
      base.push({
        id: "linkedin",
        label: "Open LinkedIn",
        action: () => window.open(profile.personal.linkedin, "_blank"),
      });
    }
    if (profile.personal.github) {
      base.push({
        id: "github",
        label: "Open GitHub",
        action: () => window.open(profile.personal.github, "_blank"),
      });
    }

    return base;
  }, [router, resolvedTheme, setTheme, enabled, setMode]);

  const filtered = commands.filter((item) => item.label.toLowerCase().includes(query.toLowerCase()));

  if (!open) {
    return null;
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/40 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
      onClick={() => setOpen(false)}
    >
      <div
        className="w-full max-w-lg rounded-xl border border-border bg-card shadow-xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-border px-4 py-3">
          <Command className="h-4 w-4 text-muted-foreground" />
          <input
            autoFocus
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search actions..."
            className="flex-1 bg-transparent text-sm focus:outline-none"
          />
          <span className="text-xs text-muted-foreground">Esc</span>
        </div>
        <div className="max-h-72 overflow-y-auto py-2">
          {filtered.length === 0 && (
            <div className="px-4 py-3 text-sm text-muted-foreground">No results found.</div>
          )}
          {filtered.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                item.action();
                setOpen(false);
                setQuery("");
              }}
              className="flex w-full items-center gap-3 px-4 py-2 text-left text-sm hover:bg-accent"
            >
              <span className="text-muted-foreground">
                {item.id === "home" && <Home className="h-4 w-4" />}
                {item.id === "projects" && <FolderKanban className="h-4 w-4" />}
                {item.id === "resume" && <FileText className="h-4 w-4" />}
                {item.id === "contact" && <Mail className="h-4 w-4" />}
                {item.id === "copy-email" && <Mail className="h-4 w-4" />}
                {item.id === "copy-phone" && <Phone className="h-4 w-4" />}
                {item.id === "linkedin" && <LinkIcon className="h-4 w-4" />}
                {item.id === "github" && <LinkIcon className="h-4 w-4" />}
                {item.id === "toggle-theme" && (resolvedTheme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />)}
                {item.id === "toggle-recruiter" && <UserCheck className="h-4 w-4" />}
              </span>
              {item.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
