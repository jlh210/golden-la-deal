import { serviceAuthority } from "@/content/service-authority";
import { buildServiceJsonLd } from "@/lib/seo";
import { createFileRoute } from "@tanstack/react-router";
import { TrendingUp, Lock, Handshake } from "lucide-react";
import { ServiceLanding } from "@/components/site/ServiceLanding";

const URL = "https://www.penthouseadvisors.com/sell-your-restaurant";
const FAQS = [
  {
    q: "How do you value my restaurant?",
    a: "We review sales and earnings, equipment value, remaining lease term, transfer conditions, and comparable evidence where available. The appropriate method depends on whether the sale is a going concern or primarily an asset sale. License and lease value depend on their terms and the approvals required.",
  },
  {
    q: "Will my staff and customers find out it's for sale?",
    a: "We identify your restaurant only to buyers who have signed an NDA, and schedule showings around service. This reduces disclosure risk, though no sale process can guarantee complete confidentiality.",
  },
  {
    q: "What's your commission?",
    a: "We quote a flat, transparent fee on the consultation call after reviewing your lease, P&L, and license.",
  },
  {
    q: "Can you sell the liquor license separately?",
    a: "Often yes. If the business doesn't sell as a whole, a Type 41/47 can be transferred to a separate buyer.",
  },
];

export const Route = createFileRoute("/sell-your-restaurant")({
  head: () => ({
    meta: [
      { title: "Sell My Restaurant in Los Angeles | Penthouse Advisors" },
      {
        name: "description",
        content:
          "Sell your restaurant in Los Angeles County confidentially. Valuation, qualified-buyer marketing, lease assignment, ABC transfer, and escrow — handled end to end.",
      },
      { property: "og:title", content: "Sell My Restaurant in Los Angeles | Penthouse Advisors" },
      {
        property: "og:description",
        content: "Confidential restaurant dispositions across LA County.",
      },
      { property: "og:url", content: URL },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: URL }],
    scripts: buildServiceJsonLd({
      name: "Sell Your Restaurant — Los Angeles",
      serviceType: "Restaurant Business Broker",
      description: "Confidential restaurant seller representation across Los Angeles County.",
      url: URL,
      breadcrumbs: [
        { name: "Home", url: "https://www.penthouseadvisors.com" },
        { name: "Services", url: "https://www.penthouseadvisors.com/services" },
        { name: "Sell Your Restaurant", url: URL },
      ],
      faqs: FAQS,
    }),
  }),
  component: SellPage,
});

function SellPage() {
  return (
    <ServiceLanding
      authority={serviceAuthority.sell}
      eyebrow="Sell Your Restaurant"
      title="Confidential restaurant sales by"
      accent="Penthouse Advisors Inc."
      subtitle="A premium disposition process built for operators who want to maximize value without disrupting service."
      h1="Sell My Restaurant in Los Angeles"
      overview="Selling a restaurant is not a yard-sign exercise. The lease, liquor license, equipment, and escrow each carry their own approvals, and any one of them can stall a deal. We manage them together so your sale reaches a funded close."
      benefits={[
        {
          icon: TrendingUp,
          title: "Pricing You Can Defend",
          body: "Multiple valuation methods blended, so buyers see evidence rather than a guess.",
        },
        {
          icon: Lock,
          title: "Business as Usual",
          body: "Your staff and customers stay focused on running the business while we find the buyer.",
        },
        {
          icon: Handshake,
          title: "Parallel Approvals",
          body: "Landlord, ABC, and Health Department approvals run at the same time, not one after another.",
        },
      ]}
      process={[
        {
          step: "01",
          title: "Valuation",
          body: "We review your P&L, remaining lease term, equipment, and license to set an asking range.",
        },
        {
          step: "02",
          title: "Confidential Marketing",
          body: "Blind teaser to our buyer network, NDA-gated information memorandum, and qualified showings only.",
        },
        {
          step: "03",
          title: "Close",
          body: "Negotiation, escrow, lease assignment, and license transfer through funding and keys.",
        },
      ]}
      faqs={FAQS}
      related={[
        { to: "/assignments-rent-abatement", label: "Lease Assignment" },
        { to: "/grandfather-protection", label: "Grandfather Protection" },
        { to: "/business-investigations", label: "Buyer Diligence" },
      ]}
      serviceNeeded="Selling my restaurant"
      ctaTitle="Thinking about selling your restaurant?"
      ctaBody="Book a consultation and we'll outline your next step."
    />
  );
}
