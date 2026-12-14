import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { SiteLayout, PHONE, PHONE_HREF, EMAIL, EMAIL_HREF, HOURS } from "@/components/site/Layout";
import {
  CONSULTATION_LABEL,
  CONSULTATION_TAB_DETAIL,
  CONSULTATION_TAB_TITLE,
} from "@/lib/consultation";
import { HomeHero } from "@/components/site/HomeHero";
import { CountUp } from "@/components/site/CountUp";
import { listings } from "@/lib/listings";
import { listingImageProps } from "@/lib/listing-images";
import { SITE_URL, ORG_ID, WEBSITE_ID } from "@/lib/seo";

const title = "Restaurant Business Broker Los Angeles, CA | Penthouse Advisors Inc.";
const description =
  "Penthouse Advisors Inc. is a restaurant business broker in Los Angeles, CA. Buy, sell and navigate restaurant transactions across LA County, with acquisitions, leasing, licensing and permitting coordinated by one firm.";
const services = [
  {
    title: "Restaurant Leasing",
    body: "Evaluate restaurant spaces and lease terms, from second-generation premises to landlord discussions and assignment considerations.",
    to: "/restaurant-leasing",
    label: "Explore restaurant leasing",
    image: "/images/home/svc-leasing.webp",
    alt: "Empty second-generation restaurant space with brick walls and large windows",
  },
  {
    title: "Restaurant Consulting",
    body: "Work through acquisition questions, transaction obstacles and decisions affecting your restaurant with a defined advisory scope.",
    to: "/restaurant-consulting",
    label: "Explore restaurant consulting",
    image: "/images/home/svc-consulting.webp",
    alt: "Laptop and restaurant floor plan on a booth table",
  },
  {
    title: "ABC / Liquor License Transfers",
    body: "Coordinate restaurant license applications and transfers while identifying the state and local approvals relevant to your plans.",
    to: "/alcohol-licensing",
    label: "Explore licensing support",
    image: "/images/home/svc-licensing.webp",
    alt: "Wine and beer glasses on a restaurant bar counter",
  },
  {
    title: "Restaurant Permitting",
    body: "Navigate health permitting, ownership-change requirements, plan check and inspection coordination for restaurant premises.",
    to: "/health-permitting",
    label: "Explore permitting support",
    image: "/images/home/svc-permitting.webp",
    alt: "Clean commercial restaurant kitchen with stainless steel prep tables and range hood",
  },
];
const stats = [
  { to: 100, suffix: "+", unit: "", label: "Restaurants partnered with" },
  {
    to: 20,
    suffix: "+",
    unit: "years",
    label: "Of expertise, with every engagement led directly by an owner-partner",
  },
  {
    to: 4,
    suffix: "",
    unit: "",
    label: "DRE-licensed team members, including the Broker of Record",
  },
  { to: 7, suffix: "", unit: "days", label: `${HOURS}, servicing Los Angeles County` },
];
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: SITE_URL },
      { property: "og:type", content: "website" },
      { property: "og:image", content: `${SITE_URL}/android-chrome-512x512.png` },
      { property: "og:image:width", content: "512" },
      { property: "og:image:height", content: "512" },
      { property: "og:image:alt", content: "Penthouse Advisors brand mark" },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: `${SITE_URL}/android-chrome-512x512.png` },
      { name: "twitter:image:alt", content: "Penthouse Advisors brand mark" },
    ],
    links: [{ rel: "canonical", href: SITE_URL }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebPage",
          "@id": `${SITE_URL}/#webpage`,
          url: SITE_URL,
          name: title,
          description,
          isPartOf: { "@id": WEBSITE_ID },
          about: { "@id": ORG_ID },
          mainEntity: { "@id": ORG_ID },
        }),
      },
    ],
  }),
  component: HomePage,
});
function EditorialLink({ to, children }: { to: string; children: React.ReactNode }) {
  return (
    <Link to={to} className="pa-text-link">
      {children}
      <ArrowUpRight size={17} aria-hidden="true" />
    </Link>
  );
}
function HomePage() {
  const featured = listings.slice(0, 3);
  return (
    <SiteLayout>
      <div className="pa-home">
        <HomeHero />

        <section className="ph-stats" aria-label="Penthouse Advisors at a glance">
          <div className="pa-shell ph-stats-grid">
            {stats.map((s) => (
              <div key={s.label}>
                <p className="ph-stat-num">
                  <CountUp to={s.to} suffix={s.suffix} />
                  {s.unit && <span className="ph-stat-unit">{s.unit}</span>}
                </p>
                <p className="ph-stat-label">{s.label}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="ph-advisory" aria-labelledby="services-title">
          <div className="pa-shell">
            <p className="ph-kicker ph-kicker-light">Los Angeles County</p>
            <h2 id="services-title">Full Restaurant Advisory Services</h2>
            <p className="ph-advisory-lead">
              For every phase of building, selling, and maintaining a restaurant in Los Angeles
            </p>
            <div className="ph-tiles">
              {services.map((s, i) => (
                <article key={s.to} className="ph-tile ph-reveal">
                  <img src={s.image} alt={s.alt} width={900} height={1194} loading="lazy" />
                  <div className="ph-tile-body">
                    <span className="ph-tile-index">0{i + 1}</span>
                    <h3>{s.title}</h3>
                    <p>{s.body}</p>
                    <Link to={s.to} className="ph-gold-button">
                      {s.label}
                    </Link>
                  </div>
                </article>
              ))}
            </div>
            <div className="ph-consult ph-reveal">
              <img
                src="/images/home/consult-desk.webp"
                alt=""
                aria-hidden="true"
                width={900}
                height={1194}
                loading="lazy"
              />
              <div>
                <h3>30-Minute Consultation</h3>
                <p>{CONSULTATION_TAB_DETAIL}</p>
              </div>
              <Link to="/contact" className="ph-gold-button">
                {CONSULTATION_TAB_TITLE}
              </Link>
            </div>
          </div>
        </section>

        <section className="ph-listings" aria-labelledby="listings-title">
          <div className="pa-shell">
            <div className="ph-listings-head">
              <div>
                <p className="ph-kicker">
                  Live Opportunities · {listings.length}{" "}
                  {listings.length === 1 ? "listing" : "listings"}
                </p>
                <h2 id="listings-title">Restaurants For Sale Los Angeles County</h2>
              </div>
              <Link to="/restaurants-for-sale" className="pa-secondary-link pa-secondary-link--strong">
                View restaurants and businesses for sale
              </Link>
            </div>
            <div className="ph-rail">
              {featured.map((l) => (
                <Link
                  key={l.slug}
                  to="/restaurants-for-sale/$slug"
                  params={{ slug: l.slug }}
                  className="ph-pan"
                >
                  {l.images?.[0] && (
                    <img
                      {...listingImageProps(l.images[0], "(max-width: 1023px) 100vw, 640px")}
                      alt={l.title}
                      loading="lazy"
                    />
                  )}
                  <div className="ph-pan-body">
                    <p className="ph-pan-meta">
                      {[l.id, l.type, l.badge !== l.type && l.badge].filter(Boolean).join(" · ")}
                    </p>
                    {l.price && <p className="ph-pan-price">{l.price}</p>}
                    <h3>{l.title}</h3>
                    <div className="ph-pan-more">
                      <p>
                        {[l.location, l.sqft].filter(Boolean).join(" · ")}
                        {l.priceNote && (
                          <>
                            <br />
                            {l.priceNote}
                          </>
                        )}
                      </p>
                      <span className="ph-gold-button">View Full Listing</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
            <div className="ph-listings-foot">
              <p>
                <strong>Looking for something specific?</strong> Tell us your budget, area, and
                concept - we'll source it off-market.
              </p>
              <div>
                <Link to="/sell-your-restaurant" className="ph-gold-button">
                  Get my restaurant listed
                </Link>
                <Link to="/buy-a-restaurant" className="ph-dark-button">
                  Buy a restaurant
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section className="pa-intent-section" aria-labelledby="intent-title">
          <div className="pa-shell">
            <div className="pa-section-head">
              <h2 id="intent-title">Buying or selling a restaurant?</h2>
            </div>
            <div className="pa-intent-grid">
              <article>
                <p className="pa-kicker">For buyers</p>
                <h3>
                  Find the opportunity.
                  <br />
                  <em>Understand the details.</em>
                </h3>
                <p>
                  A restaurant purchase starts with the right questions. Assess opportunities,
                  prepare your buyer profile and review the business, lease and licensing
                  considerations before committing to the next step.
                </p>
                <ul>
                  <li>Opportunity assessment and buyer qualification</li>
                  <li>Due diligence, lease and licensing coordination</li>
                  <li>Transaction and closing support</li>
                </ul>
                <EditorialLink to="/buy-a-restaurant">Explore Buying a Restaurant</EditorialLink>
                <Link to="/restaurants-for-sale" className="pa-secondary-link pa-secondary-link--strong">
                  View restaurants and businesses for sale
                </Link>
              </article>
              <article>
                <p className="pa-kicker">For sellers</p>
                <h3>
                  Prepare your exit.
                  <br />
                  <em>Protect the process.</em>
                </h3>
                <p>
                  Bring your restaurant to market with a considered valuation and a clear plan.
                  Prepare the information buyers need, approach marketing confidentially and
                  coordinate the details that connect an offer to closing.
                </p>
                <ul>
                  <li>Valuation and sale preparation</li>
                  <li>Confidential positioning and buyer qualification</li>
                  <li>Lease assignment, licensing and closing coordination</li>
                </ul>
                <EditorialLink to="/sell-your-restaurant">
                  Explore Selling a Restaurant
                </EditorialLink>
                <Link
                  to="/contact"
                  search={{ service: "Selling my restaurant" }}
                  className="pa-secondary-link"
                >
                  Discuss selling your restaurant
                </Link>
              </article>
            </div>
            <div className="pa-authority-links">
              <EditorialLink to="/agents">Meet the Advisors</EditorialLink>
              <EditorialLink to="/about">About Penthouse Advisors</EditorialLink>
            </div>
          </div>
        </section>

        <section className="ph-story" aria-label="Client story">
          <div className="pa-shell">
            <figure className="ph-reveal">
              <div className="ph-story-side">
                <p className="ph-kicker">Client story</p>
                <ul>
                  <li>Health Department</li>
                  <li>City Planning</li>
                  <li>Beer and wine licensing</li>
                </ul>
              </div>
              <div className="ph-story-main">
                <blockquote>
                  “Penthouse Advisors saved us dozens of hours navigating the Health Department,
                  City Planning, and beer and wine licensing after our restaurant was red tagged.
                  Their expertise made a complicated process manageable. Now, as we open our second
                  restaurant, they are the team we trust to get things done right.”
                </blockquote>
                <figcaption>
                  <span className="ph-story-name">Elias Safar</span>
                  <span>Chef Eli Inc. · Founder of Pasta Amore</span>
                </figcaption>
              </div>
            </figure>
          </div>
        </section>

        <section className="ph-book" aria-labelledby="book-title">
          <div className="pa-shell ph-book-grid">
            <div>
              <p className="ph-kicker ph-kicker-light">Book a consultation</p>
              <h2 id="book-title">Need Business Advise &amp; Solutions, Fast?</h2>
              <p className="ph-book-lead">
                Click “
                <Link to="/contact" className="underline hover:opacity-80">
                  Have Questions
                </Link>
                ” to Book a 30-Minute $35 mobile-to-mobile consultation for real answers on
                restaurants, properties, and city matters.
              </p>
              <Link to="/contact" className="ph-gold-button ph-gold-button-lg">
                {CONSULTATION_LABEL}
                <ArrowUpRight size={18} aria-hidden="true" />
              </Link>
            </div>
            <div className="ph-book-panel">
              <p className="ph-kicker ph-kicker-light">Other Matters</p>
              <p>Call or Text:</p>
              <a href={PHONE_HREF} className="ph-book-phone">
                {PHONE}
              </a>
              <a href={EMAIL_HREF} className="break-all hover:underline">
                {EMAIL}
              </a>
              <p>{HOURS}</p>
            </div>
          </div>
          <p className="pa-shell ph-book-sign">
            Thank you, Richard Stein COO · Roschard Paticchio-Stein CEO
          </p>
        </section>
      </div>
    </SiteLayout>
  );
}
