import { serviceAuthority } from "@/content/service-authority";
import { buildServiceJsonLd } from "@/lib/seo";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Search, FileSearch, ShieldCheck, ArrowRight } from "lucide-react";
import { ServiceLanding } from "@/components/site/ServiceLanding";

const URL = "https://www.penthouseadvisors.com/buy-a-restaurant";
const FAQS = [
  {
    q: "Do you have off-market restaurants for sale in Los Angeles?",
    a: "Yes. A large share of our deal flow is off-market, sourced through owner outreach and broker relationships across LA County. Tell us your criteria and we'll match you against current and pending opportunities.",
  },
  {
    q: "How long does it take to buy a restaurant in LA?",
    a: "Timing depends on diligence, financing, landlord consent, escrow, and any required agency approvals. We identify those dependencies early and coordinate work where possible. A target closing date should be based on the specific transaction rather than treated as a guaranteed window.",
  },
  {
    q: "What due diligence do you run before I buy?",
    a: "Lease review, ABC license history, code/permit status, sales verification, equipment condition, vendor contracts, and prior Health inspection records. See our Restaurant Business Investigations page.",
  },
  {
    q: "Can I use an E-2 investor visa to buy a restaurant?",
    a: "We help European entrepreneurs assess restaurant acquisition opportunities and coordinate transaction information. Immigration eligibility and the visa application should be reviewed with qualified immigration counsel; buying a restaurant does not by itself establish eligibility or guarantee a visa.",
  },
];

export const Route = createFileRoute("/buy-a-restaurant")({
  head: () => ({
    meta: [
      { title: "Buy a Restaurant in Los Angeles | Penthouse Advisors" },
      {
        name: "description",
        content:
          "Buy a restaurant in Los Angeles County with a full-service brokerage. Off-market sourcing, ABC license transfers, lease review, and Health Dept clearance.",
      },
      { property: "og:title", content: "Buy a Restaurant in Los Angeles | Penthouse Advisors" },
      {
        property: "og:description",
        content: "Full-service restaurant acquisitions across LA County.",
      },
      { property: "og:url", content: URL },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: URL }],
    scripts: buildServiceJsonLd({
      name: "Restaurant Acquisitions — Los Angeles",
      serviceType: "Restaurant Business Broker",
      description: "Full-service restaurant buyer representation across Los Angeles County.",
      url: URL,
      breadcrumbs: [
        { name: "Home", url: "https://www.penthouseadvisors.com" },
        { name: "Services", url: "https://www.penthouseadvisors.com/services" },
        { name: "Buy a Restaurant", url: URL },
      ],
      faqs: FAQS,
    }),
  }),
  component: BuyARestaurantPage,
});

function BuyARestaurantPage() {
  return (
    <ServiceLanding
      authority={serviceAuthority.buy}
      eyebrow="Buy a Restaurant"
      title="From search"
      accent="to closing."
      subtitle="A disciplined acquisition process — sourcing, diligence, licensing, and lease — handled under one roof."
      h1="Buy a Restaurant in Los Angeles County"
      overview="We represent first-time operators and portfolio investors buying restaurants across Los Angeles County. We source on- and off-market opportunities, review the financials, lease, equipment, and permits before you commit, and negotiate new leases or assignments. We also handle liquor licensing, Health Department permitting, change of ownership, and any open violations."
      benefits={[
        {
          icon: Search,
          title: "Off-Market Access",
          body: "Door-knocking and owner-direct outreach surface opportunities you won't see on listing portals.",
        },
        {
          icon: FileSearch,
          title: "Full Diligence",
          body: "Every candidate is vetted within the agreed diligence scope and contractual deadlines, before your money is committed.",
        },
        {
          icon: ShieldCheck,
          title: "Licensing & Permits",
          body: "ABC transfer, Health permit, and landlord consent run in parallel to compress timelines.",
        },
      ]}
      process={[
        {
          step: "01",
          title: "Criteria",
          body: "Neighborhood, size, license type, capex tolerance. We translate your goals into a buy box.",
        },
        {
          step: "02",
          title: "Sourcing & Diligence",
          body: "We present matching opportunities and run full diligence on each shortlisted candidate.",
        },
        {
          step: "03",
          title: "Close & Open",
          body: "We manage escrow and every approval through to opening day.",
        },
      ]}
      faqs={FAQS}
      related={[
        { to: "/off-market-sourcing", label: "Off-Market Restaurant Sourcing" },
        { to: "/search-door-knocking", label: "Off-Market Door-Knocking" },
        { to: "/business-investigations", label: "Pre-Purchase Investigations" },
        { to: "/alcohol-licensing", label: "Alcohol Licensing" },
        { to: "/e2-visa-europe", label: "E-2 Visa (Europe)" },
        { to: "/health-permitting", label: "Health Department Permitting Issues" },
      ]}
      relatedAtTop
      serviceNeeded="Buying a restaurant"
      ctaTitle="Ready to buy your next restaurant?"
      ctaBody="Tell us what you're looking for and we'll come back with real opportunities."
      topSection={
        <section className="container-x pt-12 md:pt-16">
          <Link
            to="/restaurants-for-sale"
            className="group block rounded-2xl border border-gold/40 bg-card p-8 md:p-10 shadow-elegant hover:border-gold transition"
          >
            <p className="text-xs font-semibold uppercase tracking-widest text-gold">
              Live Opportunities
            </p>
            <h2 className="mt-2 text-2xl md:text-4xl font-display font-bold leading-tight">
              Restaurants for sale in Los Angeles &amp; selected business and lease opportunities.
            </h2>
            <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-gold">
              Browse listings{" "}
              <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
            </span>
          </Link>
        </section>
      }
    />
  );
}
