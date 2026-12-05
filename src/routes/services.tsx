import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { SiteLayout } from "@/components/site/Layout";
import { PageHero } from "@/components/site/PageHero";
import { CTASection } from "@/components/site/CTASection";
import { services } from "@/lib/services";
import { BuyerSellerDetails, buyerSellerFaqs } from "@/components/site/BuyerSellerDetails";

import { breadcrumbScript, faqScript } from "@/lib/seo";
export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "All Services - Penthouse Advisors | LA Restaurant Brokerage & Advisory" },
      {
        name: "description",
        content:
          "Brokerage, alcohol licensing, health permitting, lease assignments, vermin inspections, off-market sourcing, E-2 visa support, 2nd gen spaces and more.",
      },
      { property: "og:title", content: "Services - Penthouse Advisors" },
      {
        property: "og:description",
        content: "Full-service restaurant advisory for Los Angeles County operators.",
      },
      { property: "og:url", content: "https://www.penthouseadvisors.com/services" },
    ],
    links: [{ rel: "canonical", href: "https://www.penthouseadvisors.com/services" }],
    scripts: [
      breadcrumbScript([
        { name: "Home", path: "/" },
        { name: "Services", path: "/services" },
      ]),
      faqScript(buyerSellerFaqs),
    ],
  }),
  component: ServicesPage,
});

function ServicesPage() {
  return (
    <SiteLayout>
      <PageHero
        eyebrow="Services"
        title="Penthouse Advisors Inc."
        subtitle={
          <strong className="text-foreground">Our services at a glance:</strong>
        }
      />

      <section className="container-x py-16 md:py-20">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <Link
              key={s.to}
              to={s.to}
              className="group rounded-xl border border-border bg-card p-7 hover:border-gold/60 transition shadow-elegant flex flex-col"
            >
              <div className="flex items-center justify-between">
                <div className="grid h-12 w-12 place-items-center rounded-md bg-gold/10 text-gold border border-gold/30">
                  <s.icon className="h-6 w-6" />
                </div>
                <span className="font-display text-xs font-bold text-gold/50">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>
              <h2 className="mt-5 text-lg font-display font-bold">{s.title}</h2>
              <p className="mt-2 text-sm text-muted-foreground flex-1">{s.short}</p>
              <span className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-gold">
                Open page <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </Link>
          ))}
        </div>

        <div className="mt-12 rounded-xl border border-border bg-card p-7 shadow-elegant">
          <h2 className="text-xl font-display font-bold">
            Door Knocking for Restaurant &amp; Retail Businesses for Sale or Lease
          </h2>
          <p className="mt-1 text-sm font-semibold text-gold">
            $2,990 per signed lease, valid for one year
          </p>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-muted-foreground">
            <li>
              Asset Sales leased by the Landlord cannot require Key Money. As a lease-only deal,
              the new tenant supplies a bank statement showing liquidity, with the account number
              crossed out.
            </li>
            <li>
              Business Sales: the Buyer supplies a bank statement, credit report and a synopsis of
              their work experience.
            </li>
          </ul>
          <Link
            to="/contact"
            className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-gold"
          >
            Inquire <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="mt-12 rounded-xl border border-border bg-card p-7 shadow-elegant">
          <h2 className="text-xl font-display font-bold">
            Door Knocking for Film Locations
          </h2>
          <p className="mt-1 text-sm font-semibold text-gold">$2,990 per script, valid for one year</p>
          <h3 className="mt-4 text-base font-display font-bold">Research the Location</h3>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-muted-foreground">
            <li>
              Understand each location's role in the film, then negotiate a location fee with the
              Retail Owner or Landlord covering set dressing, wardrobe, rehearsals, shoot days,
              breakdown and clean up.
            </li>
            <li>
              Review the site's filming history.
            </li>
            <li>
              Knock at appropriate times, avoiding early mornings and late evenings.
            </li>
            <li>
              Answer the owner's questions about the project.
            </li>
            <li>
              Check local filming regulations.
            </li>
            <li>
              Set up a Location Tour for the Director and Producer.
            </li>
          </ul>
          <Link
            to="/contact"
            className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-gold"
          >
            Inquire <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="mt-12 rounded-xl border border-border bg-card p-7 shadow-elegant">
          <h2 className="text-xl font-display font-bold">Restaurant Remodel Supervision</h2>
          <p className="mt-1 text-sm font-semibold text-gold">$2,990</p>
          <Link
            to="/contact"
            className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-gold"
          >
            Inquire <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <BuyerSellerDetails />

      </section>

      <CTASection />
    </SiteLayout>
  );
}
