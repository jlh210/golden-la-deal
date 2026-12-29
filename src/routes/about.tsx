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
            Penthouse Advisors Inc., a California Corporation, located in Santa Monica, created by
            Richard Stein, Roschard Paticchio-Stein and Rosanna Paticchio as a Family Business,
            focuses and specializes in “Restaurant, Food Market, Bar”, Health Department Permit
            Compliance, Equipment Review, Restaurant Remodel, Alcohol Licensing, Acquisitions and
            Sales entirely throughout Los Angeles County. The Entity was officially filed on June 29, 2021 and
            maintains an active filing status.
          </p>
          <div className="space-y-4 pt-8">
            <h2 className="font-display text-[26px] font-bold italic leading-tight">OUR CORPORATE STORY:</h2>
            <p className="space-y-2">
              <span className="block">
                After receiving calls from the below, Bar Owner and Restaurant Owner requesting help to
                Open for Business prior to Penthouse Advisors INC., retained for advise, with resolutions
                followed by exercising successful actions implemented by our “Do It Now” Health
                Department Code Compliance and Alcohol Licensing services our investigations found both
                parties did not receive the proper “Real-Estate Disclosure” prior to lease signing, and
                were equally responsible for the prevention of our Customers ability to open for
                Business.
              </span>
            </p>
            <p className="space-y-2">
              <span className="block">
                <strong>
                  <span className="italic">BAR OWNER:</span> THIS IS A TRUE STORY ABOUT A NEW TENANT
                  LEASING A BAR AND NOT GIVEN THE NECESSARY “DISCLOSURES” BY THE REAL ESTATE AGENT
                  UNDER THE LANDLORDS DIRECTION, PRIOR TO LEASE SIGNING.
                </strong>
              </span>
              <span className="block">
                <strong>We saved our Customer approximately $85,000.</strong>
              </span>
              <span className="block">
                A Bar Owner called Penthouse Advisors INC., FOR HELP. As the story continued, this
                Bar Owner lost his old bar due to the property being sold and was left holding a
                Type 48 bar liquor license, valued at approximately $175,000 (at the time). He later
                found in Downtown Los Angeles a Popular Bar “For Lease” that went out of Business due
                to the Covid shutdown. This Operator figured the previous Bar Reputation, its
                Location and cheep rent, would work as a start up.
              </span>
              <span className="block">
                The Real-Estate Agent representing the Property Owner quickly set up tenant
                approvals and lease signing with deposits and keys for COP (change of possession).
              </span>
              <span className="block">
                The Tenant then started remodeling the premises as fast as possible, when finished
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
                The Tenant was additionally told that reactivation of such a CUB (Conditional Use
                Beverage) Permit, could take between 8-12 months with a cost over $85,000.
              </span>
            </p>
            <p className="space-y-2">
              <span className="block">
                Our big question now? Did the Real Estate Agent and Property Owner purposely not
                disclose information about the expired Permit to play the new Tenant for stupid,
                knowing the new Tenant would not sign the Lease, if he found out reactivation of such
                a Permit would exceed costs over $85,000 to Open for Business.
              </span>
              <span className="block">(As fraud was now detected).</span>
            </p>
            <p className="space-y-2">
              <span className="block">
                We took the project helping this Bar Owner undo the mess he got into from lack of
                non disclosure by the Real Estate Agent.
              </span>
              <span className="block">
                Upon Penthouse Advisors INC., services retained under contract we immediately
                ventured to the Los Angeles County, “Building and Safety” Plan Check Supervisor.
              </span>
              <span className="block">
                During our investigation, we picked up a letter signed by the then Governor, stating
                any Restaurant, Food Market, and Bar closed over the 12 month period, whereby a
                Health Department Permit and or CUB (Conditional Use Beverage) Permit had expired due
                to the Covid Shut down, that License or Permit in question is to be reactivated by
                this Letter, at $0 dollars.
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
                  <span className="italic">RESTAURANT OWNER:</span> THIS IS A TRUE STORY ABOUT A NEW TENANT,
                  LEASING A VACANT, FULLY EQUIPPED, SECOND GENERATION RESTAURANT THAT GOT SCAMMED BY
                  REAL ESTATE AGENT UNDER THE LANDLORDS DIRECTION TO PURCHASE ALL THE LEFT BEHIND,
                  EQUIPMENT INCLUDING FAILURE TO DISCLOSE, HEALTH DEPARTMENT PLANCHECK, TO REGESTER A
                  “RESTAURANT REMODEL” WITH FLOOR PLANS PRIOR TO WORK COMMENCING.
                </strong>
              </span>
              <span className="block">
                <strong>We saved our Customer approximately $65,000.</strong>
              </span>
              <span className="block">
                The new tenant was instructed by the Property Owner’s Real Estate Agent to pay for the
                existing, left behind Furniture, Fixtures, and Equipment, (FF&amp;E) in the Vacant,
                Second Generation Restaurant, advertised “for lease” in Los Angeles County.
              </span>
              <span className="block">
                The New Tenant paid $65k to the Property Owner. Called “Key Money” understood as Money
                for Keys.
              </span>
              <span className="block">
                The Real Estate Agent set up lease signing with deposits, distributed keys for COP
                (change of possession) received their commission from the Property Owner and
                disappeared without adding additional disclosure on Restaurant remodeling and
                permitting compliance.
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
                Restaurants, cannot be a condition to the Lease, (lease signing) a deal was agreed to
                with the Property Owner, Done.
              </span>
            </p>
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
