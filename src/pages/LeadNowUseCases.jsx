import { Link } from "react-router-dom";
import PageMetadata from "../components/PageMetadata.jsx";

const jobLeadExamples = [
  {
    title: "A neighbor asks for a quote",
    description:
      "While the tech treats next door, the neighbor comes over to ask about service. The tech logs the address and the question.",
  },
  {
    title: "A relative with the same problem",
    description:
      "The customer says their sister has ants too. The tech sends her address as a new lead.",
  },
  {
    title: "A second problem at the property",
    description:
      "The tech is there for general pest. There are mud tubes on the foundation. The photo goes with the lead, so the termite inspector knows what to look for.",
  },
];

const moreOnLeadNow = [
  {
    title: "LeadNow overview",
    description: "What it does.",
    href: "/leadnow/",
  },
  {
    title: "How LeadNow works",
    description: "The app, the office portal and reports.",
    href: "/leadnow-learn-more/",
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

const leadNowUseCasesStructuredData = {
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
          name: "Use cases",
          item: "https://dreamservicesoftware.com/leadnow/use-cases/",
        },
      ],
    },
  ],
};

export default function LeadNowUseCases() {
  return (
    <div className="leadnow-use-cases">
      <PageMetadata
        title="LeadNow use cases | Dream Service Software"
        description="How pest control companies use LeadNow: leads techs pick up on routine service calls, zip-routed follow-up by the office, and contests and incentives built on the lead counts."
        canonical="https://dreamservicesoftware.com/leadnow/use-cases/"
        robots="index, follow"
        openGraphType="website"
        structuredData={leadNowUseCasesStructuredData}
        structuredDataId="leadnow-use-cases-jsonld"
      />

      <section className="leadnow-use-cases__hero">
        <div className="leadnow-use-cases__container">
          <h1>LeadNow use cases</h1>
          <p>
            Techs send LeadNow leads from routine service calls, and office staff add the ones that
            come in by phone.
          </p>
        </div>
      </section>

      <section className="leadnow-use-cases__section leadnow-use-cases__section--muted">
        <div className="leadnow-use-cases__container">
          <h2>Leads technicians find on the job</h2>
          <p className="leadnow-use-cases__intro">
            The tech is already at the property. They send the lead from the driveway, before the
            next stop.
          </p>
          <div className="leadnow-use-cases__scenario-grid">
            {jobLeadExamples.map(({ title, description }) => (
              <article className="leadnow-use-cases__card" key={title}>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="leadnow-use-cases__section">
        <div className="leadnow-use-cases__container">
          <h2>Handing the lead to the office</h2>
          <p>
            The tech doesn&apos;t sell anything. The rep for that zip gets the lead by email, calls,
            and updates the lead&apos;s status. When the tech opens it later in My LeadNow, it shows
            whether the customer was reached, got a proposal or booked a service.
          </p>
        </div>
      </section>

      <section className="leadnow-use-cases__section leadnow-use-cases__section--muted">
        <div className="leadnow-use-cases__container">
          <h2>Running it across branches</h2>
          <p>
            Customers build their own incentives around each tech&apos;s monthly lead count. One
            operator pays techs for each lead that reaches a proposal and doubles it past a monthly
            count. The same operator runs branch-against-branch contests for three months, with an
            extra week after the end date to close out late leads.
          </p>
          <p>
            The leaderboard shows who&apos;s ahead this month.
          </p>
        </div>
      </section>

      <section className="leadnow-use-cases__section">
        <div className="leadnow-use-cases__container">
          <h2>Leads from other places</h2>
          <p>
            Phone calls, walk-ins and event leads go in by hand with + Submit Lead. They get the
            same New, Open, Pending and Complete statuses as tech leads.
          </p>
        </div>
      </section>

      <section className="leadnow-use-cases__more">
        <div className="leadnow-use-cases__container">
          <h2>More on LeadNow</h2>
          <div className="leadnow-use-cases__more-grid">
            {moreOnLeadNow.map(({ title, description, href }) => (
              <a className="leadnow-use-cases__card" href={href} key={title}>
                <h3>{title}</h3>
                <p>{description}</p>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="leadnow-use-cases__cta">
        <div className="leadnow-use-cases__container">
          <h2>Schedule a LeadNow demo</h2>
          <p>
            We&apos;ll send a lead from the app, then show it on the rep&apos;s list and on the
            Technician Leaderboard.
          </p>
          <Link to="/contact/">Schedule a demo <span aria-hidden="true">→</span></Link>
        </div>
      </section>
    </div>
  );
}
