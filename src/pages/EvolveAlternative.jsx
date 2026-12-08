import { Link } from "react-router-dom";
import PageMetadata from "../components/PageMetadata.jsx";
import {
  evolveAlternativeFaqs,
  evolveAlternativeMetadata,
  evolveAlternativeStructuredFaqs,
} from "../data/evolveAlternative.js";

const comparisonRows = [
  {
    topic: "Pest-built, or a pest edition of a multi-trade platform",
    dream:
      "Pest-only, operator-built, on real pest routes since 2012 and still operating. WDO, E-Logbook, IPM, technician-as-lead-source: pest workflows, in the box.",
    evolve:
      "Markets end-to-end pest control software, as the pest edition of a field-service platform that also runs lawn, HVAC, plumbing, pool, electrical, mechanical, and commercial.",
  },
  {
    topic: "A Sales CRM that closes deals",
    dream:
      "Single-call handraiser-to-cash, multi-service one-quote, automated post-proposal follow-up, closed-loop lead-source attribution. It closes the deal and logs it.",
    evolve:
      "Markets a CRM and a Lead Line for tracking. Single-call close and automated post-proposal nurture aren't in the marketed modules.",
  },
  {
    topic: "AI across the whole arc",
    dream:
      "AI runs the full arc: an AI sales agent from handraiser to e-signature to scheduling, an AI customer-service agent on routine inbound, AI scheduling inside the ERP.",
    evolve:
      "Co-Pilot is AI route optimization, one feature. The rest of the customer arc is manual.",
  },
  {
    topic: "California-grade WDO and E-Logbook",
    dream:
      "WDO and E-Logbook built in-house; relied on by a California-compliance team for inspections.",
    evolve:
      "Not in the marketed modules. In a regulated state, compliance falls back to paper or a separate app.",
  },
  {
    topic: "Voice of the customer, after the service call",
    dream:
      "Dream Pulse ships as a peer product: voice-of-customer, NPS, and QA on the same record, so service turns into reviews, retention, and referrals.",
    evolve: "No equivalent product marketed.",
  },
  {
    topic: "Multi-vertical reach and a wide integration list",
    dream: "Pest-only by design. If you run mixed trades under one roof, that focus is a constraint, not a fit.",
    evolve:
      "Eight verticals, a 500-plus integration list, and a support team its customers genuinely like. If you run more than pest control, or live on a long integration tail, that's Evolve's real edge.",
    evolveWins: true,
  },
];

const capabilityRows = [
  ["Pest-built origin (not multi-vertical FSM)", true, false, "Evolve serves eight verticals; Dream is pest-only."],
  ["Customer arc from handraiser to advocacy", true, false, "Dream manages the full journey, not just the transaction."],
  ["System of record", true, false, "Dream keeps every handoff in one customer record."],
  ["System of intelligence", true, false, "Dream uses AI on the same data that runs the business."],
  ["System of action / agents", true, false, "Dream automates the work, not just the tracking."],
  ["CRM", true, true, "Both market a CRM."],
  ["Lead tracking / lead generation", true, true, "Evolve markets a Lead Line for tracking."],
  ["Sales CRM with single-call handraiser-to-cash", true, false, "Not in Evolve's marketed modules."],
  ["Automated post-proposal nurture", true, false, "Dream keeps leads moving after the proposal."],
  ["Multi-channel sales (phone, field, D2D, web-bot)", true, false, "Not broken out on Evolve's homepage."],
  ["Multi-service one-quote flow", true, false, "Not in Evolve's marketed modules."],
  ["Paperless agreement and e-sign", true, true, "Evolve's profile lists electronic signatures."],
  ["Estimating and quoting", true, true, "Evolve markets an estimating module."],
  ["Back office", true, true, "Evolve markets back-office management; Dream's is a native ERP layer."],
  ["Work order management", true, true, "Dream manages work orders in one connected flow."],
  ["Dispatch management", true, true, "Both market dispatch."],
  ["AI-driven route optimization", true, true, "Evolve's Co-Pilot; Dream's AI lives across the whole arc, not just routing."],
  ["GPS tracking", true, true, "Evolve markets GPS."],
  ["Field tech mobile app", true, true, "Dream gives technicians a faster field experience."],
  ["Inventory management", true, true, "Both market inventory."],
  ["Invoicing, billing, payments", true, true, "Both market payments."],
  ["WDO / E-Logbook compliance", true, false, "Not in Evolve's marketed modules; built in-house at Dream."],
  ["IPM digital templates / forms", true, false, "Pest-specific workflows Evolve doesn't market."],
  ["Customer / employee advocacy (voice-of-customer, NPS, QA)", true, false, "Dream Pulse ships as a peer product; Evolve markets no equivalent."],
  ["Multi-vertical market presence", false, true, "Evolve fits operators running mixed trades; Dream is pest-only by design.", true],
  ["Customer-service reputation", false, true, "A genuine Evolve strength, earned in their reviews.", true],
];

const benefits = [
  {
    title: "A CRM that closes the deal",
    description:
      "Evolve tracks leads. It doesn't run a single-call handraiser-to-cash or fire the follow-up once a proposal is out. Dream does both. The quote, the e-signature, and the automated follow-up all live where the deal does, so fewer proposals go cold and you see which source actually closed.",
  },
  {
    title: "AI that runs the whole arc",
    description:
      "Evolve's Co-Pilot optimizes routes. That's one job. Dream's AI runs the whole arc: an AI sales agent takes a handraiser to quote to e-signature to scheduling, and an AI customer-service agent absorbs the routine inbound your CSRs field all day.",
  },
  {
    title: "California-grade WDO and E-Logbook, in the box",
    description:
      "A general field-service platform doesn't carry WDO or E-Logbook. Dream built them in-house, and a California-compliance team relies on them for inspections.",
  },
];

const migrationSteps = [
  {
    number: "1",
    title: "Move the sales layer",
    description:
      "Dream Sales CRM sits on top of your Evolve back office through one integration point. Reps get single-call close, automated follow-up, and one-quote multi-service. The rest of your operation runs exactly as it does today.",
  },
  {
    number: "2",
    title: "Run them together",
    description:
      "Reps close in Dream. Evolve keeps dispatching and invoicing. The two stay in sync. Nothing in the field goes dark.",
  },
  {
    number: "3",
    title: "Move the rest on your timeline",
    description:
      "When you're ready, move the operation onto Dream ERP and add Dream Pulse: one record from handraiser to advocacy. You pick the date.",
  },
];

function ComparisonTable() {
  return (
    <div
      className="pestpac-comparison__table-wrap"
      role="region"
      aria-label="Evolve and Dream comparison"
      tabIndex="0"
    >
      <table className="pestpac-summary-table">
        <thead>
          <tr>
            <th scope="col" aria-label="Comparison topic"></th>
            <th scope="col">Dream</th>
            <th scope="col">Evolve</th>
          </tr>
        </thead>
        <tbody>
          {comparisonRows.map(({ topic, dream, evolve, evolveWins }) => (
            <tr
              className={evolveWins ? "pestpac-comparison__highlight pp-win" : undefined}
              key={topic}
            >
              <th scope="row">{topic}</th>
              <td className="dream" data-label="Dream">{dream}</td>
              <td className="pp" data-label="Evolve">{evolve}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function CapabilityComparison() {
  return (
    <details className="pestpac-capability-accordion">
      <summary>See the full feature capability comparison (Dream vs Evolve)</summary>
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
              <th scope="col">Evolve</th>
              <th scope="col">Why Dream wins (or concedes)</th>
            </tr>
          </thead>
          <tbody>
            {capabilityRows.map(([capability, dream, evolve, reason, evolveWins]) => (
              <tr className={evolveWins ? "pp-win" : undefined} key={capability}>
                <th scope="row">{capability}</th>
                <td className={`mark ${dream ? "yes" : "no"}`} aria-label={dream ? "Yes" : "No"}>
                  {dream ? "✅" : "⚪"}
                </td>
                <td className={`mark ${evolve ? "yes" : "no"}`} aria-label={evolve ? "Yes" : "No"}>
                  {evolve ? "✅" : "⚪"}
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

export default function EvolveAlternative() {
  return (
    <div className="pestpac-page evolve-page">
      <PageMetadata
        title={evolveAlternativeMetadata.title}
        description={evolveAlternativeMetadata.description}
        canonical={evolveAlternativeMetadata.canonical}
        robots="index, follow"
        author={evolveAlternativeMetadata.author}
        publishedTime={evolveAlternativeMetadata.publishedTime}
        modifiedTime={evolveAlternativeMetadata.modifiedTime}
        openGraphDescription={evolveAlternativeMetadata.description}
        openGraphType="website"
        openGraphImage="https://dreamservicesoftware.com/wp-content/uploads/2026/06/ABC_logo-300x139.png"
      />

      <header className="pestpac-hero">
        <div className="container">
            <h1>{evolveAlternativeMetadata.h1}</h1>
          <p className="pestpac-hero__intro">
            Evolve covers eight trades on one platform, pest control among them. Dream is built for pest control only: Sales CRM, ERP, and the voice-of-customer layer that turns service into reviews and referrals, all on one record from handraiser to advocacy.
          </p>
          <Link className="btn btn-primary btn-arrow" to="/contact">
            Show me how Dream can help
          </Link>
        </div>
      </header>

      <section className="pestpac-intro">
        <div className="container">
          <h2>What&apos;s the best Evolve alternative for a mid-market pest control operator?</h2>
          <blockquote>{evolveAlternativeStructuredFaqs[0].answer}</blockquote>
        </div>
      </section>

      <section className="pestpac-disconnect">
        <div className="container">
          <h2>The hidden cost of running pest control on a general field-service platform</h2>
        <p>  Evolve does a lot of jobs for a lot of trades. For a pest operator that's the catch. You get a CRM that tracks leads but doesn't close them. No single-call handraiser-to-cash. No automated follow-up once the proposal is out. A rep sends a quote Tuesday, gets busy, and nobody chases it. The deal goes cold, and the real pipeline ends up in a spreadsheet next to the system that's supposed to run it.</p>

<p>Then there's the pest-specific depth. Evolve markets end-to-end pest control software, but WDO and E-Logbook aren't in the modules, so in a regulated state the compliance log falls back to paper or a second app. The AI is route optimization. One feature. It doesn't touch the rest of the customer arc. Evolve's breadth across eight trades is genuine. The pest depth underneath it just isn't there.</p>
        </div>
      </section>

      <section className="pestpac-comparison">
        <div className="container">
          <h2>Comparing Evolve with Dream</h2>
          <ComparisonTable />
          <CapabilityComparison />
        </div>
      </section>

      <section className="pestpac-benefits">
        <div className="container">
          <h2>The benefits of Dream, the CRM and ERP built only for pest control</h2>
          <p className="pestpac-section-intro">
            What changes when the platform is pest-built instead of a general FSM with a pest
            setting.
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
          <h2>Evolve strengths</h2>
          <p>
            Give credit where it's due. Evolve runs eight trades on one platform, carries a long integration list, and has a support team its customers genuinely like, and that reputation is earned. If you run mixed services under one roof, or you live on a wide integration tail, Evolve is a real fit. But if you're a pest operator who wants a CRM that closes deals, plus the compliance and customer-retention work only pest control needs, keep reading.
          </p>
        </div>
      </section>

      <section className="pestpac-migration">
        <div className="container">
          <h2>Migrating from Evolve: Sales layer first</h2>
          <p className="pestpac-section-intro">
            Start with the sales layer, where the leads-don't-close gap costs you most. Evolve keeps running the back office underneath. You make the full move to Dream when you're ready.  </p>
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
          <h2>Go live quickly and easily.</h2>
          <p>
            Your reps can start selling in Dream while the Evolve back office keeps running. Put
            automated follow-up to work and see where a pest-built CRM closes the gaps.
          </p>
          <p>
            Thirty minutes. Your data. We&apos;ll put a number on the leaks against your tech
            count and pipeline.
          </p>
          <Link className="btn btn-primary btn-arrow" to="/contact">
            Show me how Dream can help
          </Link>
        </div>
      </section>

      <section className="pestpac-faq" aria-labelledby="evolve-faq-title">
        <div className="container">
          <h2 id="evolve-faq-title">Frequently asked questions</h2>
          <div className="pestpac-faq__items">
            {evolveAlternativeFaqs.map(({ question, answer }) => (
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
            Bring your tech count and pipeline volume. In 30 minutes we'll look at Dream against your Evolve setup, run the economics against your real numbers, and tell you plainly if the math doesn't work.
          </p>
          <Link className="btn btn-primary btn-arrow" to="/contact">
            Show me how Dream can help
          </Link>
        </div>
      </section>
    </div>
  );
}
