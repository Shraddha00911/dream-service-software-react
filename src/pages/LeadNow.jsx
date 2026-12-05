import { Link } from "react-router-dom";
import ImageSlot from "../components/ImageSlot.jsx";
import PageMetadata from "../components/PageMetadata.jsx";

const pageTitle = "LeadNow | Technician lead capture for pest control | Dream Service Software";
const pageDescription =
  "LeadNow lets pest control technicians send leads from the job with a photo or voice note. Your sales team works each lead, and techs see what happened to the ones they sent.";

const leadSteps = [
  {
    title: "Tech submits the lead",
    subtitle: "Spotted on the job",
    description:
      "From the driveway, the tech adds the address, the service, and a photo or a voice note. The app confirms it was sent.",
  },
  {
    title: "Sales team works it",
    subtitle: "No lead goes cold",
    description:
      "Zip Routing picks the rep for that zip and emails them. The rep marks First Attempt and Second Attempt on the lead.",
  },
  {
    title: "Updates reach the tech",
    subtitle: "Being informed builds trust",
    description:
      "Techs reopen the leads they sent in My LeadNow and see where each one stands.",
  },
  {
    title: "Contests drive more leads",
    subtitle: "Incentives keep techs sending leads",
    description:
      "The Technician Leaderboard ranks every tech by leads sent this month.",
  },
];

const leadFeatures = [
  {
    icon: "calculator",
    title: "Incentive Calculation",
  },
  {
    icon: "leaderboard",
    title: "Technician Leaderboard",
    description: "Monthly counts, tech by tech.",
  },
  {
    icon: "photo",
    title: "Photo & Voice Lead Capture",
    description: "Full-size photos and playable voice notes for the rep.",
  },
  {
    icon: "delivery",
    title: "Instant Lead Delivery",
    description: "Routed by zip code, with an email to the rep.",
  },
  {
    icon: "status",
    title: "Lead Status Tracking",
    description: "New, Open, Pending, Complete.",
  },
  {
    icon: "associated",
    title: "Associated Leads",
    description: "Two leads from one stop stay on one customer.",
  },
  {
    icon: "manual",
    title: "Manual Lead Entry",
    description: "For phone and walk-in leads.",
  },
  {
    icon: "report",
    title: "Branch & Technician Reporting",
    description: "Leads, closes and status changes by branch and by tech.",
  },
];

const reports = [
  {
    title: "Monthly Report",
    description: "New against completed, for the last 12 months.",
  },
  {
    title: "Technician performance",
    description: "Leads sent, tech by tech.",
  },
  {
    title: "Leads by Rep",
    description: "Who owns which leads.",
  },
  {
    title: "Status changes",
    description: "Every move from New to Complete, dated.",
  },
];

const existingLeadNowLinks = [
  {
    title: "Switch to the new app",
    description: "How to move your team over.",
    label: "How to switch",
    href: "https://dreamservicesoftware.com/leadnow/switch",
  },
  {
    title: "Help guide",
    description: "Dashboard, leads, branches, users and settings.",
    label: "Open the help guide",
    href: "https://dreamservicesoftware.com/leadnow/help",
  },
  {
    title: "Use cases",
    description: "Leads techs find on visits, and how the office handles them.",
    label: "See the use cases",
    href: "https://dreamservicesoftware.com/leadnow/use-cases/",
  },
];

const moreLeadNowLinks = [
  {
    title: "How LeadNow works",
    description: "The app, the office portal and reports.",
    href: "https://dreamservicesoftware.com/leadnow/learn-more",
  },
  {
    title: "Use cases",
    description: "How customers use it.",
    href: "https://dreamservicesoftware.com/leadnow/use-cases/",
  },
  {
    title: "Switch to the new app",
    description: "Moving your team over.",
    href: "https://dreamservicesoftware.com/leadnow/switch",
  },
  {
    title: "Help guide",
    description: "Every screen in the office portal.",
    href: "https://dreamservicesoftware.com/leadnow/help",
  },
];

const trustLogos = [
  ["leadnow-clark", "Clark Pest Control"],
  ["leadnow-viking", "Viking Pest Control"],
  ["leadnow-peachtree", "Peachtree Pest Control"],
  ["leadnow-big-blue-bug", "Big Blue Bug Solutions"],
  ["leadnow-turner", "Turner Pest Control"],
];

const leadNowIcons = {
  calculator: (
    <>
      <rect x="5" y="3.5" width="14" height="17" rx="2" />
      <path d="M8 7h8M8 11h2m4 0h2m-8 4h2m4 0h2" />
    </>
  ),
  leaderboard: (
    <>
      <path d="M4 20h16" />
      <path d="M6.5 16v-4m5 4V7m5 9v-7" />
      <path d="M5 8h3m2-4h3m2 3h3" />
    </>
  ),
  photo: (
    <>
      <rect x="3.5" y="6" width="17" height="13" rx="2" />
      <path d="m8 6 1.3-2h5.4L16 6" />
      <circle cx="12" cy="12.5" r="3" />
    </>
  ),
  delivery: <path d="m13 2-9 12h7l-1 8 10-13h-7z" />,
  status: (
    <>
      <path d="M9 6h11M9 12h11M9 18h11" />
      <path d="M4.5 6h.01M4.5 12h.01M4.5 18h.01" />
    </>
  ),
  associated: (
    <>
      <path d="M9.5 14.5 14.5 9.5" />
      <path d="M7.5 16.5h-1a4 4 0 0 1 0-8h4" />
      <path d="M16.5 7.5h1a4 4 0 0 1 0 8h-4" />
    </>
  ),
  manual: (
    <>
      <path d="m4 16.5-.8 4.3 4.3-.8L19 8.5 15.5 5z" />
      <path d="m13.5 7 3.5 3.5" />
    </>
  ),
  report: (
    <>
      <path d="M4 20V4m0 16h17" />
      <path d="m7 15 4-4 3 2 5-6" />
      <path d="M16 7h3v3" />
    </>
  ),
};

function LeadNowFeatureIcon({ name }) {
  return (
    <span className="leadnow-card__icon" aria-hidden="true">
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {leadNowIcons[name]}
      </svg>
    </span>
  );
}

function LeadNowCardGrid({ items, className = "" }) {
  return (
    <div className={className}>
      {items.map((item) => (
        <article className="leadnow-card" key={item.title}>
          {item.icon ? <LeadNowFeatureIcon name={item.icon} /> : null}
          <h3>{item.title}</h3>
          {item.description ? <p>{item.description}</p> : null}
        </article>
      ))}
    </div>
  );
}

export default function LeadNow() {
  return (
    <div className="leadnow-page">
      <PageMetadata
        title={pageTitle}
        description={pageDescription}
        canonical="https://dreamservicesoftware.com/leadnow/"
        modifiedTime="2026-08-20T05:55:45+00:00"
        openGraphDescription={pageDescription}
        openGraphType="website"
        openGraphImage="https://dreamservicesoftware.com/wp-content/uploads/2026/06/ABC_logo-300x139.png"
      />

      <section className="leadnow-hero">
        <div className="container">
          <p className="leadnow-eyebrow">LeadNow by Dream</p>
          <h1>Capture pre-qualified leads for less than $3 per lead</h1>
          <p className="leadnow-hero__intro">
            Capture every lead your technicians spot on the job before it leaves with the truck.
          </p>
          <div className="leadnow-hero__actions">
            <Link className="btn btn-primary btn-arrow" to="/contact">
              Schedule a demo
            </Link>
            <p>
              Already using LeadNow?{" "}
              <a href="https://dreamservicesoftware.com/leadnow/switch.html">
                Get the new app <span aria-hidden="true">→</span>
              </a>
            </p>
          </div>
        </div>
      </section>

      <section className="leadnow-how" aria-labelledby="leadnow-how-title">
        <div className="container">
          <div className="leadnow-section-heading">
            <h2 id="leadnow-how-title">How LeadNow works</h2>
          </div>
          <div className="leadnow-how__layout">
            <figure className="leadnow-cycle">
              <ImageSlot
                name="leadnow-cycle"
                alt="The LeadNow cycle: tech submits a lead, sales works it, updates reach the tech, and contests encourage more leads"
              />
            </figure>
            <ol className="leadnow-steps">
              {leadSteps.map((step, index) => (
                <li className="leadnow-step" key={step.title}>
                  <span className="leadnow-step__number">{index + 1}</span>
                  <div>
                    <h3>{step.title}</h3>
                    <p className="leadnow-step__subtitle">{step.subtitle}</p>
                    <p className="leadnow-step__description">{step.description}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="leadnow-trust" aria-label="Trusted by leaders in pest control">
        <div className="container">
          <p>Trusted by leaders in pest control</p>
          <ul>
            {trustLogos.map(([image, name]) => (
              <li key={image}>
                <ImageSlot name={image} alt={name} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="leadnow-features" aria-labelledby="leadnow-features-title">
        <div className="container">
          <div className="leadnow-section-heading">
            <h2 id="leadnow-features-title">What&apos;s in LeadNow</h2>
          </div>
          <LeadNowCardGrid items={leadFeatures} className="leadnow-card-grid leadnow-card-grid--features" />
        </div>
      </section>

      <section className="leadnow-reports" aria-labelledby="leadnow-reports-title">
        <div className="container">
          <div className="leadnow-section-heading leadnow-section-heading--center">
            <h2 id="leadnow-reports-title">See which branches and techs are sending leads</h2>
            <p>Click any number on the dashboard to open the leads behind it.</p>
          </div>
          <LeadNowCardGrid items={reports} className="leadnow-card-grid leadnow-card-grid--reports" />
        </div>
      </section>

      <section className="leadnow-existing" aria-labelledby="leadnow-existing-title">
        <div className="container">
          <div className="leadnow-existing__panel">
            <div className="leadnow-section-heading">
              <h2 id="leadnow-existing-title">Already using LeadNow?</h2>
              <p>
                There&apos;s a new portal and a new app, My LeadNow. Your login stays the same and
                there&apos;s nothing to migrate. Leads show in both portals.
              </p>
            </div>
            <div className="leadnow-link-grid">
              {existingLeadNowLinks.map((item) => (
                <a className="leadnow-link-card" href={item.href} key={item.title}>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                  <span>
                    {item.label} <span aria-hidden="true">→</span>
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="leadnow-more" aria-labelledby="leadnow-more-title">
        <div className="container">
          <div className="leadnow-section-heading">
            <h2 id="leadnow-more-title">More on LeadNow</h2>
          </div>
          <div className="leadnow-link-grid leadnow-link-grid--four">
            {moreLeadNowLinks.map((item) => (
              <a className="leadnow-link-card" href={item.href} key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="leadnow-cta" aria-labelledby="leadnow-cta-title">
        <div className="container">
          <h2 id="leadnow-cta-title">Get a LeadNow demo</h2>
          <p>We&apos;ll follow one lead from a tech&apos;s phone to a rep&apos;s inbox and back to the tech.</p>
          <Link className="btn btn-primary btn-arrow" to="/contact">
            Schedule a demo
          </Link>
        </div>
      </section>
    </div>
  );
}
