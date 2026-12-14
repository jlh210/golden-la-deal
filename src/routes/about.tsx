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
            Angeles County. As of 12.1.26 the Business Office was moved into Santa Monica, CA., and
            maintains the same mailing address under the Entity officially filed on June 29, 2021
            with an active filing status.
          </p>
          <div className="space-y-4 pt-8">
            <h2 className="font-display text-[26px] font-bold italic leading-tight">Corporate Story:</h2>
            <p className="space-y-2">
              <span className="block">
                Our purpose and direction became clearly relevant the day two customers heard about
                Penthouse Advisors INC., and called Richard and Roschard for help.
              </span>
            </p>
            <p className="space-y-2">
              <span className="block">
                <strong>
                  <span className="italic">Example 1.</span> New Tenant Non Disclosures-Prior To
                  Lease Signing.
                </strong>
              </span>
              <span className="block">
                As the story went, a Bar Owner called, saying he lost his bar due to a property
                sale and was left holding the Type 48 bar liquor license valued at approximately $175,000 (at the time).
              </span>
              <span className="block">
                He later found in San Fernando Valley a “For Lease” sign hanging on the wall of a
                “Dive Bar”, of which he knew was a fixture in the community, operating over 40 years
                and closed for business due to the Covid shutdown.
              </span>
              <span className="block">
                The Real-Estate Agent representing the Property Owner took the call and quickly set
                up tenant approvals and lease signing with deposits and keys for COP (change of
                possession).
              </span>
              <span className="block">
                The Tenant/New Bar Owner started remodeling the premises as fast as possible, when finished
                he called the State, ABC (alcohol beverage control) office to transfer his existing
                Type 48 bar liquor license onto the newly renovated premises, only to find the CUB
                (Conditional Use Beverage) Permit had expired, due to the Bar having been closed for
                over a 12 month period.
              </span>
              <span className="block">
                This is a Los Angeles County requirement that works in conjunction with the State for
                quality control purposes.
              </span>
              <span className="block">
                The Tenant/New Bar Owner was then additionally told that reactivation of such a CUB (Conditional
                Use Beverage) Permit, could take up to 8-12 months with a cost over approximately
                $85,000.
              </span>
            </p>
            <p className="space-y-2">
              <span className="block">Richard and Roschard at this point became outraged.</span>
              <span className="block">
                We understood from this point forward that the New Tenant (a previous Bar Owner) was
                obviously negligent.
              </span>
              <span className="block">
                The question for us now? Did the Real Estate Agent and Property Owner understand
                what went into leasing a vacant Bar to a Tenant that conveys intent to open a new
                bar. Did these two not know prior to lease signing the Los Angeles County,
                Conditional Use Beverage Permit, “which runs with the Property” must be onsite as
                active for CA., State ABC to transfer the Type 48 Bar License onto the premises so
                the Bar can open for Business “or” were they both in cahoots to purposely not
                disclose this information and play the Tenant for stupid, get the Tenant to quickly
                signed the lease stating, “
                <em>
                  Tenant has completed Tenants required Due Diligence investigations prior to lease
                  signing and approves all the terms and conditions
                </em>
                ”, knowing the new Tenant will be forced to reactivate the “CUB” in order to open
                with costs upward towards $85,000
              </span>
              <span className="block">(As fraud was now detected).</span>
            </p>
            <p className="space-y-2">
              <span className="block">In any event, we took the job.</span>
              <span className="block">Penthouse Advisors INC., services were quickly retained.</span>
              <span className="block">
                We immediately ventured to the Los Angeles County, “Building and Safety” Plan Check
                Supervisor.
              </span>
              <span className="block">
                During our investigation, we picked up a letter signed by the then Governor, stating
                any Restaurant, Food Market, and Bar closed over the 12 month period, whereby a
                Health Department Permit and or CUB (Conditional Use Beverage) Permit had expired due
                to the Covid Shut down, that License or Permit in question is to be reactivated by
                this Letter.
              </span>
              <span className="block">
                Penthouse Advisors INC., sent a copy of that Letter to the correct State “ABC” office
                and had the Type 48 Liquor License transferred into the new Bar location allowing for
                the new tenant to finally and quickly open for business.
              </span>
            </p>
            <p className="space-y-2">
              <span className="block">
                <strong>
                  <span className="italic">Example 2.</span> Vacant, Second Generation Restaurant,
                  “Key Money” Scam. Charging for the Left behind Furniture/Fixtures/Equipment.
                </strong>
              </span>
              <span className="block">
                A new tenant was instructed by the
                Property Owner’s Real Estate Agent to pay “Key Money” for the existing left behind
                Restaurant Furniture, Fixtures, and Equipment, (FF&amp;E) to lease a fully equipped,
                second generation, vacant Restaurant in Los Angeles County.
              </span>
              <span className="block">
                The New Tenant paid the Key Money amount of $65k to the Property Owner.
              </span>
              <span className="block">
                The Real Estate Agent set up lease signing with deposits, distributed keys for COP
                (change of possession) and received their commission from the Property Owner.
              </span>
              <span className="block">
                After remodeling gas equipment under the Hood (cook line), moving walls, and bringing
                the premises into broom clean condition, the New Tenant then called the Health
                Department for permit issuance, only to find that Health Department Plan-Check should
                have been contacted first, prior to the commencement of any remodeling to the
                Restaurant (the premises).
              </span>
              <span className="block">
                The new tenant was informed that painting and redecorating the existing is only
                allowed.
              </span>
              <span className="block">
                The tenant heard about Penthouse Advisors INC., and called Richard and Roschard for
                help.
              </span>
              <span className="block">
                Penthouse Advisors INC., services were retained followed by immediately setting up a
                Health Department Plan-Check “Restaurant Remodel” with the submission of our hand
                drafted floor plans (existing and proposed), including all required documentation and
                payments made to Plan Check for a 10 day review.
              </span>
              <span className="block">
                Penthouse Advisors INC., then had the Blueprints Stamped, performed a Pre-Health
                Department code compliant inspection of the premises.
              </span>
              <span className="block">
                Upon our approval we set up a “final inspection” with the assigned inspector and
                received Health Department Permit Issuance, allowing the new tenant to open for
                business.
              </span>
              <span className="block">
                <strong>Now, the Key Money Trick to be corrected.</strong>
              </span>
              <span className="block">
                We set up negotiations with the Property Owner to reimburse the New Tenant for Key
                Money paid by way of a “rent abatement exchange” whereby the monthly rent, times
                however many free rental months equals the “Key Money” paid-out.
              </span>
              <span className="block">
                Under the provision, “Key Money” charged to New Tenants for Vacant, Second Generation
                Restaurants, cannot be a condition to the Lease, (lease signing) a deal was concluded
                with the Property Owner, Done.
              </span>
            </p>
            <p>
              Due to the above 2 Stories, we than began our Business Journey, currently helping all
              Restaurant, Food Market providers, and Bar Owners throughout Los Angeles County with
              health department non-compliant issues, permitting and Licensing situations, Business
              Jams, Lease problems, Restaurant acquisitions and sales through our Privately Owned
              Brokerage.
            </p>
            <div>
              <p>
                <strong className="italic">Example 3.</strong> We Inspect Restaurant Kitchens For
                Hidden Disclosers.
              </p>
              <ul className="mt-3 list-disc space-y-1 pl-6">
                <li>Installation of new gas equipment to the cook-line without a Building &amp; Safety Express Permit.</li>
                <li>Restaurant/Cafe without a Hood found counter top cooking with electric broilers or using a Countertop Ventless Hood that’s not permitted.</li>
                <li>Added Hand Sinks and plumbing connections not up to code.</li>
                <li>Health Dept Plan-Check “Red Tag” equipment with tags removed.</li>
                <li>Expired permits.</li>
                <li>Unpermitted remodeling.</li>
                <li>Non-existent or expired (CUB) Conditional Use Beverage Permit while serving alcohol.</li>
                <li>Grandfather-protection traps. Example: Any Change of the existing Floor Plan voids ADA handicap protection.</li>
                <li>Equipment that’s leased, not owned.</li>
                <li>Non Disclosed “Change of Use” with the Building Department.</li>
              </ul>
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
