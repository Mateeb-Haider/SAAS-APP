"use client";

import { Monitor, Moon, Sun } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

export type ThemeChoice = "light" | "dark" | "system";

export const THEME_STORAGE_KEY = "eduvoice-theme";

const options: { value: ThemeChoice; label: string; Icon: typeof Sun }[] = [
  { value: "light", label: "Light", Icon: Sun },
  { value: "dark", label: "Dark", Icon: Moon },
  { value: "system", label: "System", Icon: Monitor },
];

const readStoredTheme = (): ThemeChoice => {
  try {
    const stored = localStorage.getItem(THEME_STORAGE_KEY);
    if (stored === "light" || stored === "dark" || stored === "system") return stored;
  } catch {
    // Storage can be blocked (private mode); fall back to the system setting.
  }
  return "system";
};

const applyTheme = (choice: ThemeChoice) => {
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  const dark = choice === "dark" || (choice === "system" && prefersDark);
  const root = document.documentElement;
  root.classList.toggle("dark", dark);
  root.style.colorScheme = dark ? "dark" : "light";
};

/** Light / Dark / System switcher. The initial class is set by the inline script in app/layout.tsx. */
const ThemeToggle = () => {
  const [choice, setChoice] = useState<ThemeChoice>("system");
  const [resolvedDark, setResolvedDark] = useState(false);
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setChoice(readStoredTheme());
    setResolvedDark(document.documentElement.classList.contains("dark"));
  }, []);

  // Follow the OS setting live while "System" is selected.
  useEffect(() => {
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = () => {
      if (readStoredTheme() === "system") {
        applyTheme("system");
        setResolvedDark(media.matches);
      }
    };
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onClick = (e: MouseEvent) => {
      if (!wrapRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const select = useCallback((next: ThemeChoice) => {
    try {
      localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {
      // Ignore: the choice still applies for this visit.
    }
    const root = document.documentElement;
    root.classList.add("theme-switching");
    applyTheme(next);
    setChoice(next);
    setResolvedDark(root.classList.contains("dark"));
    setOpen(false);
    window.setTimeout(() => root.classList.remove("theme-switching"), 400);
  }, []);

  const CurrentIcon = choice === "system" ? Monitor : resolvedDark ? Moon : Sun;

  return (
    <div ref={wrapRef} className="theme-toggle">
      <button
        type="button"
        className="theme-toggle-btn"
        aria-label={`Theme: ${choice}. Change theme`}
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
      >
        <CurrentIcon size={18} strokeWidth={1.9} />
      </button>

      {open && (
        <div role="menu" className="theme-menu">
          {options.map(({ value, label, Icon }) => (
            <button
              key={value}
              type="button"
              role="menuitemradio"
              aria-checked={choice === value}
              className={cn("theme-menu-item", choice === value && "is-active")}
              onClick={() => select(value)}
            >
              <Icon size={16} strokeWidth={1.9} />
              {label}
              {choice === value && <span className="theme-menu-check" aria-hidden="true">✓</span>}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default ThemeToggle;
