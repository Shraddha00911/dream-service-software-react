import { Link } from "react-router-dom";
import PageMetadata from "../components/PageMetadata.jsx";

const pageTitle = "Sales CRM - Pest Control CRM Software | Pest Management Software - Dream Service Software";
const pageOpenGraphDescription =
  "Product 01 Dream Sales CRM Handraiser to close. Run on top of whatever ERP you have today — PestPac, Evolve, Sage, NetSuite, or your own stack. Dream Sales CRM is the pest-native revenue engine that takes every lead from first touch to signed agreement without losing one in the cracks.  Request a Demo See… Continue reading Sales CRM";

const features = [
  {
    id: "crmfeature1",
    icon: "lead",
    title: "Lead Management",
    description:
      "Capture leads from every channel — web, phone, D2D, and referrals — into a single, prioritized pipeline. Automatic scoring surfaces the hottest opportunities so your reps work what matters.",
  },
  {
    id: "crmfeature3",
    icon: "flow",
    title: "Multi-Service Sales Flow",
    description:
      "Guide reps through a structured discovery process tuned for pest, termite, lawn, and specialty services. Cross-sell and upsell prompts built in — not bolted on.",
  },
  {
    id: "crmfeature2",
    icon: "pricing",
    title: "Pricing & Quotation",
    description:
      "Dynamic pricing engine pulls your service matrix and produces pest-native quotes in seconds. Custom treatment plans, bundled pricing, and multi-year contracts all supported.",
  },
  {
    id: "crmfeature4",
    icon: "location",
    title: "D2D Sales",
    description:
      "Field reps get territory maps, knock-tracking, and real-time lead creation on mobile. Daily performance summaries keep managers informed without micromanaging.",
  },
  {
    id: "crmfeature5",
    icon: "agreement",
    title: "Paperless Agreement & E-Sign",
    description:
      "From quote to signed contract in under two minutes. Agreements are stored, searchable, and auto-synced to your ERP — no scan, no fax, no lost paperwork.",
  },
  {
    id: "crmfeature6",
    icon: "marketing",
    title: "Marketing Automation",
    description:
      "Drip campaigns, SMS sequences, and reactivation workflows that run without manual intervention. Triggers built around pest season, renewal windows, and treatment cadence.",
  },
  {
    id: "crmfeature7",
    icon: "ai",
    title: "AI Single-Call Flow",
    description:
      "Dream Sales Agent handles inbound calls end-to-end — qualifies, quotes, books, and collects payment without a rep on the line. Your team closes the complex deals; AI handles the rest.",
  },
  {
    id: "crmfeature8",
    icon: "leads",
    title: "Technician Qualified Leads",
    description:
      "Field techs spot new opportunities every day — from a neighbor watching the route to a mention of bed bugs at the door. Dream captures leads from the mobile app and routes them into the CRM pipeline automatically.",
  },
];

const processSteps = [
  {
    number: "01",
    title: "Lead captured",
    description:
      "Web form, inbound call, D2D knock, or referral — every source funnels into one prioritized list.",
  },
  {
    number: "02",
    title: "Quoted instantly",
    description:
      "Reps or Dream AI builds a pest-native quote with your pricing matrix in under 60 seconds.",
  },
  {
    number: "03",
    title: "Agreement signed",
    description:
      "Paperless contract sent via SMS or email. Customer signs on their phone. You're done.",
  },
  {
    number: "04",
    title: "ERP synced",
    description:
      "New account, first work order, and payment info pushed to your ERP automatically.",
  },
];

const testimonials = [
  {
    quote:
      "Dream CRM has transformed our sales process. With automatic follow-ups, drip marketing, and easy-to-access KPIs, our closing rate has soared, and team management has become more efficient. The streamlined agreement-building tool allows our field sales team to bid jobs on the spot.",
    name: "Bo Jenkins",
    company: "ABC Home & Commercial Services",
  },
  {
    quote:
      "At Clark Pest Control, we needed a Sales CRM that could manage both residential and commercial sales across various channels: Phone, Field, Door-to-Door, and Web-Bot interactions. DREAM CRM exceeded our expectations, even creating a custom WDO solution and handling complex payroll calculations effortlessly.",
    name: "Nicole Keefe",
    company: "Clark Pest Control",
  },
];

const featureIcons = {
  lead: (
    <>
      <circle cx="9" cy="8" r="3" />
      <path d="M3.5 19v-1a5.5 5.5 0 0 1 11 0v1M16 5.5a3 3 0 0 1 0 5.8M18 14a4 4 0 0 1 2.5 3.7V19" />
    </>
  ),
  flow: (
    <>
      <path d="M4 17 9 12l3 3 7-8" />
      <path d="M14 7h5v5" />
    </>
  ),
  pricing: (
    <>
      <path d="M6 3.5h8l4 4V20H6z" />
      <path d="M14 3.5V8h4M9 12h6M9 16h6" />
    </>
  ),
  location: (
    <>
      <path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z" />
      <circle cx="12" cy="10" r="2.2" />
    </>
  ),
  agreement: (
    <>
      <path d="M6 3.5h8l4 4V20H6z" />
      <path d="M14 3.5V8h4M9 14l2 2 4-4" />
    </>
  ),
  marketing: (
    <>
      <rect x="3.5" y="5" width="17" height="14" rx="2" />
      <path d="m4.5 7 7.5 6 7.5-6" />
    </>
  ),
  ai: (
    <>
      <path d="m13 2.5-8 11h6l-1 8 9-12h-6z" />
    </>
  ),
  leads: (
    <>
      <path d="M4 20h16" />
      <path d="M7 16v-5M12 16V6M17 16v-8" />
    </>
  ),
};

function FeatureIcon({ name }) {
  return (
    <span className="sales-feature-icon" aria-hidden="true">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
        {featureIcons[name]}
      </svg>
    </span>
  );
}

export default function SalesCrm() {
  return (
    <div className="sales-crm-page">
      <PageMetadata
        title={pageTitle}
        openGraphDescription={pageOpenGraphDescription}
        canonical="https://dreamservicesoftware.com/sales-crm/"
        modifiedTime="2026-07-14T07:20:10+00:00"
        twitterReadingTime="3 minutes"
        siteVerification="Ta9fZeMt2vMblz0CtqZYRkUg8tNBKtmFi98vNNyN2f0"
      />
      <section className="sales-crm-hero">
        <div className="container">
          <div className="sales-crm-hero-content">
            <p className="sales-product-label">PRODUCT 01</p>
            <h1>Dream Sales CRM</h1>
            <p className="sales-crm-tagline">Handraiser to close.</p>
            <p className="sales-crm-description">
              Run on top of whatever ERP you have today — PestPac, Evolve, Sage, NetSuite, or your own stack. Dream Sales
              CRM is the pest-native revenue engine that takes every lead from first touch to signed agreement without
              losing one in the cracks.
            </p>
            <div className="sales-crm-actions">
              <Link className="btn btn-primary btn-arrow" to="/contact">Request a Demo</Link>
              <Link className="sales-erp-link" to="/erp">See Dream ERP instead <span aria-hidden="true">→</span></Link>
            </div>
          </div>
        </div>
      </section>

      <section className="sales-crm-features" aria-labelledby="sales-crm-features-title">
        <div className="container">
          <div className="sales-section-heading">
            <p className="sales-section-eyebrow">WHAT'S INSIDE</p>
            <h2 id="sales-crm-features-title">
              Every tool your sales org needs.
              <span>Nothing it doesn't.</span>
            </h2>
            <p className="sales-section-intro">
              Built specifically for pest control operators — not a generic CRM with a pest skin on top.
            </p>
          </div>

          <div className="sales-features-grid">
            {features.map((feature) => (
              <article className="sales-feature-card" id={feature.id} key={feature.title}>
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

      <section className="sales-process" aria-labelledby="sales-process-title">
        <div className="container">
          <div className="sales-section-heading sales-section-heading--center">
            <p className="sales-section-eyebrow">WHAT'S INSIDE</p>
            <h2 id="sales-process-title">From first contact to signed deal</h2>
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

      <section className="sales-testimonials" aria-label="Sales CRM customer testimonials">
        <div className="container sales-testimonials-grid">
          {testimonials.map((testimonial) => (
            <article className="sales-testimonial-card" key={testimonial.name}>
              <span className="sales-quote-mark" aria-hidden="true">“</span>
              <p>{testimonial.quote}</p>
              <div className="sales-testimonial-author">
                <h3>{testimonial.name}</h3>
                <span>{testimonial.company}</span>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="sales-crm-cta" aria-labelledby="sales-crm-cta-title">
        <div className="container">
          <h2 id="sales-crm-cta-title">Ready to see Dream Sales CRM in your operation?</h2>
          <p>
            Book a 30-minute demo with one of our pest control specialists. No pitch deck — just your data, your
            questions, and a live walkthrough.
          </p>
          <Link className="btn btn-primary btn-arrow" to="/contact">Request a Demo</Link>
        </div>
      </section>
    </div>
  );
}
