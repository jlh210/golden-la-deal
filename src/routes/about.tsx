import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { SiteLayout } from "@/components/site/Layout";
import { PageHero } from "@/components/site/PageHero";

import { breadcrumbScript } from "@/lib/seo";
export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About - Penthouse Advisors Inc. | LA Restaurant Advisory Firm" },
      {
        name: "description",
        content:
          "Penthouse Advisors is a full-service restaurant advisory and brokerage firm in Los Angeles County. Restaurant real estate, licensing, permitting, escrows, and distressed-asset resolution - under one roof.",
      },
      { property: "og:title", content: "About - Penthouse Advisors Inc." },
      {
        property: "og:description",
        content:
          "Sophisticated, full-service restaurant advisory and brokerage firm. Servicing Los Angeles County since 2021.",
      },
      { property: "og:url", content: "https://www.penthouseadvisors.com/about" },
    ],
    links: [{ rel: "canonical", href: "https://www.penthouseadvisors.com/about" }],
    scripts: [
      breadcrumbScript([
        { name: "Home", path: "/" },
        { name: "About", path: "/about" },
      ]),
    ],
  }),

  component: AboutPage,
});

function AboutPage() {
  return (
    <SiteLayout>
      <PageHero
        eyebrow="About Us"
        title="Penthouse Advisors Inc"
        hideHeadingCta
        afterEyebrow={
          <div className="pa-contact-lines pa-contact-lines-light">
            <p>
              <a href="tel:+13106633521">Call or Text:</a> <a href="tel:3106633521">310-663-3521</a>
            </p>
            <p>
              <a href="mailto:PenthouseAdvisors@gmail.com">PenthouseAdvisors@gmail.com</a>{" "}
              <strong>
                <a href="tel:+13106633521">Richard Stein COO · Roschard Paticchio-Stein CEO</a>
              </strong>
            </p>
            <p>8:00am – 7:00pm · Mon–Sun</p>
          </div>
        }
      >
        <div className="max-w-3xl space-y-5 text-foreground leading-relaxed">
          <p>
            Penthouse Advisors Inc., a California Corporation created by Richard Stein, Roschard
            Paticchio-Stein and Rosanna Paticchio as a Family Business focuses{" "}
            <em>on Legal, Transactional matters involving Restaurant,</em> Health Department, code
            compliance resolutions. Restaurant, equipment review. Restaurant, Alcohol Licensing.
            Restaurant Acquisitions, Sales and Leasing <em>throughout Los Angeles County</em>. The
            Entity was officially filed on June 29, 2021 and maintains an active filing status.{" "}
            <em>Penthouse Advisors INC.</em>
          </p>
          <div className="space-y-4 pt-8">
            <div>
              <div
                className="mt-6 space-y-1 border-y border-[#dedbd3] py-4 text-sm leading-relaxed"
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
                  <a href="tel:3106633521" className="font-semibold hover:underline">
                    310-663-3521
                  </a>
                </p>
                <p>
                  <a
                    href="mailto:PenthouseAdvisors@gmail.com"
                    className="font-semibold break-all hover:underline"
                  >
                    PenthouseAdvisors@gmail.com
                  </a>
                </p>
                <p>8:00am – 7:00pm · Mon–Sun</p>
                <p>
                  <strong>Thank you, Richard Stein COO · Roschard Paticchio-Stein CEO</strong>
                </p>
              </div>
            </div>
          </div>
          <div className="space-y-6 pt-8">
            <h2 className="font-display text-[26px] font-bold italic leading-tight">
              Brief What We Do:
            </h2>
            <p className="italic">
              Penthouse Advisors INC., focuses on Legal, Transactional matters involving the
              regulatory sides of Restaurant and Retail Food Establishments throughout Los Angeles
              County as follows:
            </p>
            <ul className="space-y-5 border-l-2 border-primary/40 pl-5 italic">
              <li>
                <h3 className="font-display text-lg font-semibold italic leading-snug">
                  Restaurant Brokerage &amp; Off-Market Search
                </h3>
                <p>
                  Buy and Sell Restaurants under exclusive listing agreements. Search by door
                  knocking Off Market Restaurants and Food Establishments for sale.
                </p>
              </li>
              <li>
                <h3 className="font-display text-lg font-semibold italic leading-snug">
                  Health Department Compliance &amp; Permitting
                </h3>
                <p>
                  Perform Health Department code compliant Restaurant pre-inspections resolving any
                  and all Permitting issues, which involves the preparation of all required
                  documentation, including Drafting Hand Drawn Blueprints i.e., Floor Plan
                  “existing and proposed” with equipment schedules and scope of work for Health
                  Dept. Plan-Check review and permit issuance.
                </p>
                <p className="pt-2">
                  <Link to="/alcohol-licensing" className="pa-text-link">
                    Restaurant Alcohol Licensing in Los Angeles
                    <ArrowUpRight size={17} aria-hidden="true" />
                  </Link>
                </p>
              </li>
              <li>
                <h3 className="font-display text-lg font-semibold italic leading-snug">
                  Restaurant Business Sale Valuations
                </h3>
                <p>
                  When selling a Restaurant Business, we perform valuations based off the Gross
                  Monthly Net Returns, all past due debt, monthly rent all in, lease, options,
                  increases, condition of the existing buildout, age and condition of the
                  attached and non-attached Furniture, Fixtures, Equipment (FF&amp;E), Health
                  Department Permit Status, registered USE, required certificate of occupancy,
                  alcohol license, location, parking, Menu, Cooks and Servers dress and
                  attitudes, cleanliness, shifts, location and parking.
                </p>
              </li>
              <li>
                <h3 className="font-display text-lg font-semibold italic leading-snug">
                  Restaurant Asset Sale Valuations
                </h3>
                <p>
                  Restaurant Asset Sales valuations are created upon the age and condition of
                  the existing buildout, attached and non-attached Furniture, Fixtures,
                  Equipment (FF&amp;E). Health Department Permit Status, registered USE with the
                  Building Department, ADA compliance, Grandfather Protections, certificate of
                  occupancy, the location and parking.
                </p>
              </li>
              <li>
                <h3 className="font-display text-lg font-semibold italic leading-snug">
                  Buyer Protection - Second Generation Restaurants
                </h3>
                <p>
                  Upon retaining our services, we will protect Buyers from paying “Key Money”
                  when considering leasing, Second Generation, vacant, fully equipped Restaurants.
                </p>
              </li>
              <li>
                <h3 className="font-display text-lg font-semibold italic leading-snug">
                  Retail Lease &amp; Assignment Negotiations
                </h3>
                <p>
                  We are aggressive Retail Lease negotiators on the monthly Rent. Lease terms,
                  conditions and Options. New Lease, Rent Abatement allowances.
                </p>
              </li>
              <li>
                <h3 className="font-display text-lg font-semibold italic leading-snug">
                  Restaurant Business Advisors
                </h3>
                <p>Giving fast, workable solutions.</p>
              </li>
            </ul>
            <p className="text-sm italic text-muted-foreground">We don’t give legal advice.</p>
          </div>
          <p>
            The corporation is led by a team of key individuals: See Below.
          </p>
        </div>
        <div className="pa-ownership" aria-labelledby="ownership-title">
          <p className="pa-kicker" id="ownership-title">Ownership</p>
          <div className="pa-ownership-card">
            <span className="pa-ownership-mark" aria-hidden="true">
              RP
            </span>
            <div>
              <h3 className="font-display text-[26px] font-medium leading-tight">Roschard Paticchio-Stein</h3>
              <p className="pa-ownership-role">
                CEO · Owner · Business Agent
                <br />
                DRE #02203003
              </p>
              <p>
                As CEO (Chief Executive Officer), Roschard works with Richard COO setting up the company’s vision and strategy, making major decisions that
                affect the organization’s direction, supervises the executive team, ensures that
                the company’s operations align with its goals.
              </p>
            </div>
          </div>
          <div className="pa-ownership-card">
            <span className="pa-ownership-mark" aria-hidden="true">
              RS
            </span>
            <div>
              <h3 className="font-display text-[26px] font-medium leading-tight">Richard Stein</h3>
              <p className="pa-ownership-role">
                Creator · COO · Owner · Business Consultant
              </p>
              <p>
                As COO (Chief Operating Officer), Richard works with Roschard CEO,
                managing the day-to-day operations of the company ensuring that business processes
                run efficiently and effectively, maintaining organizational stability, and driving
                growth through effective management of resources and processes.
              </p>
            </div>
          </div>
        </div>
        <div className="pa-authority-links">
          <Link to="/agents" className="pa-text-link">
            Meet the Advisors
            <ArrowUpRight size={17} aria-hidden="true" />
          </Link>
        </div>
      </PageHero>
    </SiteLayout>
  );
}
