import { Link } from "react-router-dom";
import PageMetadata from "../components/PageMetadata.jsx";

const unchangedItems = [
  {
    title: "Your login",
    description: "Same username and password as today.",
  },
  {
    title: "Your leads",
    description: "Every lead appears in both the old portal and the new one.",
  },
  {
    title: "Your timing",
    description: "The old portal stays available while you move people over.",
  },
];

const switchSteps = [
  {
    title: "Start with a small group",
    description: "Pick one or two office users and a few technicians who'll tell you if something's off.",
  },
  {
    title: "Office users open the new portal",
    description:
      "Contact us for your new portal address. Your current login works there, and the lead list is the same.",
  },
  {
    title: "Technicians download My LeadNow",
    description:
      "It's a separate app. The old one is called LeadNow and the new one is My LeadNow. Both are still in the app store, so check they get the right one.",
  },
];

const teamBenefits = [
  {
    title: "Technicians can open a lead they already sent",
    description:
      "Technicians can open a lead they sent and see its status, description, photos and voice note. The old app couldn't do this.",
  },
  {
    title: "A leaderboard",
    description: "Shows each technician's lead count for the month.",
  },
  {
    title: "Photos open properly",
    description: "Tap an image and it opens full size, in the app and in portal.",
  },
  {
    title: "Leads for the same property stay together",
    description:
      "When a technician submits more than one lead for a customer at the same time, they appear together as associated leads instead of separately.",
  },
  {
    title: "Reports on the office side",
    description:
      "Leads submitted by date, technician performance, lead counts, completed leads, and a status-change report showing when each lead moved stage.",
  },
  {
    title: "Statuses broken out",
    description: "The lead list shows the count for each sub-status inside a status.",
  },
];

const technicianSteps = [
  "Download My LeadNow. It's a different app from the LeadNow one you have now.",
  "Sending a lead works the way it does now.",
  "Your login is the same. Nothing to set up.",
  "You can now open a lead you already submitted and see what happened to it.",
  "There's a leaderboard showing who sent the most leads this month.",
];

const switchFaqs = [
  {
    question: "Do we have to migrate anything?",
    answer:
      "No. There's no data to move. Office users open the new portal, technicians download the new app, and they can start right away.",
  },
  {
    question: "Is the new version finished, or is this a trial?",
    answer: "It's in production, handling live leads today.",
  },
  {
    question: "Does it cost anything?",
    answer: "No. It's included in your current agreement.",
  },
  {
    question: "What happens to leads submitted from the old app?",
    answer:
      "They appear in the new portal like any other lead. Only their photos stay with the old portal.",
  },
  {
    question: "Can some of the team stay on the old version?",
    answer:
      "Yes. Both run at the same time and both show the same leads. We recommend starting that way.",
  },
  {
    question: "What if a technician downloads the wrong app?",
    answer:
      "The old app still works, so nothing breaks. Have them install My LeadNow when they notice.",
  },
  {
    question: "Who do we contact if something looks wrong?",
    beforeLink: "Use the ",
    linkText: "contact page",
    href: "https://dreamservicesoftware.com/contact/",
    afterLink: " and we'll get back to you.",
  },
];

const leadNowSwitchStructuredData = {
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
      "@type": "FAQPage",
      mainEntity: switchFaqs.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer ?? `${item.beforeLink}${item.linkText}${item.afterLink}`,
        },
      })),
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
          name: "Switching to the new LeadNow",
          item: "https://dreamservicesoftware.com/leadnow/switch/",
        },
      ],
    },
  ],
};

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
    title: "Use cases",
    description: "How customers use it.",
    href: "/leadnow/use-cases/",
  },
  {
    title: "Help guide",
    description: "Every screen in the office portal.",
    href: "/leadnow/help/",
  },
];

export default function LeadNowSwitch() {
  return (
    <div className="leadnow-switch">
      <PageMetadata
        title="Switching to the new LeadNow | Dream Service Software"
        description="What changes when your team moves to the new LeadNow portal and the My LeadNow app: same login, nothing to migrate, and what to know about photos."
        canonical="https://dreamservicesoftware.com/leadnow/switch/"
        robots="index, follow"
        openGraphType="website"
        structuredData={leadNowSwitchStructuredData}
        structuredDataId="leadnow-switch-jsonld"
      />

      <section className="leadnow-switch__hero">
        <div className="leadnow-switch__container">
          <h1>Switching to the new LeadNow</h1>
          <p>
            LeadNow has a new office portal and a new technician app, My LeadNow. Your login stays
            the same.
          </p>
        </div>
      </section>

      <section className="leadnow-switch__section">
        <div className="leadnow-switch__container">
          <h2>What doesn&apos;t change</h2>
          <div className="leadnow-switch__unchanged-grid">
            {unchangedItems.map(({ title, description }) => (
              <article className="leadnow-switch__card" key={title}>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="leadnow-switch__section leadnow-switch__section--muted">
        <div className="leadnow-switch__container">
          <h2>Photos during the switch</h2>
          <div className="leadnow-switch__notice">
            <strong>
              Leads show up in both portals, but photos stay in the portal of the app they were sent
              from.
            </strong>
            <p>
              A lead sent from the old app keeps its photos in the old portal. A lead sent from My
              LeadNow keeps them in the new portal. Status and notes show in both.
            </p>
            <p>
              While some of your team is on the old app and some on the new one, a missing photo
              means the lead came from the other app.
            </p>
          </div>
        </div>
      </section>

      <section className="leadnow-switch__section">
        <div className="leadnow-switch__container">
          <h2>How to make the switch</h2>
          <ol className="leadnow-switch__steps">
            {switchSteps.map(({ title, description }) => (
              <li key={title}>
                <span className="leadnow-switch__step-number" aria-hidden="true" />
                <div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="leadnow-switch__section leadnow-switch__section--muted">
        <div className="leadnow-switch__container">
          <h2>What your team gets</h2>
          <div className="leadnow-switch__benefits-grid">
            {teamBenefits.map(({ title, description }) => (
              <article className="leadnow-switch__card" key={title}>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="leadnow-switch__section">
        <div className="leadnow-switch__container">
          <h2>What to tell your technicians</h2>
          <p>Steps to take:</p>
          <ul className="leadnow-switch__checklist">
            {technicianSteps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="leadnow-switch__section leadnow-switch__section--muted">
        <div className="leadnow-switch__container">
          <h2>Questions we get</h2>
          <div className="leadnow-switch__faqs">
            {switchFaqs.map((item) => (
              <details className="leadnow-switch__faq" key={item.question}>
                <summary>{item.question}</summary>
                <p>
                  {item.answer ?? (
                    <>
                      {item.beforeLink}
                      <a href={item.href}>{item.linkText}</a>
                      {item.afterLink}
                    </>
                  )}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="leadnow-switch__more">
        <div className="leadnow-switch__container">
          <h2>More on LeadNow</h2>
          <div className="leadnow-switch__more-grid">
            {moreOnLeadNow.map(({ title, description, href }) => (
              <a className="leadnow-switch__card" href={href} key={title}>
                <h3>{title}</h3>
                <p>{description}</p>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="leadnow-switch__cta">
        <h2>Need help planning the switch?</h2>
        <p>We&apos;re here to help you make the most of LeadNow.</p>
        <Link to="/contact/">Get in touch</Link>
      </section>
    </div>
  );
}
