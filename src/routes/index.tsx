import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import {
  SiteLayout,
  PHONE,
  PHONE_HREF,
  EMAIL,
  EMAIL_HREF,
  HOURS,
} from "@/components/site/Layout";
import { CONSULTATION_LABEL } from "@/lib/consultation";
import { SITE_URL, ORG_ID, WEBSITE_ID } from "@/lib/seo";

const title = "Restaurant Business Broker Los Angeles, CA | Penthouse Advisors Inc.";
const description =
  "Penthouse Advisors Inc. is a restaurant business broker in Los Angeles, CA. Buy, sell and navigate restaurant transactions across LA County, with acquisitions, leasing, licensing and permitting coordinated by one firm.";
const services = [
  {
    title: "Restaurant Acquisitions",
    body: "Assess opportunities, prepare as a buyer and coordinate due diligence, lease considerations and the path to closing.",
    to: "/buy-a-restaurant",
    label: "Explore acquisition advisory",
  },
  {
    title: "Restaurant Dispositions",
    body: "Prepare your restaurant for sale with valuation, confidential positioning, buyer qualification and transaction coordination.",
    to: "/sell-your-restaurant",
    label: "Explore seller advisory",
  },
  {
    title: "Restaurant Leasing",
    body: "Evaluate restaurant spaces and lease terms, from second-generation premises to landlord discussions and assignment considerations.",
    to: "/restaurant-leasing",
    label: "Explore restaurant leasing",
  },
  {
    title: "Restaurant Consulting",
    body: "Work through acquisition questions, transaction obstacles and decisions affecting your restaurant with a defined advisory scope.",
    to: "/restaurant-consulting",
    label: "Explore restaurant consulting",
  },
  {
    title: "ABC / Liquor License Transfers",
    body: "Coordinate restaurant license applications and transfers while identifying the state and local approvals relevant to your plans.",
    to: "/alcohol-licensing",
    label: "Explore licensing support",
  },
  {
    title: "Restaurant Permitting",
    body: "Navigate health permitting, ownership-change requirements, plan check and inspection coordination for restaurant premises.",
    to: "/health-permitting",
    label: "Explore permitting support",
  },
];
const capabilities = [
  {
    title: "Buyer & Seller Representation",
    body: "Acquisition and disposition guidance shaped around the restaurant, the parties and their objectives.",
    to: "/buy-a-restaurant",
    label: "Buyer representation",
  },
  {
    title: "Lease & Landlord Coordination",
    body: "Restaurant leasing, assignments and landlord requirements considered alongside the business transaction.",
    to: "/assignments-rent-abatement",
    label: "Lease coordination",
  },
  {
    title: "Licensing & Permitting",
    body: "ABC licensing, health permitting and restaurant approval processes coordinated with the wider transaction.",
    to: "/licensing-and-permits",
    label: "Licenses and permits",
  },
  {
    title: "Due Diligence & Closing Support",
    body: "Review of business records and transaction details, with the relevant parties kept connected before closing.",
    to: "/business-investigations",
    label: "Due diligence support",
  },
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
  return (
    <SiteLayout>
      <div className="pa-home">
        <section className="pa-hero" aria-labelledby="home-title">
          <div className="pa-shell pa-hero-grid">
            <div className="pa-hero-copy">
              <p className="pa-home-top-tagline mb-4 max-w-[535px] text-2xl leading-tight font-semibold text-gold md:text-3xl">
                Penthouse Advisors Inc., “Full Service” Premier Restaurant Business Advisory Firm
                &amp; Brokerage. Servicing Los Angeles County
              </p>
              <div
                className="pa-home-top-cta my-4 max-w-[535px] space-y-1 border-y border-[#dedbd3] py-4 text-sm leading-relaxed"
                aria-label="Book a consultation"
              >
                <p>
                  <strong>Need Business Advise &amp; Solutions, Fast?</strong>{" "}
                  <strong>
                    <em>
                      Click “
                      <Link to="/contact" className="underline hover:opacity-80">
                        Have Questions
                      </Link>
                      ” to Book a 30-Minute $35 mobile-to-mobile consultation for real answers on
                      restaurants, properties, and city matters.
                    </em>
                  </strong>
                </p>
                <p>
                  Other Matters: Call or Text:{" "}
                  <a href={PHONE_HREF} className="font-semibold hover:underline">
                    {PHONE}
                  </a>
                </p>
                <p>
                  <a href={EMAIL_HREF} className="font-semibold break-all hover:underline">
                    {EMAIL}
                  </a>
                </p>
                <p>{HOURS}</p>
                <p>
                  <strong>Thank you, Richard Stein COO · Roschard Paticchio-Stein CEO</strong>
                </p>
              </div>
              <h1 id="home-title" className="sr-only">
                Restaurant Business Broker in Los Angeles, CA – Penthouse Advisors Inc.
              </h1>
              <div className="pa-hero-actions">
                <Link to="/contact" className="pa-button">
                  {CONSULTATION_LABEL}
                  <ArrowUpRight size={18} aria-hidden="true" />
                </Link>
                <EditorialLink to="/services">Explore Services</EditorialLink>
              </div>
              <p className="pa-hero-note">From the first decision to the details of closing.</p>
            </div>
            <figure className="pa-hero-image">
              <picture>
                <source
                  type="image/avif"
                  srcSet="/images/los-angeles-640.avif 426w, /images/los-angeles-960.avif 640w"
                  sizes="(max-width: 767px) calc(100vw - 40px), (max-width: 1199px) 38vw, 440px"
                />
                <img
                  src="/images/los-angeles-960.webp"
                  srcSet="/images/los-angeles-640.webp 426w, /images/los-angeles-960.webp 640w"
                  sizes="(max-width: 767px) calc(100vw - 40px), (max-width: 1199px) 38vw, 440px"
                  width={640}
                  height={960}
                  fetchPriority="high"
                  alt="Downtown Los Angeles skyline in warm evening light"
                />
              </picture>
              <figcaption>
                Los Angeles County <span>Our market. Your next chapter.</span>
              </figcaption>
            </figure>
          </div>
        </section>
        <section className="pa-section pa-shell" aria-labelledby="authority-title">
          <div className="pa-section-head">
            <p className="pa-kicker">01 / The advisory perspective</p>
            <h2 id="authority-title">Advisory grounded in restaurant transaction details</h2>
          </div>
          <div className="pa-capabilities">
            {capabilities.map((c, i) => (
              <article key={c.title}>
                <span className="pa-index">0{i + 1}</span>
                <h3>{c.title}</h3>
                <p>{c.body}</p>
                <EditorialLink to={c.to}>{c.label}</EditorialLink>
              </article>
            ))}
          </div>
          <div className="pa-authority-links">
            <EditorialLink to="/agents">Meet the Advisors</EditorialLink>
            <EditorialLink to="/about">About Penthouse Advisors</EditorialLink>
          </div>
        </section>
        <section className="pa-intent-section" aria-labelledby="intent-title">
          <div className="pa-shell">
            <div className="pa-section-head">
              <p className="pa-kicker">02 / Your next move</p>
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
                <Link to="/restaurants-for-sale" className="pa-secondary-link">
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
          </div>
        </section>
        <section className="pa-section pa-shell" aria-labelledby="services-title">
          <div className="pa-section-head pa-split-head">
            <div>
              <p className="pa-kicker">03 / Areas of focus</p>
              <h2 id="services-title">Restaurant Advisory Services</h2>
            </div>
            <p>
              A restaurant transaction is a collection of connected decisions. Get support where the
              details matter.
            </p>
          </div>
          <div className="pa-service-index">
            {services.map((s, i) => (
              <article key={s.to}>
                <span className="pa-index">0{i + 1}</span>
                <div>
                  <h3>{s.title}</h3>
                  <p>{s.body}</p>
                  <EditorialLink to={s.to}>{s.label}</EditorialLink>
                </div>
              </article>
            ))}
          </div>
        </section>
        <section className="pa-final" aria-labelledby="final-title">
          <div className="pa-shell">
            <p className="pa-kicker">Your restaurant. Your next decision.</p>
            <h2 id="final-title">Planning to Buy, Sell or Navigate a Restaurant Transaction?</h2>
            <p>
              Discuss your restaurant, acquisition, sale, lease or transaction obstacle with
              Penthouse Advisors.
            </p>
            <Link to="/contact" className="pa-button">
              {CONSULTATION_LABEL}
              <ArrowUpRight size={18} aria-hidden="true" />
            </Link>
            <a href={PHONE_HREF} className="pa-final-phone">
              Or call {PHONE}
            </a>
          </div>
        </section>
      </div>
    </SiteLayout>
  );
}
