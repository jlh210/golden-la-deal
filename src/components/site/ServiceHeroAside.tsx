import { useEffect, useRef, useState } from "react";
import { useLocation } from "@tanstack/react-router";
import { ArrowDown, ArrowUp } from "lucide-react";
import { LeadForm } from "./LeadForm";
import { serviceHeroFor, type ServiceHero } from "@/lib/service-hero";

/** The hero image and lead form settings for the current service page, if any. */
export function useServiceHero(): ServiceHero | undefined {
  const pathname = useLocation({ select: (l) => l.pathname });
  return serviceHeroFor(pathname);
}

/**
 * Right-hand column of a service page hero: a photo for the service with the
 * full lead form over it (the same form as the contact page, so the lead is
 * logged with its page and goes on to Calendly). Pages that already carry a
 * lead form lower down get the photo and a button to it instead. Once the form
 * is out of view, a "Book a consultation" button stays on screen and jumps to it.
 */
export function ServiceHeroAside({ hero }: { hero: ServiceHero }) {
  const ref = useRef<HTMLDivElement>(null);
  const [away, setAway] = useState(false);
  const [above, setAbove] = useState(false);

  useEffect(() => {
    const target = hero.formBelow ? document.getElementById("lead-form") : ref.current;
    if (!target || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(([entry]) => {
      setAway(!entry.isIntersecting);
      setAbove(entry.boundingClientRect.top < 0);
    });
    observer.observe(target);
    return () => observer.disconnect();
  }, [hero.formBelow]);

  return (
    <>
      <div
        ref={ref}
        id={hero.formBelow ? undefined : "lead-form"}
        className={`ph-svc-aside${hero.formBelow ? " ph-svc-aside-photo" : ""}`}
      >
        <img src={hero.image} alt={hero.alt} width={900} height={1194} fetchPriority="high" />
        {hero.formBelow ? (
          <a href="#lead-form" className="ph-gold-button ph-svc-aside-link">
            Go to the inquiry form <ArrowDown size={16} aria-hidden="true" />
          </a>
        ) : (
          <div className="ph-svc-form">
            <LeadForm serviceNeeded={hero.service} title={hero.formTitle} />
          </div>
        )}
      </div>
      {away && (
        <a href="#lead-form" className="ph-svc-jump">
          Book a consultation
          {above ? (
            <ArrowUp size={16} aria-hidden="true" />
          ) : (
            <ArrowDown size={16} aria-hidden="true" />
          )}
        </a>
      )}
    </>
  );
}
