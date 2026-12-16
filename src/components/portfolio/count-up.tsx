import { useEffect, useRef } from "react";

/**
 * Shows a figure such as "GHS 2,400" and counts up to it the first time it
 * scrolls into view. Screen readers and visitors who prefer reduced motion
 * get the final figure only.
 */
export function CountUp({ text }: { text: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const node = ref.current?.firstChild;
    const el = ref.current;
    const match = /^(\D*)([\d,]+)(.*)$/.exec(text);
    if (!el || !node || !match) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!("IntersectionObserver" in window)) return;
    // Figures already on screen at load stay as they are.
    if (el.getBoundingClientRect().top < window.innerHeight) return;

    const prefix = match[1] ?? "";
    const target = Number((match[2] ?? "").replaceAll(",", ""));
    const suffix = match[3] ?? "";
    let frame = 0;
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        observer.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const t = Math.min((now - start) / 1400, 1);
          const eased = 1 - (1 - t) ** 3;
          node.nodeValue = prefix + Math.round(target * eased).toLocaleString("en-US") + suffix;
          if (t < 1) frame = window.requestAnimationFrame(tick);
        };
        frame = window.requestAnimationFrame(tick);
      },
      { threshold: 0.4 },
    );
    observer.observe(el);

    return () => {
      observer.disconnect();
      window.cancelAnimationFrame(frame);
      node.nodeValue = text;
    };
  }, [text]);

  return (
    <>
      <span className="sr-only">{text}</span>
      <span ref={ref} aria-hidden="true" className="tabular-nums" data-testid="count-up">
        {text}
      </span>
    </>
  );
}
