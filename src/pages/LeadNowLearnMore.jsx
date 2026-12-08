import { Link } from "react-router-dom";
import PageMetadata from "../components/PageMetadata.jsx";

const appFeatures = [
  {
    title: "Photos and voice notes",
    description:
      "A picture of the problem or a note in the tech's own words, both on the lead when the rep opens it.",
  },
  {
    title: "Several leads at once",
    description:
      "Leads for the same customer sent together appear as Associated Leads on one profile.",
  },
  {
    title: "Lead status",
    description: "Techs reopen any lead they sent from the app.",
  },
  {
    title: "Leaderboard",
    description: "Every tech's lead count for the current month, ranked.",
  },
];

const officeFeatures = [
  {
    title: "The lead profile",
    description:
      "Contact details, address, the original request, service, photos and audio, office notes and any associated leads, on one screen.",
  },
  {
    title: "Filters",
    description:
      "Click a status or sub-status to see only those leads. Search by name, account number, service or zip, and set a date range.",
  },
  {
    title: "Manual entry",
    description:
      "Leads that come in by phone or at the front desk go in with + Submit Lead, in the same list.",
  },
  {
    title: "Export",
    description: "Export the whole list or only what you've filtered.",
  },
];

const reportFeatures = [
  {
    title: "Monthly Report",
    description: "New leads against completed ones, month by month for the last 12 months.",
  },
  {
    title: "Technician performance",
    description: "Leads submitted by each tech, for any date range.",
  },
  {
    title: "Leads by Rep",
    description: "How many leads each rep owns right now.",
  },
  {
    title: "Status changes",
    description: "The date each lead moved from New to Complete.",
  },
];

const moreOnLeadNow = [
  {
    title: "LeadNow overview",
    description: "What it does.",
    href: "/leadnow/",
  },
  {
    title: "Use cases",
    description: "How customers use it.",
    href: "/leadnow/use-cases/",
  },
  {
    title: "Switch to the new app",
    description: "Moving your team over.",
    href: "/leadnow/switch/",
  },
  {
    title: "Help guide",
    description: "Every screen in the office portal.",
    href: "/leadnow/help/",
  },
];

const leadNowLearnMoreStructuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      name: "Dream Service Software",
      url: "https://dreamservicesoftware.com",
      description: "Operator-built CRM and ERP for pest control. Privately owned, 14 years.",
      foundingDate: "2012",
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Dream Service Software",
          item: "https://dreamservicesoftware.com",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "LeadNow",
          item: "https://dreamservicesoftware.com/leadnow/",
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "How it works",
          item: "https://dreamservicesoftware.com/leadnow-learn-more/",
        },
      ],
    },
  ],
};

function FeatureGrid({ items }) {
  return (
    <div className="leadnow-learn-more__grid">
      {items.map(({ title, description }) => (
        <article className="leadnow-learn-more__card" key={title}>
          <h3>{title}</h3>
          <p>{description}</p>
        </article>
      ))}
    </div>
  );
}

export default function LeadNowLearnMore() {
  return (
    <div className="leadnow-learn-more">
      <PageMetadata
        title="How LeadNow works | Dream Service Software"
        description="How a LeadNow lead moves: sent from the property in My LeadNow, routed by zip code to a sales rep, worked in the portal, and visible to the tech who sent it."
        canonical="https://dreamservicesoftware.com/leadnow-learn-more/"
        robots="index, follow"
        openGraphType="website"
        structuredData={leadNowLearnMoreStructuredData}
        structuredDataId="leadnow-learn-more-jsonld"
      />

      <section className="leadnow-learn-more__hero">
        <div className="leadnow-learn-more__container">
          <h1>How LeadNow works</h1>
          <p>
            A tech sends a lead from the property in My LeadNow. Zip Routing gives it to the sales
            rep who covers that zip code and emails them. Nobody routes it by hand. Later the tech
            opens the same lead in My LeadNow and sees whether it was called or scheduled.
          </p>
        </div>
      </section>

      <section className="leadnow-learn-more__section leadnow-learn-more__section--muted">
        <div className="leadnow-learn-more__container">
          <h2>In the app</h2>
          <p className="leadnow-learn-more__intro">
            The tech enters the customer, the address and the service. They add a photo or a voice
            note in seconds. It&apos;s logged at the property, while the tech still remembers
            exactly what the customer asked for.
          </p>
          <FeatureGrid items={appFeatures} />
        </div>
      </section>

      <section className="leadnow-learn-more__section">
        <div className="leadnow-learn-more__container">
          <h2>In the office</h2>
          <p>
            Each lead arrives as New. Zip Routing has already assigned it, and the rep has a New
            Lead Assigned email waiting. From there it moves to Open, Pending or Complete.
          </p>
          <p className="leadnow-learn-more__office-statuses">
            Each status has sub-statuses: First Attempt, Second Attempt, Scheduled On FI, Invalid,
            Not Reached, Not Interested, Scheduled, Completed Proposed, Sold.
          </p>
          <FeatureGrid items={officeFeatures} />
        </div>
      </section>

      <section className="leadnow-learn-more__section leadnow-learn-more__section--muted">
        <div className="leadnow-learn-more__container">
          <h2>Reports</h2>
          <p className="leadnow-learn-more__intro">
            The dashboard opens on five tiles: Total, New, Open, Pending and Complete. Click one to
            see its leads.
          </p>
          <FeatureGrid items={reportFeatures} />
        </div>
      </section>

      <section className="leadnow-learn-more__section">
        <div className="leadnow-learn-more__container">
          <h2>Getting more technicians to submit</h2>
          <p>
            Techs asked for a way to check on leads they&apos;d sent, so My LeadNow shows each
            lead&apos;s status, photos and audio.
          </p>
        </div>
      </section>

      <section className="leadnow-learn-more__more">
        <div className="leadnow-learn-more__container">
          <h2>More on LeadNow</h2>
          <div className="leadnow-learn-more__more-grid">
            {moreOnLeadNow.map(({ title, description, href }) => (
              <a className="leadnow-learn-more__card" href={href} key={title}>
                <h3>{title}</h3>
                <p>{description}</p>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="leadnow-learn-more__cta">
        <div className="leadnow-learn-more__container">
          <h2>See Zip Routing on a test lead</h2>
          <p>We&apos;ll send a test lead through Zip Routing to a rep and back to the tech&apos;s app.</p>
          <Link to="/contact/">Schedule a demo <span aria-hidden="true">→</span></Link>
        </div>
      </section>
    </div>
  );
}
