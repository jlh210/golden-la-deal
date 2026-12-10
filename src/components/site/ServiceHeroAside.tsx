import { useEffect, useRef, useState } from "react";
import { useLocation } from "@tanstack/react-router";
import { ArrowUp } from "lucide-react";
import { HomeIntake } from "./HomeIntake";
import { serviceHeroFor, type ServiceHero } from "@/lib/service-hero";

/** The hero image and quick intake for the current service page, if it has one. */
export function useServiceHero(): ServiceHero | undefined {
  const pathname = useLocation({ select: (l) => l.pathname });
  return serviceHeroFor(pathname);
}

/**
 * Right-hand column of a service page hero: a photo for the service with the
 * quick intake card over it. Once the card scrolls out of view, a small
 * "Get the link" button stays on screen and jumps back to it.
 */
export function ServiceHeroAside({ hero }: { hero: ServiceHero }) {
  const ref = useRef<HTMLDivElement>(null);
  const [away, setAway] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(([entry]) => setAway(!entry.isIntersecting));
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <div ref={ref} id="quick-intake" className="ph-svc-aside">
        <img src={hero.image} alt={hero.alt} width={900} height={1194} fetchPriority="high" />
        <HomeIntake
          source="Service page quick intake"
          preset={hero.service ? { label: hero.service, value: hero.service } : undefined}
        />
      </div>
      {away && (
        <a href="#quick-intake" className="ph-svc-jump">
          Get the link <ArrowUp size={16} aria-hidden="true" />
        </a>
      )}
    </>
  );
}
