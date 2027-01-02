import { serviceAuthority } from "@/content/service-authority";
import { buildServiceJsonLd } from "@/lib/seo";
import { createFileRoute } from "@tanstack/react-router";
import { FileSearch, Handshake, Plane } from "lucide-react";
import { ServiceLanding } from "@/components/site/ServiceLanding";

const URL = "https://www.penthouseadvisors.com/restaurant-consulting";
const FAQS = [
  {
    q: "What is a restaurant business investigation?",
    a: "A pre-purchase diligence package: lease and assignment review, ABC license history, code and permit status, sales verification, equipment condition, vendor contracts, and prior Health inspection records — scoped around the documents available and your contractual diligence deadlines.",
  },
  {
    q: "My deal is stuck. Can you help?",
    a: "Yes. Buyer/tenant resolutions are a core practice — landlord disputes, escrow holds, license-transfer snags, permit denials. We diagnose the blocker and negotiate to a close.",
  },
  {
    q: "Do you advise European investors using the E-2 visa?",
    a: "We assist European investors with the restaurant acquisition side of a proposed investment. Immigration counsel should evaluate eligibility, application strategy, and supporting evidence. Our transaction work does not guarantee visa approval.",
  },
  {
    q: "How do you charge for advisory work?",
    a: "Either a flat retainer for a defined scope or hourly. Quoted on the consultation call after we've reviewed the situation.",
  },
];

export const Route = createFileRoute("/restaurant-consulting")({
  head: () => ({
    meta: [
      { title: "Restaurant Consulting Los Angeles | Hospitality Advisory" },
      {
        name: "description",
        content:
          "Restaurant consulting in Los Angeles: pre-purchase business investigations, buyer/tenant resolutions, lease assignment strategy, and E-2 visa advisory for hospitality.",
      },
      { property: "og:title", content: "Restaurant Consulting in Los Angeles" },
      {
        property: "og:description",
        content: "Hospitality advisory and restaurant consulting across LA County.",
      },
      { property: "og:url", content: URL },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: URL }],
    scripts: buildServiceJsonLd({
      name: "Restaurant Consulting — Los Angeles",
      serviceType: "Hospitality Consulting",
      description: "Restaurant and hospitality consulting across Los Angeles County.",
      url: URL,
      breadcrumbs: [
        { name: "Home", url: "https://www.penthouseadvisors.com" },
        { name: "Services", url: "https://www.penthouseadvisors.com/services" },
        { name: "Restaurant Consulting", url: URL },
      ],
      faqs: FAQS,
    }),
  }),
  component: ConsultingPage,
});

function ConsultingPage() {
  return (
    <ServiceLanding
      authority={serviceAuthority.consult}
      eyebrow="Restaurant Consulting"
      title="Hospitality advisory"
      accent="for serious operators."
      subtitle="Pre-purchase investigations, buyer/tenant resolutions, lease strategy, and E-2 visa advisory."
      h1="Restaurant Consulting in Los Angeles"
      overview="Beyond brokerage, Penthouse Advisors operates as a working hospitality advisory firm. We're hired to run pre-purchase diligence on restaurants buyers are about to acquire, to resolve deals that have stalled mid-escrow, to structure lease assignments and guarantor terms, and to coordinate restaurant acquisition information for European investors working with immigration counsel."
      benefits={[
        {
          icon: FileSearch,
          title: "Pre-Purchase Diligence",
          body: "Lease, license, code, sales, and equipment reviewed against the agreed scope and transaction deadlines.",
        },
        {
          icon: Handshake,
          title: "Deal Resolution",
          body: "Stuck escrows, landlord disputes, license-transfer denials, permit blockers — diagnosed and negotiated.",
        },
        {
          icon: Plane,
          title: "E-2 Visa Advisory",
          body: "Restaurant acquisition coordination for European entrepreneurs, alongside their immigration counsel.",
        },
      ]}
      process={[
        {
          step: "01",
          title: "Consult",
          body: "We listen, we diagnose, we quote a defined scope and fee.",
        },
        {
          step: "02",
          title: "Investigate",
          body: "Documents pulled, parties interviewed, options modeled.",
        },
        {
          step: "03",
          title: "Resolve",
          body: "Written recommendation, negotiation, or hand-off to the right specialist.",
        },
      ]}
      faqs={FAQS}
      related={[
        { to: "/business-investigations", label: "Restaurant Business Investigations" },
        { to: "/buyer-tenant-resolutions", label: "Buyer / Tenant Resolutions" },
        { to: "/assignments-rent-abatement", label: "Lease Assignments & Abatement" },
        { to: "/e2-visa-europe", label: "E-2 Visa (Europe)" },
        { to: "/grandfather-protection", label: "Grandfather Protection" },
      ]}
      serviceNeeded="Something else"
      ctaTitle="Need an advisor in your corner?"
      ctaBody="One conversation. We'll tell you straight what the play is."
      topSection={
        <section className="container-x py-8 md:py-10">
          <div className="rounded-2xl border border-gold/40 bg-card p-8 md:p-10 shadow-elegant">
            <p className="text-xs font-semibold uppercase tracking-widest text-gold">
              Restaurant Business Advisors
            </p>
            <h2 className="mt-2 text-2xl md:text-4xl font-display font-bold leading-tight">
              &ldquo;DO IT NOW&rdquo; Business Consultations
            </h2>
            <p className="mt-5 text-base md:text-lg text-muted-foreground leading-relaxed">
              Our goal is to create a <strong className="text-foreground">paradigm shift</strong>{" "}
              &mdash; a major change in which the usual way of thinking about or doing something is
              replaced by a new and different way. Example: &ldquo;STOP ALL PROCRASTINATION.&rdquo;
            </p>
            <p className="mt-4 text-base md:text-lg text-muted-foreground leading-relaxed">
              Our goal is to avoid{" "}
              <strong className="text-foreground">&ldquo;X-Type Thought.&rdquo;</strong> This refers
              to a specific category of cognitive processing that is often characterized by a focus
              on external factors and a more rigid, structured way of thinking. These thoughts are
              typically associated with a traditional, autocratic approach to problem-solving and
              decision-making, where individuals may rely heavily on established rules and
              guidelines <em>rather than personal intuition or emotional insight.</em>
            </p>
          </div>
        </section>
      }
    />
  );
}
