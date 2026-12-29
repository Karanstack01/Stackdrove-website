"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useSyncExternalStore,
} from "react";
import { Lightbulb, LightbulbOff } from "lucide-react";

type Theme = "light" | "dark";
export interface ThemeOrigin {
  x: number;
  y: number;
}

const STORAGE_KEY = "stackdrove_theme_v3";
const THEME_EVENT = "stackdrove-theme-change";

interface ThemeContextValue {
  theme: Theme;
  toggleTheme: (origin?: ThemeOrigin) => void;
  setTheme: (next: Theme, origin?: ThemeOrigin) => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(THEME_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(THEME_EVENT, callback);
  };
}

function getSnapshot(): Theme {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    return saved === "dark" ? "dark" : "light";
  } catch {
    return "light";
  }
}

function getServerSnapshot(): Theme {
  return "light";
}

function applyThemeDom(next: Theme) {
  const root = document.documentElement;
  root.setAttribute("data-theme", next);
  root.classList.toggle("dark", next === "dark");
}

function runWithEclipseTransition(next: Theme, commit: () => void, origin?: ThemeOrigin) {
  if (typeof window === "undefined" || typeof document === "undefined") {
    commit();
    return;
  }

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const docWithVT = document as Document & {
    startViewTransition?: (cb: () => void) => {
      ready: Promise<void>;
      finished: Promise<void>;
    };
  };

  if (reduced || !docWithVT.startViewTransition) {
    applyThemeDom(next);
    commit();
    return;
  }

  const root = document.documentElement;
  const x = origin?.x ?? window.innerWidth - 44;
  const y = origin?.y ?? 36;
  const maxRadius = Math.hypot(
    Math.max(x, window.innerWidth - x),
    Math.max(y, window.innerHeight - y)
  );

  // Freeze per-element color transitions so the snapshot captures crisp final colors instantly
  root.classList.add("sd-theme-instant");

  const transition = docWithVT.startViewTransition(() => {
    applyThemeDom(next);
    commit();
  });

  transition.ready
    .then(() => {
      const anim = root.animate(
        {
          clipPath: [
            `circle(0px at ${x}px ${y}px)`,
            `circle(${maxRadius}px at ${x}px ${y}px)`,
          ],
        },
        {
          duration: 240,
          easing: "cubic-bezier(0.22, 1, 0.36, 1)",
          pseudoElement: "::view-transition-new(root)",
        }
      );
      return anim.finished;
    })
    .catch(() => {
      // ignore interrupted transitions
    })
    .finally(() => {
      root.classList.remove("sd-theme-instant");
    });

  transition.finished.finally(() => {
    root.classList.remove("sd-theme-instant");
  });
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const theme = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  useEffect(() => {
    applyThemeDom(theme);
  }, [theme]);

  const setTheme = useCallback((next: Theme, origin?: ThemeOrigin) => {
    runWithEclipseTransition(
      next,
      () => {
        try {
          window.localStorage.setItem(STORAGE_KEY, next);
          window.dispatchEvent(new Event(THEME_EVENT));
        } catch {
          // ignore storage errors
        }
      },
      origin
    );
  }, []);

  const toggleTheme = useCallback(
    (origin?: ThemeOrigin) => {
      const current = getSnapshot();
      setTheme(current === "dark" ? "light" : "dark", origin);
    },
    [setTheme]
  );

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error("useTheme must be used inside <ThemeProvider>");
  }
  return ctx;
}

export function ThemeToggle({ iconOnly = false }: { iconOnly?: boolean }) {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    toggleTheme({ x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 });
  };

  if (iconOnly) {
    return (
      <button
        type="button"
        onClick={handleClick}
        aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
        className="focus-royal relative inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line-strong bg-surface-2 text-ink transition-colors duration-150 hover:border-brand hover:bg-brand-soft hover:text-brand-text before:absolute before:-inset-1 before:content-['']"
      >
        {isDark ? (
          <LightbulbOff
            className="h-4 w-4 text-muted transition-colors"
            aria-hidden="true"
          />
        ) : (
          <Lightbulb
            className="h-4 w-4 text-brand-text transition-colors"
            aria-hidden="true"
          />
        )}
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
      className="focus-royal inline-flex items-center gap-2 rounded-full border border-line-strong bg-surface-2 p-1 text-xs font-semibold text-ink transition-colors duration-200 hover:border-brand sm:py-1.5 sm:pl-1.5 sm:pr-3.5"
    >
      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-surface text-ink shadow-sm">
        {isDark ? (
          <LightbulbOff className="h-3.5 w-3.5 text-muted" aria-hidden="true" />
        ) : (
          <Lightbulb className="h-3.5 w-3.5 text-brand-text" aria-hidden="true" />
        )}
      </span>
      <span className="hidden whitespace-nowrap sm:inline">
        {isDark ? "Dark" : "Light"}
      </span>
    </button>
  );
}
