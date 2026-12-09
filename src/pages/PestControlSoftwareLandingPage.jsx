import { useEffect } from "react";
import PageMetadata from "../components/PageMetadata.jsx";
import productMockup from "../assets/images/sales-CRM-Mockup.png";

const products = [
  {
    name: "Pest control CRM",
    description: "Quote, sign, and schedule a handraiser before they call the next operator.",
    product: "Sales CRM",
  },
  {
    name: "Scheduling and routing",
    description: "Tighter route density, more stops per tech.",
    product: "Dream ERP",
  },
  {
    name: "Billing",
    description: "Batch invoicing and quarterly service billed monthly.",
    product: "Dream ERP",
  },
  {
    name: "The whole platform",
    description: "Work orders, the field-tech app, and WDO compliance, all on one record.",
    product: "Dream ERP",
  },
];

const workflows = [
  {
    category: "Pest control CRM · Sales CRM",
    title: "Close handraisers on one call",
    description:
      "Customer management from the first call on: contact, quote, e-signature, and a scheduled job, all on one record. When a proposal stalls, the 7-to-15-touch post-proposal nurture keeps working the same leads you are already running. You recover deals you would have written off, and you do not buy a single extra lead to do it. Customers running the nurture report roughly a 10% lift in close rate, on the same leads. We will walk your own numbers on the call.",
  },
  {
    category: "Scheduling and routing · Dream ERP",
    title: "Routes your dispatcher signs off on",
    description:
      "The AI builds the day's scheduling and routing to tighten route density and lift stops per tech, then hands it to your dispatcher to sign off before the day goes live. The AI does the heavy math. Your dispatcher keeps the call.",
  },
  {
    category: "Billing · Dream ERP",
    title: "Billing that handles the pest control cadence",
    description:
      "Batch Management and Invoicing runs your billing in batches and handles quarterly service that bills monthly. Payment goes through Dream Pay, so a card you collect once does not get re-collected later.",
  },
  {
    category: "Service · Dream ERP",
    title: "Compliance off the office floor",
    description:
      "Work Order Management, the Field Tech Mobile App, and E-Logbook, with WDO and termite compliance built in. PestPac could not support California WDO and E-Logbook close-out, so Dream built those modules in-house. Clark Pest's California compliance team runs on them today.",
  },
];

const faqs = [
  {
    question: "What is Dream Service Software?",
    answer:
      "Dream Sales CRM, ERP, and Pulse solutions mean that work orders, scheduling and routing, billing, the field-tech app, WDO compliance: all work together, with operators relying on it daily.",
  },
  {
    question: "What if I already have a solution in place?",
    answer:
      "This is common and we're happy to help. Start with Sales CRM on its own, start with just the ERP, or run the Full Platform. Available separately or as a bundle, and you set the migration pace. JP McHale started with the CRM and switched with no operational downtime. We'll cover a customized migration plan together to meet your needs.",
  },
  {
    question: "What happens to my CSRs, dispatchers, and techs?",
    answer:
      "The AI works for the people running the operation. The CSR closes faster, the dispatcher builds tighter routes, the tech documents the job from the truck. Same crew, less manual work, more stops in the day.",
  },
  {
    question: "Will it fit an operation my size?",
    answer:
      "Dream runs operators from 20 techs up past 700. We will show it on your numbers in the demo, and we will tell you if it's not a fit.",
  },
];

const hubSpotScriptId = "hubspot-pest-control-landing-form";

export default function PestControlSoftwareLandingPage() {
  useEffect(() => {
    if (document.getElementById(hubSpotScriptId)) {
      return;
    }

    const script = document.createElement("script");
    script.id = hubSpotScriptId;
    script.src = "https://js-na2.hsforms.net/forms/embed/246029292.js";
    script.defer = true;
    document.body.appendChild(script);
  }, []);

  return (
    <div className="pest-lp">
      <PageMetadata
        title="Pest Control CRM and ERP Software | Book a 30-Minute Demo | Dream Service Software"
        description="Dream is the AI-based CRM and ERP for pest control operators. Run sales, scheduling, billing, and compliance on one system of record."
        canonical="https://dreamservicesoftware.com/lp/pest-control-software"
        robots="noindex, nofollow"
        openGraphType="website"
      />

      <section className="pest-lp__hero">
        <div className="pest-lp__container pest-lp__hero-grid">
          <div className="pest-lp__hero-copy">
            <h1>Pest control software that runs your whole operation.</h1>
            <p>
              Dream is the AI-based CRM and ERP for pest control operators: one platform from the
              first call to the renewal, where the record a rep creates is the record your
              dispatcher schedules off of.
            </p>
            <a className="pest-lp__button" href="#book">
              Book my 30-minute demo <span aria-hidden="true">›</span>
            </a>
            <small>Operator-built since 2012, still founder-owned.</small>
          </div>
          <img
            className="pest-lp__hero-image"
            src={productMockup}
            alt="Dream sales and scheduling dashboard"
          />
        </div>
      </section>

      <section className="pest-lp__section pest-lp__section--soft">
        <div className="pest-lp__container">
          <h2>Sales, scheduling, billing, and compliance on one record.</h2>
          <div className="pest-lp__product-grid">
            {products.map(({ name, description, product }) => (
              <article className="pest-lp__product-card" key={name}>
                <h3>{name}</h3>
                <p>{description}</p>
                <span>{product}</span>
              </article>
            ))}
          </div>
          <p className="pest-lp__section-note">Sales CRM and ERP. Run one, or run both.</p>
        </div>
      </section>

      <section className="pest-lp__section pest-lp__section--white">
        <div className="pest-lp__container pest-lp__narrow">
          <h2>A pest control deal leaks revenue at every handoff.</h2>
          <p>
            The handraiser calls. Your CSR toggles between the quote tool and the schedule, and by
            the time the price is ready the prospect has dialed the next operator. That is a lost
            deal before lunch.
          </p>
          <p>
            The day's schedule gets built by hand, then rebuilt the morning a tech calls out. Nobody
            is watching route density, so windshield time eats into stops per tech. Quarterly
            service that bills monthly gets fumbled across a stitched-together stack, and the WDO
            logbook still lives on paper on the office floor.
          </p>
          <p>
            Every one of those misses traces back to the same root: five point tools that do not
            talk to each other. Sales lives in one, dispatch in another, billing in a third, and
            the WDO logbook sits somewhere no computer can find it. Dream runs all of it as one CRM
            and ERP. The record a rep creates is the record your dispatcher schedules off of.
          </p>
        </div>
      </section>

      <section className="pest-lp__section pest-lp__section--soft">
        <div className="pest-lp__container">
          <h2>Run your whole pest control business on one system of record.</h2>
          <div className="pest-lp__workflow-grid">
            {workflows.map(({ category, title, description }) => (
              <article className="pest-lp__workflow-card" key={title}>
                <span>{category}</span>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
          <p className="pest-lp__workflow-note">
            Dream's AI sales agent is in production today: it takes a handraiser to a booked job on
            one call. The ERP underneath does the work; the AI rides on top and speeds up what your
            people do by hand.
          </p>
          <p className="pest-lp__journey">lead › quote › schedule › service › bill › renew</p>
        </div>
      </section>

      <section className="pest-lp__section pest-lp__section--white pest-lp__demo-callout">
        <div className="pest-lp__container">
          <h2>What the 30 minutes is</h2>
          <p>We pull up an operation your size and walk your actual workflow. Forget the canned tour.</p>
          <p>If we are not a fit, we will say so on the call.</p>
          <a className="pest-lp__button" href="#book">
            Book my 30-minute demo <span aria-hidden="true">›</span>
          </a>
        </div>
      </section>

      <section className="pest-lp__section pest-lp__section--soft">
        <div className="pest-lp__container pest-lp__narrow">
          <h2>Mid-market operators run Dream from the first call to the renewal.</h2>
          <p>
            Dream was built from 2012 in close collaboration with real pest control operations. ABC
            Home &amp; Commercial and Clark Pest Control helped shape it, and both run Dream now.
            Fourteen years, same founder, privately owned.
          </p>
          <ul className="pest-lp__customer-list" aria-label="Dream customers">
            <li>ABC Home &amp; Commercial</li>
            <li>Clark Pest Control</li>
            <li>JP McHale</li>
            <li>Big Blue Bug Solutions</li>
          </ul>
          <p>
            JP McHale moved off PestPac's Sales Center onto Dream Sales CRM with no downtime. You
            pick where to start: the Sales CRM, the ERP, or the Full Platform.
          </p>
          <blockquote className="pest-lp__testimonial">
            <p>
              If I have an emergency, system's down, I don't have to put a ticket in. I just call
              Nitesh. They'll drop everything and address the outage at the moment.
            </p>
            <cite>Clark Pest Control</cite>
          </blockquote>
        </div>
      </section>

      <section className="pest-lp__form-section" id="book">
        <div className="pest-lp__form-container">
          <h2>Book my 30-minute demo</h2>
          <p>See Dream run from the first call to the renewal on a setup like yours.</p>
          <div
            className="hs-form-frame"
            data-region="na2"
            data-form-id="e96de60a-429b-42f3-92eb-f3e43de82942"
            data-portal-id="246029292"
          />
          <noscript>Enable JavaScript to load the demo booking form.</noscript>
          <small>We treat it as a working session, so come with the question that has been bugging you.</small>
        </div>
      </section>

      <section className="pest-lp__section pest-lp__section--soft pest-lp__faq">
        <div className="pest-lp__container pest-lp__narrow">
          <h2>Questions operators ask before they book.</h2>
          <div className="pest-lp__faq-list">
            {faqs.map(({ question, answer }) => (
              <details key={question}>
                <summary>{question}</summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
