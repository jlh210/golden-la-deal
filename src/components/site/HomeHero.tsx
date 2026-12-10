import { useEffect, useRef } from "react";
import { HomeIntake } from "./HomeIntake";

/**
 * Layered Los Angeles skyline hero. On wide screens the stage pins briefly
 * while the three skyline layers move at different speeds and a restaurant
 * dining room fades in. Scroll progress is written to the --p custom property
 * (0 to 1) so the motion costs no React re-renders. Small screens and visitors
 * who prefer reduced motion get the static first frame.
 */
export function HomeHero() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const wide = window.matchMedia("(min-width: 1024px)");
    // Pin only where the whole intake card fits inside the pinned stage.
    const tall = window.matchMedia("(min-height: 880px)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let active = false;

    function update() {
      frame = 0;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const top = parseFloat(el.style.getPropertyValue("--ph-top")) || 0;
      // Pinned: progress across the extra scroll. Not pinned: progress as the
      // hero scrolls out from under the header.
      const travel =
        el.dataset.pin === "true" ? rect.height - (window.innerHeight - top) : rect.height * 0.85;
      const p = travel > 0 ? Math.min(1, Math.max(0, (top - rect.top) / travel)) : 0;
      el.style.setProperty("--p", p.toFixed(4));
      const second = p > 0.5 ? "true" : "false";
      if (el.dataset.second !== second) el.dataset.second = second;
    }
    // The stage pins just below the sticky site header.
    function measure() {
      const header = document.querySelector<HTMLElement>(".pa-header");
      el?.style.setProperty("--ph-top", `${header ? Math.round(header.offsetHeight) : 0}px`);
    }
    function syncPin() {
      if (tall.matches) el?.setAttribute("data-pin", "true");
      else el?.removeAttribute("data-pin");
    }
    function onResize() {
      syncPin();
      measure();
      onScroll();
    }
    function onScroll() {
      if (!frame) frame = window.requestAnimationFrame(update);
    }
    function start() {
      if (active) return;
      active = true;
      el?.setAttribute("data-motion", "true");
      syncPin();
      measure();
      window.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("resize", onResize);
      update();
    }
    function stop() {
      if (!active) return;
      active = false;
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      if (frame) window.cancelAnimationFrame(frame);
      frame = 0;
      el?.removeAttribute("data-motion");
      el?.removeAttribute("data-pin");
      el?.style.removeProperty("--p");
      el?.style.removeProperty("--ph-top");
      if (el) el.dataset.second = "false";
    }
    function sync() {
      if (wide.matches && !reduced.matches) start();
      else stop();
    }

    sync();
    wide.addEventListener("change", sync);
    reduced.addEventListener("change", sync);
    return () => {
      wide.removeEventListener("change", sync);
      reduced.removeEventListener("change", sync);
      stop();
    };
  }, []);

  return (
    <section ref={sectionRef} className="ph-hero" aria-labelledby="home-title" data-second="false">
      <div className="ph-hero-stage">
        <img
          className="ph-layer ph-layer-sky"
          src="/images/home/skyline-sky.webp"
          width={2576}
          height={1104}
          alt=""
          aria-hidden="true"
        />
        <img
          className="ph-layer ph-layer-far"
          src="/images/home/skyline-far.webp"
          width={2576}
          height={1104}
          alt=""
          aria-hidden="true"
        />
        <img
          className="ph-layer ph-layer-fg"
          src="/images/home/skyline-fg.webp"
          width={2576}
          height={1104}
          fetchPriority="high"
          alt="Downtown Los Angeles skyline in warm evening light"
        />
        <div className="ph-hero-scrim" aria-hidden="true" />
        <div className="ph-hero-dining" aria-hidden="true">
          <img
            src="/images/home/dining-room.webp"
            width={1600}
            height={1200}
            loading="lazy"
            alt=""
          />
        </div>

        <div className="pa-shell ph-hero-inner">
          <div className="ph-hero-copy">
            <p className="ph-hero-eyebrow">
              “Full Service” Premier Restaurant Business Advisory Firm &amp; Brokerage
            </p>
            <h1 id="home-title" className="sr-only">
              Restaurant Business Broker in Los Angeles, CA – Penthouse Advisors Inc.
            </h1>
            <div className="ph-hero-headlines" aria-hidden="false">
              <p className="ph-hero-headline ph-hero-headline-a">
                Starting a restaurant deal? <em>Tell us in two taps.</em>
              </p>
              <p className="ph-hero-headline ph-hero-headline-b" aria-hidden="true">
                Restaurants are <em>all we do.</em>
              </p>
            </div>
            <p className="ph-hero-sub">
              Pick what you need. Leave your name, number and email. We take it from there.
            </p>
          </div>
          <HomeIntake />
        </div>
      </div>
    </section>
  );
}
