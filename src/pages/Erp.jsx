import { Link } from "react-router-dom";
import PageMetadata from "../components/PageMetadata.jsx";

const pageTitle =
  "ERP - Pest Control CRM Software | Pest Management Software - Dream Service Software";
const pageDescription =
  "Replace your generic FSM and consolidate work orders, routing, compliance, and invoicing into one pest-native platform. Purpose-built to shorten your service-to-cash cycle.";
const pageOpenGraphDescription =
  "Product 02 Dream ERP Signed deal to back office. Replace your generic FSM and consolidate work orders, routing, compliance, and invoicing into one pest-native platform. Purpose-built to shorten your service-to-cash cycle — not a generic operations tool with a pest skin on top.  Request a Demo See Dream Sales CRM instead → Shortened service-to-cash… Continue reading ERP";

const features = [
  {
    icon: "work",
    title: "Work Order Management",
    description:
      "Create, assign, and track work orders from initiation to completion in real time. Technician notes, chemical logs, and completion photos attached automatically — compliance ready.",
  },
  {
    icon: "dispatch",
    title: "Dispatch Management",
    description:
      "Real-time dispatcher board gives your ops team full visibility into tech locations, job status, and daily progress. Reassign, reroute, and prioritize on the fly without picking up the phone.",
  },
  {
    icon: "schedule",
    title: "AI Scheduling & Routing",
    description:
      "Intelligent scheduling engine balances technician capacity, territory density, and service urgency to build optimal daily routes — fewer drive miles, more stops per day.",
  },
  {
    icon: "route",
    title: "Route Optimizer & Best Fit",
    description:
      "Best fit scheduling matches the right technician to each job based on proximity, certifications, and customer history. Route Optimizer then sequences the day for maximum efficiency.",
  },
  {
    icon: "fleet",
    title: "VRM",
    description:
      "Vehicle and resource management keeps your fleet visible and accountable. Track mileage, maintenance windows, and equipment assignment across your entire operation from one screen.",
  },
  {
    icon: "mobile",
    title: "Field Tech Mobile",
    description:
      "Native mobile app gives techs their schedule, customer history, service instructions, and product labels — offline-capable. Clock in, complete, and collect payment without calling the office.",
  },
  {
    icon: "invoice",
    title: "Batch & Invoice Reconciliation",
    description:
      "End-of-route invoicing runs automatically. Batch reconciliation flags discrepancies between work completed and revenue collected — closing the gap between service delivery and cash collected.",
  },
  {
    icon: "compliance",
    title: "E-Logbook & WDO / Termite Compliance",
    description:
      "Digital pest logbooks that satisfy state regulatory requirements without paper. WDO inspections and termite reports generated, signed, and delivered in minutes, not days.",
  },
  {
    icon: "payment",
    title: "Dream Pay",
    description:
      "Integrated payment processing handles cards, ACH, and recurring billing with next-day funding — no third-party merchant account required. Reconciles directly against the work order.",
  },
  {
    icon: "inventory",
    title: "Auto Inventory Management",
    description:
      "Chemical and supply inventory tracked automatically against work orders completed. Low-stock alerts, usage reports by tech and product, and reorder triggers — all without a clipboard.",
  },
];

const processSteps = [
  {
    number: "01",
    title: "Work order dispatched",
    description:
      "AI routing assigns the right tech with the right products — optimized route sent to their mobile app.",
  },
  {
    number: "02",
    title: "Service completed",
    description:
      "Tech logs chemicals, captures signature, and uploads completion photo — all from their phone.",
  },
  {
    number: "03",
    title: "Invoice generated",
    description:
      "Batch invoicing runs automatically at end of route. Customers notified via SMS with a pay link.",
  },
  {
    number: "04",
    title: "Payment collected",
    description:
      "Dream Pay processes card or ACH in seconds. Next-day funding. No manual reconciliation.",
  },
];

const featureIcons = {
  work: (
    <>
      <rect x="5" y="3.5" width="14" height="17" rx="2" />
      <path d="M9 8h6M9 12h6M9 16h3" />
    </>
  ),
  dispatch: (
    <>
      <path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z" />
      <circle cx="12" cy="10" r="2.2" />
    </>
  ),
  schedule: (
    <>
      <rect x="3.5" y="5" width="17" height="16" rx="2" />
      <path d="M7.5 3v4M16.5 3v4M3.5 10h17M8 14h3M8 17h3" />
    </>
  ),
  route: (
    <>
      <path d="m13 2.5-8 11h6l-1 8 9-12h-6z" />
    </>
  ),
  fleet: (
    <>
      <path d="M3 16v-3l2-5h11l3 5v3" />
      <path d="M3 13h16M6.5 16v2M16 16v2" />
      <circle cx="7" cy="16" r="1" />
      <circle cx="16" cy="16" r="1" />
    </>
  ),
  mobile: (
    <>
      <rect x="7" y="2.5" width="10" height="19" rx="2" />
      <path d="M11 18.5h2" />
    </>
  ),
  invoice: (
    <>
      <path d="M5 20V11M10 20V5M15 20v-7M20 20V8" />
    </>
  ),
  compliance: (
    <>
      <path d="M6 3.5h8l4 4V20H6z" />
      <path d="M14 3.5V8h4M9 14l2 2 4-4" />
    </>
  ),
  payment: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M3 10h18M7 15h3" />
    </>
  ),
  inventory: (
    <>
      <path d="m12 3 8 4.5v9L12 21l-8-4.5v-9z" />
      <path d="m4 7.5 8 4.5 8-4.5M12 12v9M8 5.2l8 4.5" />
    </>
  ),
};

function FeatureIcon({ name }) {
  return (
    <span className="sales-feature-icon" aria-hidden="true">
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {featureIcons[name]}
      </svg>
    </span>
  );
}

export default function Erp() {
  return (
    <div className="sales-crm-page erp-page">
      <PageMetadata
        title={pageTitle}
        description={pageDescription}
        openGraphDescription={pageOpenGraphDescription}
        canonical="https://dreamservicesoftware.com/erp/"
        modifiedTime="2026-07-14T07:22:48+00:00"
        twitterReadingTime="3 minutes"
        siteVerification="Ta9fZeMt2vMblz0CtqZYRkUg8tNBKtmFi98vNNyN2f0"
      />

      <section className="sales-crm-hero">
        <div className="container">
          <div className="sales-crm-hero-content">
            <p className="sales-product-label">PRODUCT 02</p>
            <h1>Dream ERP</h1>
            <p className="sales-crm-tagline">Signed deal to back office.</p>
            <p className="sales-crm-description">
              Replace your generic FSM and consolidate work orders, routing,
              compliance, and invoicing into one pest-native platform.
              Purpose-built to shorten your service-to-cash cycle — not a
              generic operations tool with a pest skin on top.
            </p>
            <div className="sales-crm-actions">
              <Link className="btn btn-primary btn-arrow" to="/contact">
                Request a Demo
              </Link>
              <Link className="erp-sales-link" to="/sales-crm">
                See Dream Sales CRM instead <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <div className="erp-proof-bar">
        <span aria-hidden="true">✓</span>
        Shortened service-to-cash cycles across every customer
      </div>

      <section className="sales-crm-features" aria-labelledby="erp-features-title">
        <div className="container">
          <div className="sales-section-heading">
            <p className="sales-section-eyebrow">WHAT'S INSIDE</p>
            <h2 id="erp-features-title">
              Built for the field.
              <span>Optimized for the bottom line.</span>
            </h2>
            <p className="sales-section-intro">
              Everything from dispatch to payment collection — consolidated
              into one platform your techs will actually use.
            </p>
          </div>

          <div className="sales-features-grid">
            {features.map((feature) => (
              <article className="sales-feature-card" key={feature.title}>
                <FeatureIcon name={feature.icon} />
                <div>
                  <h3>{feature.title}</h3>
                  <p>{feature.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="sales-process" aria-labelledby="erp-process-title">
        <div className="container">
          <div className="sales-section-heading sales-section-heading--center">
            <p className="sales-section-eyebrow">HOW IT FLOWS</p>
            <h2 id="erp-process-title">
              From dispatched tech to collected payment
            </h2>
          </div>
          <div className="sales-process-grid">
            {processSteps.map((step) => (
              <article className="sales-process-step" key={step.number}>
                <span className="sales-process-number">{step.number}</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="sales-testimonials" aria-label="ERP customer testimonial">
        <div className="container">
          <article className="sales-testimonial-card erp-testimonial-card">
            <span className="sales-quote-mark" aria-hidden="true">
              “
            </span>
            <p>
              Dream has been a game-changer for our business, providing an
              all-in-one CRM that seamlessly integrates with service, routing,
              and accounting needs.
            </p>
            <div className="erp-testimonial-author">
              <span className="erp-testimonial-avatar" aria-hidden="true">
                RJ
              </span>
              <div className="sales-testimonial-author">
                <h3>Russell Jenkins</h3>
                <span>ABC Home &amp; Commercial Services</span>
              </div>
            </div>
          </article>
        </div>
      </section>

      <section className="sales-crm-cta" aria-labelledby="erp-cta-title">
        <div className="container">
          <h2 id="erp-cta-title">
            Ready to replace your FSM with something built for pest?
          </h2>
          <p>
            Book a 30-minute demo with one of our pest control specialists.
            We'll walk through your current ops setup and show you exactly where
            Dream ERP compresses your service-to-cash cycle.
          </p>
          <Link className="btn btn-primary btn-arrow" to="/contact">
            Request a Demo
          </Link>
        </div>
      </section>
    </div>
  );
}
