import { useEffect } from "react";

const TEXT = "h2, h3, p, li";

/**
 * Fades and lifts each block of text into place as it scrolls into view.
 * Text already on screen at load is left alone, and visitors who prefer
 * reduced motion get no effect. Marks elements with data-reveal only, so
 * React-managed class names are never touched.
 */
export function useScrollReveal(rootSelector: string) {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!("IntersectionObserver" in window)) return;

    const timers = new Set<number>();
    const pending = new Set<HTMLElement>();
    const observer = new IntersectionObserver(
      (entries) => {
        let order = 0;
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const el = entry.target as HTMLElement;
          observer.unobserve(el);
          pending.delete(el);
          const delay = Math.min(order++, 5) * 70;
          el.style.transitionDelay = `${delay}ms`;
          el.dataset["reveal"] = "in";
          // Hand the element back to its own styles once it has settled.
          const timer = window.setTimeout(() => {
            timers.delete(timer);
            delete el.dataset["reveal"];
            el.style.transitionDelay = "";
          }, delay + 900);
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
        delete el.dataset["reveal"];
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
      for (const el of document.querySelectorAll<HTMLElement>("[data-reveal]")) {
        delete el.dataset["reveal"];
        el.style.transitionDelay = "";
      }
    };
  }, [rootSelector]);
}
