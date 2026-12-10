import { useEffect, useRef } from "react";

/**
 * Renders the final number in the HTML (so crawlers and no-JS visitors read
 * it), then counts up from zero with a brief flicker the first time it scrolls
 * into view. Skipped when the visitor prefers reduced motion.
 */
export function CountUp({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const duration = 1600;

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        observer.disconnect();
        el.classList.add("ph-flick");
        const start = performance.now();
        const tick = (now: number) => {
          const t = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - t, 3);
          el.textContent = `${Math.round(to * eased)}${suffix}`;
          if (t < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.4 },
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      if (frame) cancelAnimationFrame(frame);
      el.textContent = `${to}${suffix}`;
    };
  }, [to, suffix]);

  return (
    <span ref={ref} className="ph-count">
      {to}
      {suffix}
    </span>
  );
}
