import { Link } from "react-router-dom";
import PageMetadata from "../components/PageMetadata.jsx";

const pageTitle =
  "Pulse - Pest Control CRM Software | Pest Management Software - Dream Service Software";
const pageDescription =
  "Close the loop on every customer relationship. Dream Pulse delights customers after the service, retains them through renewals, and turns your happiest accounts into a referral engine.";
const pageOpenGraphDescription =
  "Product 03 Dream Pulse Service to advocacy. Close the loop on every customer relationship. Dream Pulse delights customers after the service, retains them through renewals, and converts your happiest accounts into the referral engine your sales team never had.  Book a Demo See Dream ERP instead → Automated review generation across every completed service… Continue reading Pulse";

const features = [
  {
    icon: "feedback",
    title: "Customer Delight & Feedback",
    description:
      "Automated post-service surveys sent at the right moment — not a week later. Real-time alerts surface unhappy customers before they churn, so your team can recover the relationship fast.",
  },
  {
    icon: "advocacy",
    title: "Customer Advocacy",
    description:
      "Turn satisfied customers into your best sales channel. Automated review requests, referral prompts, and social proof generation — triggered by service completion, not manual follow-up.",
  },
  {
    icon: "loyalty",
    title: "Customer Loyalty & Engagement",
    description:
      "Renewal reminders, seasonal outreach, and loyalty milestones — all running automatically. Customers who feel remembered renew at higher rates and refer more often.",
  },
  {
    icon: "employee",
    title: "Employee Delight & Feedback",
    description:
      "Pulse surveys, recognition workflows, and performance feedback loops for your team. Happy technicians deliver better service — and stay longer. Track the correlation in your dashboard.",
  },
  {
    icon: "quality",
    title: "Service Quality Flashlight",
    description:
      "Every service event scored against your quality benchmarks in real time. Spot pattern failures by tech, route, or service type before they become complaint volume or churn.",
  },
  {
    icon: "insights",
    title: "AI Insights & Self-Learning",
    description:
      "The platform learns from your operation over time — surfacing root causes of churn, identifying your highest-value customer segments, and recommending the next best action for every account.",
  },
];

const processSteps = [
  {
    number: "01",
    title: "Service completed",
    description:
      "Technician closes the job. Dream Pulse picks up automatically — no manual trigger required.",
  },
  {
    number: "02",
    title: "Feedback captured",
    description:
      "Customer receives a timely survey. Unhappy scores trigger an immediate alert to your team for recovery.",
  },
  {
    number: "03",
    title: "Review requested",
    description:
      "Happy customers get a frictionless review prompt — Google, Yelp, or your preferred platform — at the right moment.",
  },
  {
    number: "04",
    title: "Loyalty built",
    description:
      "Renewal reminders, referral prompts, and loyalty milestones keep customers engaged between service visits.",
  },
];

const assurances = [
  "Automated review generation across every completed service",
  "Churn signals surfaced before customers cancel",
  "Works alongside Dream CRM and ERP or standalone",
];

const featureIcons = {
  feedback: (
    <>
      <path d="M20 11.5a7.5 7.5 0 0 1-7.5 7.5H6l-3 2v-6a7.5 7.5 0 1 1 17-3.5Z" />
    </>
  ),
  advocacy: (
    <>
      <path d="m12 3 2.7 5.5 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z" />
    </>
  ),
  loyalty: (
    <>
      <path d="m4 16 5-5 3 3 7-8" />
      <path d="M14 6h5v5" />
    </>
  ),
  employee: (
    <>
      <circle cx="9" cy="8" r="3" />
      <path d="M3.5 20v-1a5.5 5.5 0 0 1 11 0v1M16 5.5a3 3 0 0 1 0 5.8M18 14a4 4 0 0 1 2.5 3.7V20" />
    </>
  ),
  quality: (
    <>
      <path d="m13 2.5-8 11h6l-1 8 9-12h-6z" />
    </>
  ),
  insights: (
    <>
      <path d="M5 20V11M10 20V5M15 20v-7M20 20V8" />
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

export default function Pulse() {
  return (
    <div className="sales-crm-page pulse-page">
      <PageMetadata
        title={pageTitle}
        description={pageDescription}
        openGraphDescription={pageOpenGraphDescription}
        canonical="https://dreamservicesoftware.com/pulse/"
        modifiedTime="2026-07-14T07:21:42+00:00"
        twitterReadingTime="2 minutes"
        siteVerification="Ta9fZeMt2vMblz0CtqZYRkUg8tNBKtmFi98vNNyN2f0"
      />

      <section className="sales-crm-hero">
        <div className="container">
          <div className="sales-crm-hero-content">
            <p className="sales-product-label">PRODUCT 03</p>
            <h1>Dream Pulse</h1>
            <p className="sales-crm-tagline">Service to advocacy.</p>
            <p className="sales-crm-description">
              Close the loop on every customer relationship. Dream Pulse
              delights customers after the service, retains them through
              renewals, and converts your happiest accounts into the referral
              engine your sales team never had.
            </p>
            <div className="sales-crm-actions">
              <Link className="btn btn-primary btn-arrow" to="/contact">
                Book a Demo
              </Link>
              <Link className="erp-sales-link" to="/erp">
                See Dream ERP instead <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="pulse-proof-bar" aria-label="Dream Pulse benefits">
        <div className="container">
          {assurances.map((assurance) => (
            <p key={assurance}>
              <span aria-hidden="true">✓</span>
              {assurance}
            </p>
          ))}
        </div>
      </section>

      <section
        className="sales-crm-features"
        aria-labelledby="pulse-features-title"
      >
        <div className="container">
          <div className="sales-section-heading">
            <p className="sales-section-eyebrow">WHAT'S INSIDE</p>
            <h2 id="pulse-features-title">
              Every touchpoint after the sale.
              <span>Handled automatically.</span>
            </h2>
            <p className="sales-section-intro">
              Built for pest control operators who want the full arc — not just
              the close.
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

      <section
        className="sales-process"
        aria-labelledby="pulse-process-title"
      >
        <div className="container">
          <div className="sales-section-heading sales-section-heading--center">
            <p className="sales-section-eyebrow">HOW IT FLOWS</p>
            <h2 id="pulse-process-title">
              From completed service to loyal advocate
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

      <section className="sales-crm-cta" aria-labelledby="pulse-cta-title">
        <div className="container">
          <h2 id="pulse-cta-title">
            Ready to turn every service into a growth engine?
          </h2>
          <p>
            Book a 30-minute demo. We'll show you how Dream Pulse fits into
            your current operation — whether you run Dream CRM, Dream ERP, or
            both.
          </p>
          <Link className="btn btn-primary btn-arrow" to="/contact">
            Book a Demo
          </Link>
        </div>
      </section>
    </div>
  );
}
