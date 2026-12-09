import { Link } from "react-router-dom";
import PageMetadata from "../components/PageMetadata.jsx";

const pageTitle =
  "Customer Portal — Self-Serve Scheduling, Billing & E-Signature | Dream Service Software";
const pageDescription =
  "Customer Portal ships with Dream ERP. Your customers self-serve scheduling, billing, and contract e-signatures. Your CSRs work from one screen instead of five. The DIA Service Agent picks up what the portal doesn't.";

const portalFeatures = [
  {
    icon: "schedule",
    title: "Scheduling without the phone tag",
    description:
      "Give customers a clear view of upcoming visits and let them request or make eligible schedule changes. Updates write back to Dream so your team and field technicians stay in sync.",
  },
  {
    icon: "billing",
    title: "Billing and payments in one place",
    description:
      "Customers can see invoices and billing history, then pay securely through Dream Pay. Autopay takes care of recurring charges without another call to the office.",
  },
  {
    icon: "signature",
    title: "Agreements signed online",
    description:
      "Send new agreements and renewals to a customer’s portal inbox. Once signed, the agreement attaches to the customer record automatically.",
  },
  {
    icon: "service",
    title: "One connected customer record",
    description:
      "Service history, billing status, upcoming visits, portal activity, and open DIA Service Agent conversations stay together for your operations team.",
  },
];

const steps = [
  {
    number: "01",
    title: "Customer signs in",
    description:
      "Customers log into the portal using your branding and your domain.",
  },
  {
    number: "02",
    title: "They take care of it",
    description:
      "They reschedule, pay, or sign. The change writes back to Dream in real time.",
  },
  {
    number: "03",
    title: "DIA handles the next step",
    description:
      "The DIA Service Agent picks up requests the portal cannot handle, including out-of-window changes, pricing questions, and after-hours calls.",
  },
];

const comparisons = [
  {
    beforeTitle: "Rescheduling takes a call",
    before:
      "A CSR opens multiple tabs, finds the route, checks the technician’s schedule, and calls the customer back.",
    afterTitle: "Customers can reschedule online",
    after:
      "Eligible changes are submitted through the portal and reflected in Dream, so the field team sees the updated visit.",
  },
  {
    beforeTitle: "Payment follow-up consumes CSR time",
    before:
      "Invoice questions and payment chasing add hours of work each week, and customers have no easy way to pay.",
    afterTitle: "Billing is available in the portal",
    after:
      "Customers can review billing history and pay through Dream Pay, with autopay for recurring charges.",
  },
  {
    beforeTitle: "Agreements move through paper",
    before:
      "Agreements and renewals are printed, signed in the office, scanned back, and sometimes lose a page.",
    afterTitle: "Agreements are signed online",
    after:
      "Customers review and sign from the portal, and the completed agreement is attached to their record.",
  },
  {
    beforeTitle: "After-hours calls go to voicemail",
    before:
      "Calls wait until the office reopens or get routed to a paid answering service.",
    afterTitle: "DIA Service Agent can respond",
    after:
      "The agent can answer, handle eligible requests within your rules, and escalate conversations when needed.",
  },
];

const relatedFeatures = [
  {
    title: "DIA Service Agent",
    description:
      "Answers inbound calls the portal does not catch, including rescheduling, pricing, contract questions, and after-hours requests.",
    to: "/contact",
  },
  {
    title: "AI-driven scheduling and routing",
    description:
      "Plan and optimize technician routes so your operation can get more from the team already in the field.",
    to: "/software-features#salesfeature10",
  },
  {
    title: "Dream Pay",
    description:
      "Payment processing for your operation and convenient payment options for your customers.",
    to: "/software-features#salesfeature11",
  },
  {
    title: "Batch management and invoicing",
    description:
      "Review completed work and release invoices together, with billing matched to the way each customer pays.",
    to: "/software-features#salesfeature6",
  },
];

const portalIcons = {
  schedule: (
    <>
      <rect x="3.5" y="5" width="17" height="16" rx="2" />
      <path d="M7.5 3v4M16.5 3v4M3.5 10h17M8 14h3M8 17h3" />
    </>
  ),
  billing: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M3 10h18M7 15h3" />
    </>
  ),
  signature: (
    <>
      <path d="M6 3.5h8l4 4V20H6z" />
      <path d="M14 3.5V8h4M8.5 15.5c2-3 3-.8 4 0s2.5.8 3.5-.5" />
    </>
  ),
  service: (
    <>
      <path d="M4 19.5h16M6 16V9l6-4 6 4v7" />
      <path d="M9 16v-3h6v3M8 10h.01M16 10h.01" />
    </>
  ),
};

function PortalIcon({ name }) {
  return (
    <span className="portal-feature-icon" aria-hidden="true">
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {portalIcons[name]}
      </svg>
    </span>
  );
}

function PortalPreview() {
  return (
    <div className="portal-preview" aria-label="Illustrative customer portal preview">
      <div className="portal-preview-header">
        <div>
          <span className="portal-preview-overline">CUSTOMER PORTAL</span>
          <h2>Good morning, Morgan</h2>
        </div>
        <span className="portal-preview-avatar" aria-hidden="true">
          M
        </span>
      </div>
      <div className="portal-preview-account">
        <span>ACCOUNT</span>
        <strong>Home service plan</strong>
        <small>Customer since 2021</small>
      </div>
      <div className="portal-preview-visit">
        <div>
          <span className="portal-preview-overline">UPCOMING VISIT</span>
          <strong>Tuesday, May 21</strong>
          <small>Arrival window: 9:00 AM – 11:00 AM</small>
        </div>
        <span className="portal-visit-status">Scheduled</span>
      </div>
      <div className="portal-preview-billing">
        <div>
          <span className="portal-preview-overline">LATEST INVOICE</span>
          <strong>$89.00</strong>
        </div>
        <span>View invoice <span aria-hidden="true">→</span></span>
      </div>
      <div className="portal-preview-agreement">
        <span className="portal-agreement-mark" aria-hidden="true">✓</span>
        <div>
          <strong>Renewal agreement</strong>
          <small>Ready for your review</small>
        </div>
        <span className="portal-agreement-action">Review</span>
      </div>
      <p className="portal-preview-caption">A simple, branded place for customers to manage service.</p>
    </div>
  );
}

export default function CustomerPortal() {
  return (
    <div className="customer-portal-page">
      <PageMetadata
        title={pageTitle}
        description={pageDescription}
        canonical="https://dreamservicesoftware.com/customer-portal/"
        modifiedTime="2026-06-02T10:13:16+00:00"
        openGraphImage="https://dreamservicesoftware.com/wp-content/uploads/2021/11/about-us.png"
        twitterReadingTime="3 minutes"
        siteVerification="Ta9fZeMt2vMblz0CtqZYRkUg8tNBKtmFi98vNNyN2f0"
      />

      <section className="portal-hero">
        <div className="container portal-hero-layout">
          <div className="portal-hero-copy">
            <p className="portal-eyebrow">CUSTOMER EXPERIENCE</p>
            <h1>Give your customers a portal. Get your office back.</h1>
            <p className="portal-hero-description">
              Dream’s Customer Portal lets customers self-serve scheduling,
              billing, and contract e-signatures. Your CSRs work from one
              screen instead of toggling between five. The DIA Service Agent
              picks up what the portal doesn’t.
            </p>
            <Link className="btn btn-primary btn-arrow" to="/contact">
              Book my 30-minute demo
            </Link>
          </div>
          <PortalPreview />
        </div>
      </section>

      <section className="portal-audience" aria-labelledby="portal-audience-title">
        <div className="container portal-audience-layout">
          <div>
            <p className="portal-eyebrow">BUILT FOR YOUR TEAM</p>
            <h2 id="portal-audience-title">
              Built for the office and operations managers at mid-market pest
              control operations.
            </h2>
          </div>
          <p>
            Whether you have 10 or 1,000 technicians, residential or
            commercial mix, you’re probably spending half your CSR shift on
            calls that should self-serve: scheduling changes, invoice
            questions, contract renewals. The portal pulls that work off your
            team, and the AI customer-service agent handles the calls that
            still come through.
          </p>
        </div>
      </section>

      <section className="portal-features" aria-labelledby="portal-features-title">
        <div className="container">
          <div className="portal-section-heading">
            <p className="portal-eyebrow">SELF-SERVICE, CONNECTED TO DREAM</p>
            <h2 id="portal-features-title">One portal. Fewer calls to the office.</h2>
            <p>
              Give customers the everyday tools they need while your team
              keeps the full picture in Dream.
            </p>
          </div>
          <div className="portal-feature-grid">
            {portalFeatures.map((feature) => (
              <article className="portal-feature-card" key={feature.title}>
                <PortalIcon name={feature.icon} />
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="portal-views" aria-labelledby="portal-views-title">
        <div className="container">
          <div className="portal-section-heading portal-section-heading--center">
            <p className="portal-eyebrow">HOW IT WORKS</p>
            <h2 id="portal-views-title">A clear view for customers and your team</h2>
          </div>
          <div className="portal-view-grid">
            <article className="portal-view-card">
              <span className="portal-view-label">OPERATOR VIEW · DREAM</span>
              <h3>Everything your team needs on one record.</h3>
              <p>
                Service history, billing status, schedule, portal activity,
                and open DIA Service Agent conversations — together in Dream.
              </p>
              <ul>
                <li>Customer and service history</li>
                <li>Upcoming visits and billing status</li>
                <li>Portal activity and agent conversations</li>
              </ul>
            </article>
            <article className="portal-view-card portal-view-card--green">
              <span className="portal-view-label">CUSTOMER VIEW · YOUR BRAND</span>
              <h3>Everyday account tasks made easy.</h3>
              <p>
                Customers can find the information they need and take action
                without calling your office.
              </p>
              <ul>
                <li>Account summary and upcoming visits</li>
                <li>Invoices, payments, and service history</li>
                <li>Rescheduling controls and e-signature inbox</li>
              </ul>
            </article>
          </div>
        </div>
      </section>

      <section className="portal-flow" aria-labelledby="portal-flow-title">
        <div className="container">
          <div className="portal-section-heading portal-section-heading--center">
            <p className="portal-eyebrow">A SIMPLE CUSTOMER FLOW</p>
            <h2 id="portal-flow-title">From sign-in to self-service</h2>
          </div>
          <div className="portal-flow-grid">
            {steps.map((step) => (
              <article className="portal-flow-step" key={step.number}>
                <span className="portal-flow-number">{step.number}</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="portal-comparison" aria-labelledby="portal-comparison-title">
        <div className="container">
          <div className="portal-section-heading">
            <p className="portal-eyebrow">BEFORE / AFTER</p>
            <h2 id="portal-comparison-title">
              Give your office time back for the work that needs a person.
            </h2>
          </div>
          <div className="portal-comparison-grid">
            <h3 className="portal-comparison-heading">WITHOUT CUSTOMER PORTAL</h3>
            <h3 className="portal-comparison-heading portal-comparison-heading--green">
              WITH CUSTOMER PORTAL + DIA SERVICE AGENT
            </h3>
            {comparisons.map((item) => (
              <div className="portal-comparison-pair" key={item.beforeTitle}>
                <article className="portal-comparison-card">
                  <h4>{item.beforeTitle}</h4>
                  <p>{item.before}</p>
                </article>
                <article className="portal-comparison-card portal-comparison-card--after">
                  <h4>{item.afterTitle}</h4>
                  <p>{item.after}</p>
                </article>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="portal-related" aria-labelledby="portal-related-title">
        <div className="container">
          <div className="portal-section-heading">
            <p className="portal-eyebrow">CONNECTED TO YOUR OPERATION</p>
            <h2 id="portal-related-title">Related features</h2>
          </div>
          <div className="portal-related-grid">
            {relatedFeatures.map((feature) => (
              <article className="portal-related-card" key={feature.title}>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
                <Link to={feature.to}>
                  Explore feature <span aria-hidden="true">→</span>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="portal-cta" aria-labelledby="portal-cta-title">
        <div className="container">
          <p className="portal-eyebrow">SEE IT IN YOUR OPERATION</p>
          <h2 id="portal-cta-title">
            Give customers an easier way to manage service.
          </h2>
          <p>
            Book a 30-minute demo to see how the Customer Portal and DIA
            Service Agent fit into your operation.
          </p>
          <Link className="btn btn-primary btn-arrow" to="/contact">
            Book my 30-minute demo
          </Link>
        </div>
      </section>
    </div>
  );
}
