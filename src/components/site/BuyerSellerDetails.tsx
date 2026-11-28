import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";

/**
 * "Buyer/Seller Detailed Information" box shown on the Services page.
 * Contains the transaction process, Los Angeles details, transaction guides
 * and buyer/seller FAQ sections (previously sections 04-07 of the home page).
 */
export const buyerSellerFaqs = [
  {
    q: "What does a restaurant broker or advisor help coordinate?",
    a: "A restaurant broker or advisor helps buyers and sellers organize the commercial details of a restaurant transaction: opportunity assessment or valuation, preparation, negotiation, due diligence and closing coordination. Penthouse Advisors also helps clients navigate the connections between the restaurant lease, licensing and permitting. The work depends on the engagement; landlords, agencies and other transaction professionals retain their own responsibilities.",
    to: "/services",
    label: "Explore restaurant advisory services",
  },
  {
    q: "How do I prepare to sell a restaurant in Los Angeles?",
    a: "Prepare to sell a restaurant by organizing financial records, the lease and amendments, equipment ownership information, and current license and permit records. Identify unresolved issues before presenting the business to buyers. Penthouse Advisors helps Los Angeles restaurant owners assess sale readiness, consider valuation and plan a confidential marketing approach with buyer qualification and transaction coordination.",
    to: "/sell-your-restaurant",
    label: "Plan your restaurant sale",
  },
  {
    q: "How is a restaurant valued?",
    a: "Restaurant valuation considers documented earnings, assets included in the sale, equipment condition, lease terms and the status of licenses and permits. An operating business and an equipment-focused asset sale may call for different approaches. Penthouse Advisors reviews these details with sellers to develop a price range that reflects the restaurant and the proposed transaction, rather than applying one universal multiple.",
    to: "/sell-your-restaurant",
    label: "Discuss restaurant valuation",
  },
  {
    q: "What happens to the lease when a restaurant is sold?",
    a: "The restaurant lease needs its own review during a sale. The parties should establish whether the proposed transaction involves a lease assignment or a new lease, what the existing agreement requires and what the landlord will need to evaluate. Penthouse Advisors helps coordinate these discussions alongside the business transaction so lease questions are addressed before closing decisions are made.",
    to: "/assignments-rent-abatement",
    label: "Explore lease assignment support",
  },
  {
    q: "Can a liquor license transfer when a restaurant is sold?",
    a: "A liquor license may be part of a restaurant transaction, but buyers and sellers should not assume it transfers automatically with the business. The proposed transfer needs review with California ABC, and local alcohol-use approvals require separate consideration. Penthouse Advisors helps coordinate the licensing work with the broader transaction; eligibility, conditions and approval depend on the specific application and authorities involved.",
    to: "/alcohol-licensing",
    label: "Explore ABC transfer support",
  },
];
const steps = [
  [
    "Consultation & Strategy",
    "Clarify your objectives, the restaurant involved and the advisory work needed.",
  ],
  [
    "Valuation or Opportunity Assessment",
    "Review the business, its records and the factors shaping a sale or acquisition.",
  ],
  [
    "Seller Preparation or Buyer Qualification",
    "Organize seller information or establish the buyer’s criteria, resources and readiness.",
  ],
  [
    "Offer & Due Diligence",
    "Work through proposed terms and investigate the financial, lease and operating details.",
  ],
  [
    "Lease, Licensing & Permitting Coordination",
    "Coordinate landlord discussions and the applicable agency processes with other workstreams.",
  ],
  [
    "Escrow & Closing",
    "Coordinate outstanding transaction items with the parties and escrow provider toward an agreed closing.",
  ],
];
const guides = [
  {
    category: "Buying",
    title: "How to Buy a Restaurant in Los Angeles",
    body: "Understand the acquisition process, from defining your criteria to reviewing the business and preparing for closing.",
    to: "/help/buying-a-restaurant/how-to-buy-a-restaurant-in-los-angeles",
    label: "Explore the buying guide",
  },
  {
    category: "Selling",
    title: "How to Sell a Restaurant in Los Angeles",
    body: "Consider the records, preparation, confidentiality and buyer qualification involved in bringing a restaurant to market.",
    to: "/help/selling-a-restaurant/how-to-sell-a-restaurant-in-los-angeles",
    label: "Explore the selling guide",
  },
  {
    category: "Leases",
    title: "Restaurant Lease Assignment Guide",
    body: "Understand the lease questions and landlord discussions that can shape a restaurant sale or acquisition.",
    to: "/help/lease-assignments/restaurant-lease-assignment-guide",
    label: "Learn how lease assignments work",
  },
  {
    category: "Licensing",
    title: "ABC License Transfer Guide",
    body: "Explore the licensing considerations buyers and sellers should review as part of a restaurant transaction.",
    to: "/help/alcohol-licensing/abc-license-transfer-guide",
    label: "Understand the ABC transfer process",
  },
];

function EditorialLink({ to, children }: { to: string; children: React.ReactNode }) {
  return (
    <Link to={to} className="pa-text-link">
      {children}
      <ArrowUpRight size={17} aria-hidden="true" />
    </Link>
  );
}

export function BuyerSellerDetails() {
  return (
    <section
      className="mt-12 overflow-hidden rounded-xl border border-border shadow-elegant"
      aria-labelledby="buyer-seller-details-title"
    >
      <div className="bg-card p-7">
        <h2 id="buyer-seller-details-title" className="text-xl font-display font-bold">
          Buyer/Seller Detailed Information
        </h2>
      </div>
      <div className="pa-home">
        <section className="pa-process-section" aria-labelledby="process-title">
          <div className="pa-shell">
            <div className="pa-section-head pa-split-head">
              <div>
                <p className="pa-kicker">01 / From strategy to closing</p>
                <h2 id="process-title">What happens during a restaurant transaction?</h2>
              </div>
              <p>
                Each transaction has its own sequence. Due diligence, landlord discussions and
                agency processes can overlap, and third-party approvals influence the path forward.
              </p>
            </div>
            <ol className="pa-process">
              {steps.map(([name, body], i) => (
                <li key={name}>
                  <span className="pa-index">0{i + 1}</span>
                  <h3>{name}</h3>
                  <p>{body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
        <section className="pa-section pa-shell pa-local" aria-labelledby="local-title">
          <div>
            <p className="pa-kicker">02 / Los Angeles, in detail</p>
            <h2 id="local-title">The Details That Shape a Los Angeles Restaurant Deal</h2>
            <span className="pa-local-rule" aria-hidden="true" />
          </div>
          <div className="pa-prose">
            <p>
              A restaurant transaction in Los Angeles is more than an agreement on price. The
              business, the premises and the buyer’s plans need to be considered together. Financial
              records help explain how the restaurant operates; equipment ownership helps define
              what is actually included in the sale.{" "}
              <Link to="/business-investigations">Restaurant due diligence</Link> brings those
              details into the conversation early.
            </p>
            <p>
              The lease is another workstream. Remaining term, assignment provisions and landlord
              requirements can influence the transaction.{" "}
              <Link to="/assignments-rent-abatement">Lease assignment coordination</Link> helps the
              parties identify the questions to address with the landlord before relying on a
              proposed arrangement.
            </p>
            <p>
              Licensing and permitting deserve their own attention. California ABC handles state
              alcohol licensing, while city or other local authorities may have separate alcohol-use
              approvals. <Link to="/alcohol-licensing">ABC transfer support</Link> should account
              for those distinct processes. Health permitting and ownership-change requirements also
              depend on the premises and the responsible agency;{" "}
              <Link to="/health-permitting">restaurant permitting support</Link> helps organize that
              review.
            </p>
            <p>
              Penthouse Advisors connects these workstreams with the business negotiations, escrow
              and closing coordination. The aim is a clearer picture of the restaurant transaction:
              what is known, what needs review and which party is responsible for the next step.
            </p>
          </div>
        </section>
        <section className="pa-guides-section" aria-labelledby="guides-title">
          <div className="pa-shell">
            <div className="pa-section-head">
              <p className="pa-kicker">03 / Informed decisions</p>
              <h2 id="guides-title">Restaurant Transaction Guides</h2>
            </div>
            <div className="pa-guides">
              {guides.map((g) => (
                <article key={g.to}>
                  <p className="pa-kicker">{g.category}</p>
                  <h3>{g.title}</h3>
                  <p>{g.body}</p>
                  <EditorialLink to={g.to}>{g.label}</EditorialLink>
                </article>
              ))}
            </div>
            <EditorialLink to="/help">Explore the Help Center</EditorialLink>
          </div>
        </section>
        <section className="pa-section pa-shell pa-faq-section" aria-labelledby="faq-title">
          <div>
            <p className="pa-kicker">04 / Questions worth asking</p>
            <h2 id="faq-title">Questions About Buying and Selling Restaurants</h2>
          </div>
          <div className="pa-faq">
            {buyerSellerFaqs.map((f, i) => (
              <details key={f.q} open={i === 0}>
                <summary>
                  <h3>{f.q}</h3>
                  <span aria-hidden="true">+</span>
                </summary>
                <p>{f.a}</p>
                <EditorialLink to={f.to}>{f.label}</EditorialLink>
              </details>
            ))}
          </div>
        </section>
      </div>
    </section>
  );
}
