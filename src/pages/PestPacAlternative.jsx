import { Link } from "react-router-dom";
import PageMetadata from "../components/PageMetadata.jsx";
import {
  pestpacAlternativeFaqs,
  pestpacAlternativeMetadata,
} from "../data/pestpacAlternative.js";

const comparisonRows = [
  {
    topic: "Paying per capability",
    dream:
      "Three products on one platform. Routing that tightens route density, scheduling, E-Logbook and WDO, customer portal, Dream Pay, and the AI customer-service agent are included, not licensed one module at a time.",
    pestpac:
      "Sales Center is a paid add-on. Routing, portal, WDO, payments, each one separately licensed. Operators stack five or more paid modules to reach parity.",
  },
  {
    topic: "Double-entry at the sales-to-ops seam",
    dream:
      "No double-entry. One customer record from handraiser to service. The sales-to-ops handoff carries full deal data into dispatch.",
    pestpac:
      "Sales Center doesn't share records with the PestPac ERP it's sold beside. Reps double-enter every deal; attribution breaks at the seam.",
  },
  {
    topic: "Getting out, when the relationship goes wrong",
    dream:
      "We model openly on the architecture call against your tech count and pipeline. We're the first to tell you if it doesn't pencil out.",
    pestpac: "Multi-year lock-in.",
  },
  {
    topic: "Who picks up when the system goes down",
    dream:
      "We're proudly privately owned 14 years, still same founder and team. System's down, you call our team. No queue.",
    pestpac:
      "PestPac sold to private equity in 2021 (WorkWave, EQT). Since then you pay more and wait longer. Support is a ticket in a queue.",
  },
  {
    topic: "California-grade WDO and E-Logbook",
    dream:
      "WDO and E-Logbook built in-house; relied on by a California-compliance team for inspections.",
    pestpac: "WDO module is effectively paper; the workflow forces double-entry.",
  },
  {
    topic: "Third-party integrations",
    dream:
      "Covers the pest-control core on one platform, with the third-party integrations your operation needs.",
    pestpac:
      "500+ integrations, and ERP depth. If you live on a specific stack, that breadth matters.",
  },
];

const capabilityRows = [
  ["AI-based CRM and ERP", true, true, "Dream unifies sales and operations in one platform."],
  ["Customer arc from handraiser to advocacy", true, false, "Dream manages the full journey, not just the transaction."],
  ["System of record", true, false, "Dream keeps every handoff in one customer record."],
  ["System of intelligence", true, false, "Dream uses AI on the same data that runs the business."],
  ["System of action / agents", true, false, "Dream automates work, not just tracking."],
  ["Sales CRM", true, true, "Dream is built for pest control sales from day one."],
  ["Lead scoring", true, false, "Dream helps teams focus on the best opportunities first."],
  ["Phone, field, D2D, web-bot sales", true, false, "Dream brings every sales channel into one CRM."],
  ["Paperless agreement and e-sign", true, true, "Dream speeds up quote-to-sign conversion."],
  ["Automated post-proposal nurture", true, false, "Dream keeps leads moving after the proposal."],
  ["Technicians as lead source", true, false, "Dream turns field teams into a growth channel."],
  ["ERP / back office", true, true, "Dream gives pest operators a native ERP layer."],
  ["Work order management", true, true, "Dream manages work orders in one connected flow."],
  ["Dispatch management", true, true, "Dream improves dispatch with built-in AI scheduling."],
  ["Route optimization", true, true, "Dream connects routing to the full customer record."],
  ["Field tech mobile app", true, true, "Dream gives technicians a faster field experience."],
  ["Batch and invoice reconciliation", true, true, "Dream ties field activity directly to billing."],
  ["Payments and collection", true, true, "Dream moves teams from service to payment faster."],
  ["WDO / E-Logbook compliance", true, false, "Dream is built for regulated pest workflows."],
  ["Auto inventory management", true, false, "Dream connects inventory to real service activity."],
  ["Customer portal", true, true, "Dream's portal connects self-service to the full lifecycle."],
  ["Customer / employee advocacy", true, false, "Dream turns service into reviews, loyalty, and referrals."],
  ["Customer feedback / advocacy tools", true, false, "Dream closes the loop after service."],
  ["Customer portal depth", true, true, "Dream combines self-service with retention and advocacy."],
  ["IPM / digital templates / forms", false, true, "PestPac ships a deeper prebuilt template library.", true],
  ["API breadth / broad ecosystem", false, true, "PestPac advertises 500+ integrations.", true],
  [
    "Brand maturity / market presence",
    false,
    true,
    "PestPac is bigger in terms of revenue; Dream is operator-built and pest-native.",
    true,
  ],
];

const benefits = [
  {
    title: "The deals stop falling through the gaps",
    description:
      "A deal closes Thursday, dispatch hears about it Monday after somebody re-keys the address. That's the slipped first slot. With Dream the closed deal lands in dispatch with the address and scope on it. Nobody re-keys it. Routes stay tight, more stops per tech, and you see which source closed it.",
  },
  {
    title: "AI that lives where the work happens",
    description:
      "PestPac's AI badge sits on an ERP that can't talk to its own Sales Center, so it can't see your operation. Dream's runs inside the record. Handraiser to quote to e-sign to scheduling, one flow. Follow-up fires from the CRM automatically.",
  },
  {
    title: "California-grade WDO",
    description:
      "Dream supports California's WDO rules, the toughest in the country. We built the modules ourselves. Clear California, the rest of the map is easy. Get it wrong and it's a failed audit.",
  },
];

const migrationSteps = [
  {
    number: "1",
    title: "Move the sales layer",
    description:
      "Dream Sales CRM sits on top of your PestPac ERP through one integration point, tested in production across multiple PestPac releases. The back office runs exactly as it does today.",
  },
  {
    number: "2",
    title: "Run them together",
    description:
      "Reps close in Dream. PestPac keeps invoicing and building routes. The two stay in sync. Nothing in the field goes dark. The contract runs out underneath you.",
  },
  {
    number: "3",
    title: "Move the rest on your timeframe",
    description:
      "Stay on Dream Sales CRM plus PestPac ERP as long as the contract, or your nerve, says to. Move over to Dream ERP when you're ready.",
  },
];

function ComparisonTable() {
  return (
    <div className="pestpac-comparison__table-wrap" role="region" aria-label="PestPac and Dream comparison" tabIndex="0">
      <table className="pestpac-summary-table">
        <thead>
          <tr>
            <th scope="col" aria-label="Comparison topic"></th>
            <th scope="col">Dream</th>
            <th scope="col">PestPac</th>
          </tr>
        </thead>
        <tbody>
          {comparisonRows.map(({ topic, dream, pestpac }) => (
            <tr
              className={topic === "Third-party integrations" ? "pestpac-comparison__highlight" : undefined}
              key={topic}
            >
              <th scope="row">{topic}</th>
              <td>{dream}</td>
              <td>{pestpac}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function CapabilityComparison() {
  return (
    <details className="pestpac-capability-accordion" open>
      <summary>See the full feature capability comparison (Dream vs PestPac)</summary>
      <div
        className="pestpac-capability-accordion__table-wrap"
        role="region"
        aria-label="Full feature capability comparison"
        tabIndex="0"
      >
        <table className="pestpac-capability-table">
          <thead>
            <tr>
              <th scope="col">Capability</th>
              <th scope="col">Dream</th>
              <th scope="col">PestPac</th>
              <th scope="col">Why Dream wins (or concedes)</th>
            </tr>
          </thead>
          <tbody>
            {capabilityRows.map(([capability, dream, pestpac, reason, pestpacWins]) => (
              <tr className={pestpacWins ? "pp-win" : undefined} key={capability}>
                <th scope="row">{capability}</th>
                <td className={`mark ${dream ? "yes" : "no"}`} aria-label={dream ? "Yes" : "No"}>
                  {dream ? "✅" : "⚪"}
                </td>
                <td className={`mark ${pestpac ? "yes" : "no"}`} aria-label={pestpac ? "Yes" : "No"}>
                  {pestpac ? "✅" : "⚪"}
                </td>
                <td>{reason}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </details>
  );
}

export default function PestPacAlternative() {
  return (
    <div className="pestpac-page">
      <PageMetadata
        title={pestpacAlternativeMetadata.title}
        description={pestpacAlternativeMetadata.description}
        canonical={pestpacAlternativeMetadata.canonical}
        robots="index, follow"
        author={pestpacAlternativeMetadata.author}
        publishedTime={pestpacAlternativeMetadata.publishedTime}
        modifiedTime={pestpacAlternativeMetadata.modifiedTime}
        openGraphDescription={pestpacAlternativeMetadata.description}
        openGraphType="website"
        openGraphImage="https://dreamservicesoftware.com/wp-content/uploads/2026/06/ABC_logo-300x139.png"
      />

      <header className="pestpac-hero">
        <div className="container">
          <p className="pestpac-eyebrow">A sales layer built for pest control</p>
          <h1>{pestpacAlternativeMetadata.h1}</h1>
          <p className="pestpac-hero__intro">
            Dream Sales CRM connects lead management and sales to the service operation that
            follows, while letting you keep your current system in place.
          </p>
          <Link className="btn btn-primary btn-arrow" to="/contact">
            Show me how Dream can help
          </Link>
        </div>
      </header>

      <section className="pestpac-intro">
        <div className="container">
          <h2>What&apos;s the best PestPac alternative for a mid-market operator?</h2>
          <blockquote>
           If you're a mid-market operator on PestPac, the alternative to look at is Dream Service Software, the operator-built CRM and ERP for pest control. PestPac licenses its Sales Center, routing, portal, WDO, and payments as separate modules you stack one at a time. Dream puts those on one customer record. Many operators even start with Dream Sales CRM on top of the PestPac ERP they run.
          </blockquote>
        </div>
      </section>

      <section className="pestpac-disconnect">
        <div className="container">
          <h2>The hidden cost of running pest control on a general field-service platform</h2>
        <p> PestPac works. Operators who've run it twenty years will tell you so. Then a deal closes Thursday afternoon and dispatch can't see it until somebody re-keys the address on Monday. The Sales Center doesn't share records with the back office it's sold next to. The first available slot slips by a week and every deal has to be entered twice. Proposals go out, but nobody follows up.
</p> <p>
And before any of that, loose routes and the windshield time they cost run about $75K a year per 100 techs. Fewer stops per tech, more drive time, same payroll. Costly. And on top of all you pay more and wait longer. Something breaks, you can't call anyone. You open a ticket. </p>   </div>
      </section>

      <section className="pestpac-comparison">
        <div className="container">
          <h2>Comparing PestPac with Dream</h2>
          <ComparisonTable />
          <CapabilityComparison />
        </div>
      </section>

      <section className="pestpac-benefits">
        <div className="container">
          <h2>The benefits of moving the sales layer onto one record</h2>
          <p className="pestpac-section-intro">
            Leaks stop once the sales side and the operation finally share a record.
          </p>
          <div className="pestpac-card-grid">
            {benefits.map(({ title, description }) => (
              <article className="pestpac-card pestpac-benefit-card" key={title}>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="pestpac-strengths">
        <div className="container">
          <h2>PestPac strengths</h2>
          <p>
            PestPac supports established pest control service operations. If it is working for
            your service team, you do not have to turn a sales improvement into an all-at-once
            system change. Dream Sales CRM can run alongside your current ERP, with the integration
            and handoff planned for your setup.
          </p>
        </div>
      </section>

      <section className="pestpac-migration">
        <div className="container">
          <h2>Migrating from PestPac: Sales layer first</h2>
          <p className="pestpac-section-intro">
            If you&apos;re migrating, you don&apos;t have to rip out PestPac on day one. You move the
            sales layer first, where the double-entry and dropped follow-ups cost you. PestPac ERP
            keeps running underneath and you make the full switch when you&apos;re ready.
          </p>
          <div className="pestpac-card-grid">
            {migrationSteps.map(({ number, title, description }) => (
              <article className="pestpac-card pestpac-card--step" key={number}>
                <span>{number}</span>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="pestpac-go-live">
        <div className="container">
          <h2>Go live without the operation going dark.</h2>
        <p>  Reps are closing in Dream within days. The follow-ups that used to be dropped, skipped or forgotten start landing extra deals in the first few weeks.
</p><p>
Thirty minutes. Your data. We'll put a number on the leaks against your tech count and pipeline.</p>
          <Link className="btn btn-primary btn-arrow" to="/contact">
            Show me how Dream can help
          </Link>
        </div>
      </section>

      <section className="pestpac-faq" aria-labelledby="pestpac-faq-title">
        <div className="container">
          <h2 id="pestpac-faq-title">Frequently asked questions</h2>
          <div className="pestpac-faq__items">
            {pestpacAlternativeFaqs.map(({ question, answer }) => (
              <details key={question}>
                <summary>{question}</summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="pestpac-final-cta">
        <div className="container">
          <p className="pestpac-eyebrow">Ready to dream big?</p>
          <h2>See how Dream compares on your own data before you decide anything.</h2>
          <p>
           Bring your tech count and pipeline volume. In 30 minutes we'll look at Dream with your existing back office, run the economics against your real numbers, and tell you plainly if the math doesn't work.
          </p>
          <Link className="btn btn-primary btn-arrow" to="/contact">
            Show me how Dream can help
          </Link>
        </div>
      </section>
    </div>
  );
}
