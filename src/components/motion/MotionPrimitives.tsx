"use client";

import { useEffect, useRef, useState } from "react";

const DIGITS = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"] as const;
const DECODE_GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/+-_";

function useInViewOnce(ref: React.RefObject<HTMLElement | null>, threshold = 0.25) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      const id = requestAnimationFrame(() => setVisible(true));
      return () => cancelAnimationFrame(id);
    }

    const isDesktopPin = window.matchMedia(
      "(min-width: 1024px) and (pointer: fine) and (min-height: 600px)"
    ).matches;

    const hostSection = el.closest("section") as HTMLElement | null;
    if (isDesktopPin && hostSection && hostSection.hasAttribute("data-sec-shared")) {
      if (hostSection.dataset.secState === "in") {
        const id = requestAnimationFrame(() => setVisible(true));
        return () => cancelAnimationFrame(id);
      }

      const checkHost = () => {
        if (hostSection.dataset.secState === "in") {
          setVisible(true);
          return true;
        }
        return false;
      };

      const mo = new MutationObserver(() => {
        if (checkHost()) mo.disconnect();
      });
      mo.observe(hostSection, { attributes: true, attributeFilter: ["data-sec-state"] });

      const onSlideOpen = () => {
        if (checkHost()) mo.disconnect();
      };
      window.addEventListener("sd-slide-open", onSlideOpen);

      return () => {
        mo.disconnect();
        window.removeEventListener("sd-slide-open", onSlideOpen);
      };
    }

    // Mobile, tablet & landscape: genuinely animate on scroll entry (never pre-play at y=0, never stall!)
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: isDesktopPin ? Math.max(0.25, threshold) : 0.1 }
    );
    observer.observe(el);

    const fallback = () => {
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const atBottom =
        window.scrollY + vh >= document.documentElement.scrollHeight - 32;
      if ((r.top < vh * (isDesktopPin ? 0.6 : 0.92) && r.bottom > 0) || (atBottom && r.top < vh)) {
        setVisible(true);
        observer.disconnect();
      }
    };
    fallback();
    window.addEventListener("scroll", fallback, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", fallback);
    };
  }, [ref, threshold]);

  return visible;
}

interface OdometerNumberProps {
  value: number;
  pad?: number;
  prefix?: string;
  suffix?: string;
  className?: string;
}

/**
 * Smooth rolling vertical digit odometer triggered on scroll entry.
 * Uses GPU `translate3d` over a 0-9 digit strip with tabular-nums stability.
 */
export function OdometerNumber({
  value,
  pad = 0,
  prefix = "",
  suffix = "",
  className = "",
}: OdometerNumberProps) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const visible = useInViewOnce(ref, 0.2);

  const raw = String(Math.max(0, Math.round(value))).padStart(pad, "0");
  const chars = raw.split("");

  return (
    <span
      ref={ref}
      aria-label={`${prefix}${raw}${suffix}`}
      className={`inline-flex items-baseline tabular-nums leading-none ${className}`}
    >
      {prefix && <span aria-hidden="true">{prefix}</span>}
      <span aria-hidden="true" className="inline-flex overflow-hidden leading-none">
        {chars.map((ch, idx) => {
          const digit = Number(ch);
          if (Number.isNaN(digit)) return <span key={idx}>{ch}</span>;
          const delayMs = idx * 65;
          return (
            <span
              key={idx}
              className="relative inline-block h-[1.08em] w-[0.64em] overflow-hidden align-baseline"
            >
              <span
                style={{
                  transform: visible
                    ? `translate3d(0, -${digit * 10}%, 0)`
                    : "translate3d(0, 0%, 0)",
                  transitionDelay: `${delayMs}ms`,
                }}
                className="flex flex-col items-center transition-transform duration-[720ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
              >
                {DIGITS.map((d) => (
                  <span
                    key={d}
                    className="flex h-[1.08em] items-center justify-center leading-none"
                  >
                    {d}
                  </span>
                ))}
              </span>
            </span>
          );
        })}
      </span>
      {suffix && <span aria-hidden="true">{suffix}</span>}
    </span>
  );
}

interface TextDecodeProps {
  text: string;
  className?: string;
  durationMs?: number;
  replayOnHover?: boolean;
}

/**
 * Crisp architectural scramble-to-text decode effect.
 * SEO & screen-reader safe (full target text always preserved via sr-only).
 */
export function TextDecode({
  text,
  className = "",
  durationMs = 460,
  replayOnHover = false,
}: TextDecodeProps) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const visible = useInViewOnce(ref, 0.2);
  const [display, setDisplay] = useState(text);
  const [nonce, setNonce] = useState(0);
  const hasPlayedRef = useRef(false);

  useEffect(() => {
    if (!visible) return;
    if (hasPlayedRef.current && nonce === 0) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      hasPlayedRef.current = true;
      return;
    }

    hasPlayedRef.current = true;
    let rafId = 0;
    const start = performance.now();
    const len = text.length;

    const step = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(1, elapsed / durationMs);
      const lockedCount = Math.floor(progress * len);

      let out = "";
      for (let i = 0; i < len; i++) {
        const ch = text[i];
        if (ch === " " || ch === "·" || ch === "." || ch === "," || ch === "—") {
          out += ch;
        } else if (i < lockedCount) {
          out += ch;
        } else {
          const idx = Math.floor((elapsed * 0.045 + i * 7.3) % DECODE_GLYPHS.length);
          out += DECODE_GLYPHS[idx];
        }
      }
      setDisplay(out);

      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      } else {
        setDisplay(text);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [visible, text, durationMs, nonce]);

  return (
    <span
      ref={ref}
      onMouseEnter={replayOnHover ? () => setNonce((n) => n + 1) : undefined}
      className={className}
    >
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">{display}</span>
    </span>
  );
}

interface WordMaskRevealProps {
  text: string;
  className?: string;
  delayMs?: number;
  staggerMs?: number;
}

/**
 * Masked word-by-word upward title reveal (pure CSS GPU transform transition, 0 rAF loops).
 * SEO & screen-reader safe (full target text exposed via sr-only).
 */
export function WordMaskReveal({
  text,
  className = "",
  delayMs = 0,
  staggerMs = 45,
}: WordMaskRevealProps) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const visible = useInViewOnce(ref, 0.15);
  const words = text.split(" ");

  return (
    <span ref={ref} className={`sd-word-mask ${className}`}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((word, idx) => (
          <span
            key={`${word}-${idx}`}
            className="inline-block overflow-hidden align-bottom pb-[0.08em] -mb-[0.08em]"
          >
            <span
              style={{
                transform: visible ? "translate3d(0, 0, 0)" : "translate3d(0, 108%, 0)",
                opacity: visible ? 1 : 0.01,
                transitionDelay: `${delayMs + idx * staggerMs}ms`,
              }}
              className="inline-block transition-[transform,opacity] duration-[540ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
            >
              {word}
            </span>
            {idx < words.length - 1 ? "\u00A0" : ""}
          </span>
        ))}
      </span>
    </span>
  );
}

interface TypewriterTextProps {
  text: string;
  className?: string;
  speedMs?: number;
  startDelayMs?: number;
}

/**
 * Smooth typewriter text reveal with a subtle blinking Solar Ember cursor that fades once complete.
 * Respects `prefers-reduced-motion` and preserves `sr-only` text for accessibility & SEO.
 */
export function TypewriterText({
  text,
  className = "",
  speedMs = 20,
  startDelayMs = 240,
}: TypewriterTextProps) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const visible = useInViewOnce(ref, 0.2);
  const [typed, setTyped] = useState("");
  const [started, setStarted] = useState(false);
  const [done, setDone] = useState(false);
  const startedRef = useRef(false);

  useEffect(() => {
    if (!visible || startedRef.current) return;
    startedRef.current = true;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      const id = requestAnimationFrame(() => {
        setStarted(true);
        setTyped(text);
        setDone(true);
      });
      return () => cancelAnimationFrame(id);
    }

    let idx = 0;
    let timer = 0;
    let interval = 0;

    timer = window.setTimeout(() => {
      setStarted(true);
      setTyped("");
      interval = window.setInterval(() => {
        idx += 1;
        setTyped(text.slice(0, idx));
        if (idx >= text.length) {
          window.clearInterval(interval);
          window.setTimeout(() => setDone(true), 600);
        }
      }, speedMs);
    }, startDelayMs);

    return () => {
      window.clearTimeout(timer);
      window.clearInterval(interval);
    };
  }, [visible, text, speedMs, startDelayMs]);

  return (
    <span ref={ref} className={`relative inline-block ${className}`}>
      {/* Invisible layout placeholder prevents CLS jump while waiting to type, SEO/a11y intact */}
      <span className="sr-only">{text}</span>
      <span aria-hidden="true" className="invisible select-none">
        {text}
      </span>
      <span aria-hidden="true" className="absolute inset-0">
        {started ? typed : ""}
        {started && !done && <span className="sd-type-cursor" />}
      </span>
    </span>
  );
}
