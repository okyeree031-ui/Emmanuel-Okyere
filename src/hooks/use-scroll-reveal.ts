import { useEffect } from "react";

const TEXT = "h2, h3, p, li";
/** The CSS has this many line bands for the heading wipe. */
const WIPE_LINES = 6;

/**
 * Fades and lifts each block of text into place as it scrolls into view;
 * section headings (h2) are wiped in line by line instead.
 * Text already on screen at load is left alone, and visitors who prefer
 * reduced motion get no effect. Marks elements with data-reveal only, so
 * React-managed class names are never touched.
 */
export function useScrollReveal(rootSelector: string) {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!("IntersectionObserver" in window)) return;

    const timers = new Set<number>();
    const clear = (el: HTMLElement) => {
      delete el.dataset["reveal"];
      delete el.dataset["wipe"];
      el.style.transitionDelay = "";
      el.style.removeProperty("--lh");
    };
    const pending = new Set<HTMLElement>();
    const observer = new IntersectionObserver(
      (entries) => {
        let order = 0;
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const el = entry.target as HTMLElement;
          observer.unobserve(el);
          pending.delete(el);
          let delay = Math.min(order++, 5) * 70;
          let settle = 900;
          if ("wipe" in el.dataset) {
            // Headings are uncovered line by line; the CSS staggers the lines itself.
            const lineHeight = parseFloat(getComputedStyle(el).lineHeight);
            const lines = Math.round(el.offsetHeight / lineHeight);
            if (lineHeight > 0 && lines >= 1 && lines <= WIPE_LINES) {
              el.style.setProperty("--lh", `${lineHeight}px`);
              delay = 0;
              settle = (lines - 1) * 180 + 900;
            } else {
              delete el.dataset["wipe"];
            }
          }
          if (delay) el.style.transitionDelay = `${delay}ms`;
          el.dataset["reveal"] = "in";
          // Hand the element back to its own styles once it has settled.
          const timer = window.setTimeout(() => {
            timers.delete(timer);
            clear(el);
          }, delay + settle);
          timers.add(timer);
        }
      },
      { threshold: 0.15 },
    );

    const fold = window.innerHeight * 0.92;
    for (const root of document.querySelectorAll<HTMLElement>(rootSelector)) {
      for (const el of root.querySelectorAll<HTMLElement>(TEXT)) {
        // Only the innermost text blocks move, so nothing animates twice.
        if (el.querySelector(TEXT)) continue;
        // Hidden elements never scroll into view, so they are left alone.
        if (el.getClientRects().length === 0) continue;
        if (el.getBoundingClientRect().top < fold) continue;
        el.dataset["reveal"] = "pending";
        if (el.tagName === "H2") el.dataset["wipe"] = "";
        pending.add(el);
        observer.observe(el);
      }
    }

    // Text that was jumped past (a menu link, the End key) shows at once,
    // so nothing above the screen is ever left hidden.
    let frame = 0;
    const showPassed = () => {
      frame = 0;
      const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      for (const el of pending) {
        if (!atEnd && el.getBoundingClientRect().bottom > 0) continue;
        pending.delete(el);
        observer.unobserve(el);
        clear(el);
      }
      if (pending.size === 0) window.removeEventListener("scroll", onScroll);
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(showPassed);
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
      for (const timer of timers) window.clearTimeout(timer);
      for (const el of document.querySelectorAll<HTMLElement>("[data-reveal]")) clear(el);
    };
  }, [rootSelector]);
}
