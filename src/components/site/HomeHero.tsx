import { useEffect, useRef } from "react";
import { HomeIntake } from "./HomeIntake";
import { ContactLines } from "./ContactLines";

/**
 * Layered Los Angeles skyline hero. On wide screens the stage pins briefly
 * while the three skyline layers push in at different rates and a restaurant
 * dining room fades in. The layers are styled directly from a scroll handler,
 * eased frame to frame, so the motion costs no React re-renders and no style
 * recalculation of the form. Small screens and visitors who prefer reduced
 * motion get the static first frame.
 */
export function HomeHero() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const fit = el.querySelector<HTMLElement>(".ph-hero-fit");
    const sky = el.querySelector<HTMLElement>(".ph-layer-sky");
    const far = el.querySelector<HTMLElement>(".ph-layer-far");
    const fg = el.querySelector<HTMLElement>(".ph-layer-fg");
    const dining = el.querySelector<HTMLElement>(".ph-hero-dining");
    if (!fit || !sky || !far || !fg || !dining) return;

    const wide = window.matchMedia("(min-width: 1024px)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    // Below this the card would have to shrink too far to fit the pinned stage.
    const MIN_FIT = 0.74;
    let frame = 0;
    let pinned = false;
    let top = 0;
    let target = 0;
    let shown = 0;

    // Layers only scale, from their bottom edge, so no gap can open under them.
    function paint(p: number) {
      sky!.style.transform = `scale(${(1 + p * 0.03).toFixed(4)})`;
      far!.style.transform = `scale(${(1 + p * 0.09).toFixed(4)})`;
      fg!.style.transform = `scale(${(1 + p * 0.24).toFixed(4)})`;
      dining!.style.opacity = Math.min(1, Math.max(0, (p - 0.35) / 0.45)).toFixed(3);
      const second = p > 0.62 ? "true" : "false";
      if (el!.dataset.second !== second) el!.dataset.second = second;
    }
    // Ease toward the scroll position so wheel steps do not make the layers jump.
    function tick() {
      frame = 0;
      const diff = target - shown;
      shown = Math.abs(diff) < 0.0015 ? target : shown + diff * 0.14;
      paint(shown);
      if (shown !== target) frame = window.requestAnimationFrame(tick);
    }
    function onScroll() {
      const rect = el!.getBoundingClientRect();
      const travel = rect.height - (window.innerHeight - top);
      target = travel > 0 ? Math.min(1, Math.max(0, (top - rect.top) / travel)) : 0;
      if (!frame) frame = window.requestAnimationFrame(tick);
    }
    function unpin() {
      if (!pinned) return;
      pinned = false;
      window.removeEventListener("scroll", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
      frame = 0;
      target = 0;
      shown = 0;
      el!.removeAttribute("data-pin");
      el!.style.removeProperty("--ph-top");
      el!.style.removeProperty("--ph-fit");
      el!.dataset.second = "false";
      for (const node of [sky!, far!, fg!]) node.style.removeProperty("transform");
      dining!.style.removeProperty("opacity");
    }
    // Pin the stage under the sticky header and shrink the copy and card just
    // enough to fit it. If they would not fit, leave the hero static.
    function sync() {
      if (!wide.matches || reduced.matches) return unpin();
      const header = document.querySelector<HTMLElement>(".pa-header");
      top = header ? Math.round(header.offsetHeight) : 0;
      // The card is centred in the stage. Before any scrolling the stage starts
      // lower (below the announcement bar), so size for that position too.
      const heroTop = el!.getBoundingClientRect().top + window.scrollY;
      const room = Math.min(
        window.innerHeight - top - 32,
        window.innerHeight - 24 - 2 * heroTop + top,
      );
      const scale = Math.min(1, room / fit!.offsetHeight);
      if (scale < MIN_FIT) return unpin();
      el!.style.setProperty("--ph-top", `${top}px`);
      el!.style.setProperty("--ph-fit", scale.toFixed(4));
      if (!pinned) {
        pinned = true;
        el!.setAttribute("data-pin", "true");
        window.addEventListener("scroll", onScroll, { passive: true });
      }
      onScroll();
    }

    sync();
    const observer = new ResizeObserver(sync);
    observer.observe(fit);
    window.addEventListener("resize", sync);
    wide.addEventListener("change", sync);
    reduced.addEventListener("change", sync);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", sync);
      wide.removeEventListener("change", sync);
      reduced.removeEventListener("change", sync);
      unpin();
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
          <div className="ph-hero-fit">
            <div className="ph-hero-copy">
              <ContactLines tone="dark" />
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
      </div>
    </section>
  );
}
