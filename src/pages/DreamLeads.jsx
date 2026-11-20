import { Link } from "react-router-dom";
import PageMetadata from "../components/PageMetadata.jsx";

const pageTitle = "Lead Management Software | Dream Leads";
const pageDescription =
  "Our pest control CRM software narrows down millions of leads so pest control technicians can swiftly pave their way to view the customers’ information they need.";

const leadFeatures = [
  {
    icon: "filter",
    title: "Find the leads that matter",
    description:
      "Use filters to narrow a large lead list to the customers and opportunities your team needs to work next. Spend less time searching and more time following up.",
  },
  {
    icon: "columns",
    title: "A lead list built around your workflow",
    description:
      "Use a detailed, configurable column layout to bring the most useful lead information and actions into view for each team member.",
  },
  {
    icon: "status",
    title: "Clear next steps for every lead",
    description:
      "Mark leads for follow-up, void them, or mark them dead with straightforward actions that help keep your pipeline current.",
  },
  {
    icon: "progress",
    title: "Move opportunities forward in one click",
    description:
      "When a lead is ready for the next stage, process it directly from the lead list instead of repeating manual steps.",
  },
];

const leadStages = [
  {
    number: "01",
    title: "Filter the list",
    description:
      "Narrow your lead list to the records and customer details you need.",
  },
  {
    number: "02",
    title: "Review the opportunity",
    description:
      "Use your chosen columns to quickly understand the lead and its history.",
  },
  {
    number: "03",
    title: "Choose the next action",
    description:
      "Set the lead for follow-up, void it, or mark it dead with a clear status.",
  },
  {
    number: "04",
    title: "Process the lead",
    description:
      "Move a qualified opportunity to the next step with a single action.",
  },
];

const relatedFeatures = [
  {
    title: "Lead management",
    description:
      "Organize leads from web, phone, door-to-door, and referrals in one prioritized pipeline.",
    to: "/software-features#salesfeature1",
  },
  {
    title: "Pricing and quotation",
    description:
      "Build pest-native estimates with property details and a dynamic pricing engine.",
    to: "/sales-crm#crmfeature2",
  },
  {
    title: "Marketing automation",
    description:
      "Keep lead follow-up moving with campaigns tied to the stage of each opportunity.",
    to: "/sales-crm#crmfeature6",
  },
];

const leadIcons = {
  filter: (
    <>
      <path d="M4 5h16l-6.5 7.5v5L10.5 20v-7.5z" />
      <path d="M8 8h8" />
    </>
  ),
  columns: (
    <>
      <rect x="3.5" y="4" width="17" height="16" rx="2" />
      <path d="M9 4v16M15 4v16M3.5 9h17M3.5 14h17" />
    </>
  ),
  status: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="m8 12 2.5 2.5L16 9" />
    </>
  ),
  progress: (
    <>
      <path d="M4 12h15M13 6l6 6-6 6" />
      <path d="M4 6v12" />
    </>
  ),
};

function LeadIcon({ name }) {
  return (
    <span className="dream-leads-icon" aria-hidden="true">
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {leadIcons[name]}
      </svg>
    </span>
  );
}

function LeadPipelinePreview() {
  return (
    <div className="lead-preview" aria-label="Illustrative Dream Leads workspace">
      <div className="lead-preview-top">
        <div>
          <span className="lead-preview-eyebrow">DREAM SALES CRM</span>
          <h2>Lead pipeline</h2>
        </div>
        <span className="lead-preview-count">24 active</span>
      </div>
      <div className="lead-preview-toolbar">
        <span className="lead-search">
          <span aria-hidden="true">⌕</span>
          Search leads
        </span>
        <span className="lead-filter-button">
          <span aria-hidden="true">☷</span>
          Filters
        </span>
      </div>
      <div className="lead-preview-table">
        <div className="lead-preview-row lead-preview-row--heading">
          <span>LEAD</span>
          <span>SOURCE</span>
          <span>STATUS</span>
        </div>
        <div className="lead-preview-row">
          <span>
            <strong>Sample residential lead</strong>
            <small>General pest service</small>
          </span>
          <span>Website</span>
          <span className="lead-status lead-status--new">New</span>
        </div>
        <div className="lead-preview-row">
          <span>
            <strong>Sample service request</strong>
            <small>Termite inspection</small>
          </span>
          <span>Referral</span>
          <span className="lead-status lead-status--follow-up">Follow-up</span>
        </div>
        <div className="lead-preview-row">
          <span>
            <strong>Sample commercial lead</strong>
            <small>Commercial service</small>
          </span>
          <span>Field</span>
          <span className="lead-status lead-status--new">New</span>
        </div>
      </div>
      <div className="lead-preview-footer">
        <span>Showing filtered leads</span>
        <span className="lead-preview-pages">1&nbsp;&nbsp; 2&nbsp;&nbsp; 3&nbsp;&nbsp; →</span>
      </div>
    </div>
  );
}

export default function DreamLeads() {
  return (
    <div className="dream-leads-page">
      <PageMetadata
        title={pageTitle}
        description={pageDescription}
        canonical="https://dreamservicesoftware.com/dream-leads/"
        modifiedTime="2026-07-31T06:22:19+00:00"
        openGraphImage="https://dreamservicesoftware.com/wp-content/uploads/2024/10/14.png"
        twitterReadingTime="3 minutes"
        siteVerification="Ta9fZeMt2vMblz0CtqZYRkUg8tNBKtmFi98vNNyN2f0"
      />

      <section className="dream-leads-hero">
        <div className="container dream-leads-hero-layout">
          <div className="dream-leads-hero-copy">
            <p className="dream-leads-eyebrow">DREAM SALES CRM · LEAD MANAGEMENT</p>
            <h1>Prevent your sales team from wasting time on unqualified leads.</h1>
            <p>
              Dream Leads helps pest control teams filter, qualify, and work
              opportunities from a clear, actionable lead list.
            </p>
            <Link className="btn btn-primary btn-arrow" to="/contact">
              Get a Free Demo
            </Link>
          </div>
          <LeadPipelinePreview />
        </div>
      </section>

      <section className="dream-leads-intro">
        <div className="container">
          <p className="dream-leads-eyebrow">A BETTER WAY TO WORK YOUR PIPELINE</p>
          <h2>Find the right information. Focus on the next step.</h2>
          <p>
            When your system holds a lot of leads, finding the right customer
            information matters. Dream Leads gives pest control teams useful
            filters, a detailed column layout, and clear actions to qualify,
            analyze, and nurture opportunities toward conversion.
          </p>
        </div>
      </section>

      <section className="dream-leads-features" aria-labelledby="dream-leads-features-title">
        <div className="container">
          <div className="dream-leads-section-heading">
            <p className="dream-leads-eyebrow">BUILT FOR LEAD WORK</p>
            <h2 id="dream-leads-features-title">
              Less searching.
              <span>More meaningful follow-up.</span>
            </h2>
          </div>
          <div className="dream-leads-feature-grid">
            {leadFeatures.map((feature) => (
              <article className="dream-leads-feature-card" key={feature.title}>
                <LeadIcon name={feature.icon} />
                <div>
                  <h3>{feature.title}</h3>
                  <p>{feature.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="dream-leads-flow" aria-labelledby="dream-leads-flow-title">
        <div className="container">
          <div className="dream-leads-section-heading dream-leads-section-heading--center">
            <p className="dream-leads-eyebrow">FROM LEAD TO NEXT STEP</p>
            <h2 id="dream-leads-flow-title">A clear path through your lead list</h2>
          </div>
          <div className="dream-leads-flow-grid">
            {leadStages.map((stage) => (
              <article className="dream-leads-flow-step" key={stage.number}>
                <span>{stage.number}</span>
                <h3>{stage.title}</h3>
                <p>{stage.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="dream-leads-related" aria-labelledby="dream-leads-related-title">
        <div className="container">
          <div className="dream-leads-section-heading">
            <p className="dream-leads-eyebrow">CONNECTED SALES TOOLS</p>
            <h2 id="dream-leads-related-title">Keep the momentum going</h2>
          </div>
          <div className="dream-leads-related-grid">
            {relatedFeatures.map((feature) => (
              <article className="dream-leads-related-card" key={feature.title}>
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

      <section className="dream-leads-cta" aria-labelledby="dream-leads-cta-title">
        <div className="container">
          <p className="dream-leads-eyebrow">SEE DREAM LEADS IN YOUR WORKFLOW</p>
          <h2 id="dream-leads-cta-title">Turn more of the right leads into customers.</h2>
          <p>
            See how Dream Sales CRM helps your team organize leads, follow up
            with purpose, and move qualified opportunities forward.
          </p>
          <Link className="btn btn-primary btn-arrow" to="/contact">
            Get a Free Demo
          </Link>
        </div>
      </section>
    </div>
  );
}
