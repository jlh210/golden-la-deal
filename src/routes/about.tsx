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
      <PageHero eyebrow="About Us" title="Penthouse Advisors Inc" hideHeadingCta>
        <div className="max-w-3xl space-y-5 text-foreground leading-relaxed">
          <p>
            Penthouse Advisors Inc is a California Corporation and Family Business created by Richard
            Stein, Roschard Paticchio-Stein and Rosanna Paticchio, focusing entirely throughout Los
            Angeles County. As of 12.1.26 the Business Office relocated to Santa Monica, CA., and
            maintains the same mailing address under the Entity officially filed on June 29, 2021
            with an active filing status.
          </p>
          <div className="space-y-4 pt-8">
            <h2 className="font-display text-[26px] font-bold italic leading-tight">Bio &amp; TV Show Pitch:</h2>
            <p className="italic">
              How Penthouse Advisors INC., started approximately 6 years ago with Richard Stein
              Father, Son, Roschard Paticchio-Stein and Life Partner Rosanna Paticchio
            </p>
            <p>
              It all started when a Bar Owner heard about Penthouse Advisors INC., and called
              Richard and Roschard for help. As the Story went, the Bar Owner had lost his bar and
              was left holding a Type 48 bar liquor license valued at approximately $60k. He then
              called the real-estate Agent who had a For Lease sign on an old “Dive Bar” operating
              over 40 years and closed for business due to the Covid shutdown in the Valley, Los
              Angeles County. That Real-estate Agent set up, lease signing, deposits, COP change of
              possession. The new Bar Owner started remodeling when finished he called the State,
              “ABC” alcohol beverage control office to transfer his existing Type 48 bar liquor
              license into the new renovated premises, only to find the “CUB” Conditional Use
              Beverage Permit had expired, due to the Bar Closed over a 12 month period, a
              requirement by Los Angeles County. The Bar Owner was then told reactivation of such a
              “CUB” Conditional Use Beverage Permit, could take 8-12 months with cost of
              approximately $85,000.
            </p>
            <p>
              Penthouse Advisors INC., services were quickly retained, After taking the job they
              immediately ventured to the Los Angeles County, “Building and Safety” correct
              department. During their investigation they found a letter by the then Governor,
              stating any Restaurant, Food Market and Bar closed over the 12 month allowance period
              whereby the Health Department Permit and or CUB Conditional Use Beverage Permit had
              expire due to the Covid Shut down, the License or Permit in question to be herein
              reactivated by this Letter. Penthouse Advisors INC., sent a copy of that Letter to the
              State “ABC” correct office
              and had the Type 48 Liquor License transferred into the new Bar location allowing for
              a fast opened for Business.
            </p>
            <p>
              <strong className="italic">Example 2.</strong> A New Tenant paid a Property Owner “Key Money”
              to lease a fully equipped, second generation, vacant Restaurant in Los Angeles
              County. The new Tenant remodeled the premises into broom clean condition, then called
              the Health Department for permit issuance, only to find Health Department Plan-Check
              should have been contacted prior to the commencement of any remodeling to the
              premises, painting and redecoration of the existing is allowed. The Tenant heard about
              Penthouse Advisors INC., and called Richard and Roschard for help. Penthouse Advisors
              INC., Services were retained followed by immediately setting up a Health Department
              Plan-Check “Restaurant Remodel” with hand drafted Floor Plans (existing and proposed)
              for submission, including all required documentation. Penthouse Advisors INC., had
              the Blueprints Stamped, performed
              a Pre-Health Department Inspection of the premises and upon their approval set up a
              “final” with the assigned inspector and received, Health Department Permit Issuance,
              fast. Open for Business, Done. Followed by negotiating with the Property Owner a
              reimbursement of the said Key Money by way of a “rent abatement exchange “free rent”
              for the Key Money paid, whereby the monthly rent times, rental months, equals to the
              “Key Money” paid. Under the provision “Key Money” charged to new tenants for vacant,
              second generation Restaurants, can not be a condition to the Lease “a deal was
              concluded”.
            </p>
            <div>
              <p>
                <strong className="italic">Example 3.</strong> Restaurant “Non Disclosed Red Flags”
              </p>
              <ul className="mt-3 list-disc space-y-1 pl-6">
                <li>
                  Installing of new gas equipment under the Hood without a Building &amp; Safety
                  Express Permit.
                </li>
                <li>Counter Top cooking with a non-permitted Countertop Ventless Hood.</li>
                <li>Added Hand Sink and plumbing connections not to code.</li>
                <li>Red tag equipment with (tags removed).</li>
                <li>Expired permits.</li>
                <li>Unpermitted construction.</li>
                <li>
                  Non-existent or expired Conditional Use Beverage Permit (CUB) while serving
                  alcohol.
                </li>
                <li>Conditions that block your concept.</li>
                <li>
                  Grandfather-protection traps. Example: Change of floor plan voids the protection.
                </li>
                <li>Equipment that’s leased, not owned.</li>
              </ul>
            </div>
            <p>
              From that point on, Richard and Roschard, owners of Penthouse Advisors INC., started
              advising and helping under contract all the Restaurant, Food Market and Bar Owners
              throughout Los Angeles County, upgrade to Health Department Code Compliance, Receive
              fast Health Department Permit Issuance, Liquor license transfers and Licensing, fast.
            </p>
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
                  Monthly Net Returns, condition of the attached and non-attached equipment,
                  Health Department Permit pre-inspections for non-compliance, Menu, Cooks and
                  Servers dress and attitudes, shifts, location and parking.
                </p>
              </li>
              <li>
                <h3 className="font-display text-lg font-semibold italic leading-snug">
                  Restaurant Asset Sale Valuations
                </h3>
                <p>
                  The valuation is created upon the condition of the attached equipment and Non
                  Attached Furniture, Fixtures, Equipment (FF&amp;E), Health Department Permit
                  compliance, the location and parking. The previous funds for the existing
                  Buildout and Decorations are exempt from the valuation.
                </p>
              </li>
              <li>
                <h3 className="font-display text-lg font-semibold italic leading-snug">
                  Buyer Protection - Second Generation Restaurants
                </h3>
                <p>
                  When our services are retained, we protect Buyers looking into leasing Second
                  Generation Restaurants, equipped and vacant, if and when Landlords or Property
                  Management try charging “Key Money” illegally as a condition to lease signing.
                </p>
              </li>
              <li>
                <h3 className="font-display text-lg font-semibold italic leading-snug">
                  Retail Lease &amp; Assignment Negotiations
                </h3>
                <p>
                  We are strong negotiators with Retail Leases and Assignments: the monthly Rent,
                  terms and conditions, Options, Annual increases, and Rent Abatement allowances.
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
          <div className="space-y-4 pt-6">
            <h2 className="font-display text-[26px] font-bold italic leading-tight">
              Examples of Restaurant Seller “Non Disclosure” red flags:
            </h2>
            <ul className="list-disc space-y-2 pl-6 italic marker:text-primary">
              <li>Installing of new gas equipment under the Hood without Building &amp; Safety sign off</li>
              <li>Cooking with non-permitted Countertop Ventless Hoods</li>
              <li>Added Sink and plumbing connections not to code</li>
              <li>Red tag equipment (tags removed)</li>
              <li>Expired permits</li>
              <li>Unpermitted construction</li>
              <li>
                Non-existent or expired Conditional Use Beverage Permit (CUB) while serving alcohol
              </li>
              <li>Conditions that block your concept</li>
              <li>Grandfather-protection traps</li>
              <li>Equipment that’s leased, not owned</li>
            </ul>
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
