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
          <div className="pa-contact-lines pa-contact-lines-light font-bold">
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
                  <Link to="/alcohol-licensing" className="hover:underline">
                    Restaurant Alcohol Licensing.
                  </Link>
                </h3>
                <p>
                  Specializing in fast ABC Alcohol licensing throughout Los Angeles County.
                </p>
              </li>
              <li>
                <h3 className="font-display text-lg font-semibold italic leading-snug">
                  Restaurant, Health Department Code Compliance.
                </h3>
                <p>
                  Fast resolutions to continue Operations.
                </p>
              </li>
              <li>
                <h3 className="font-display text-lg font-semibold italic leading-snug">
                  Restaurant “Business For Sale” Valuations.
                </h3>
                <p>
                  Firstly we must understand the Monthly, Net Net Returns after subtracting the monthly expenses. Example, The rent all-in, payroll, gas bill, power bill, liability insurance, food cost, dry storage cost, POS charges, exterminating charges, subtracted sales tax. Then we investigate the lease, options, annual increases, age and condition of the existing buildout, HVAC and return air units on the roof, attached and non-attached kitchen Equipment, Health Department permit balance, all past due debit, Building Department retail USE showing “Restaurant”, current certificate of occupancy, alcohol license, active, conditional USE Beverage permit, location, parking, management of the chefs, cooks and servers cleanliness, behavior, attitudes and presentations. The location and parking variance.
                </p>
              </li>
              <li>
                <h3 className="font-display text-lg font-semibold italic leading-snug">
                  Restaurant Asset Sales valuations.
                </h3>
                <p>
                  The age and condition of the existing buildout, attached and non-attached Furniture, Fixtures, Equipment (FF&amp;E), Health Department Permit Status “Open” or if Closed under a 90 day period. The retail USE registered as Restaurant with the Building Department, restroom and front entrance ADA compliance if not under Grandfather Code Protection, certificate of occupancy, the location and parking.
                </p>
              </li>
              <li>
                <h3 className="font-display text-lg font-semibold italic leading-snug">
                  Second Generation Restaurants.
                </h3>
                <p>
                  We help protect Buyers from paying “Key Money” as a condition to lease signing.
                </p>
              </li>
              <li>
                <h3 className="font-display text-lg font-semibold italic leading-snug">
                  Retail Lease negotiators.
                </h3>
                <p>
                  Strong negotiators with all Landlords and their Property Managers on New Lease monthly Rents with Rent Abatement allowances.
                </p>
              </li>
              <li>
                <h3 className="font-display text-lg font-semibold italic leading-snug">
                  Restaurant Business Advisors.
                </h3>
                <p>
                  Our goal is to promote, “DO IT NOW” Business Consultations creating a{" "}
                  <strong><em>paradigm shift</em></strong> [=a major change in which the usual way of thinking about or doing something is replaced by a new and different way. Example “STOP ALL PROCRASTINATION”]. Our goal, avoid{" "}
                  <strong><em>“X-Type Thought”.</em></strong> This refers to a specific category of cognitive processing that is often characterized by a focus on external factors and a more rigid, structured way of thinking. These thoughts are typically associated with a traditional, autocratic approach to problem-solving and decision-making, where individuals may rely heavily on established rules and guidelines{" "}
                  <strong><em>rather than personal intuition or emotional insight.</em></strong>
                </p>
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
              RPS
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
          <div className="pa-ownership-card">
            <span className="pa-ownership-mark" aria-hidden="true">
              RP
            </span>
            <div>
              <h3 className="font-display text-[26px] font-medium leading-tight">Rosanna Paticchio</h3>
              <p className="pa-ownership-role">
                Broker · Head of the Brokerage Division
                <br />
                BRE #2332697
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
