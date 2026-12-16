import { useEffect, type RefObject } from "react";

/**
 * Writes --glide (0 to 1) on the element: 0 as it enters the bottom of the
 * screen, 1 once the page is scrolled to its end. CSS turns that into movement.
 * Without JS or with reduced motion the variable is unset and CSS uses 1.
 */
export function useScrollGlide(ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      const vh = window.innerHeight;
      const top = el.getBoundingClientRect().top;
      const remaining = document.documentElement.scrollHeight - (window.scrollY + vh);
      const restTop = top - remaining; // where the element sits at the end of the page
      const span = vh - restTop;
      const progress = span <= 0 ? 1 : Math.min(Math.max((vh - top) / span, 0), 1);
      el.style.setProperty("--glide", progress.toFixed(4));
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
      el.style.removeProperty("--glide");
    };
  }, [ref]);
}
