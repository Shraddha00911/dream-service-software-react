import { useEffect } from "react";
import { testimonials, trusted } from "../data/siteData.js";
import ImageSlot from "../components/ImageSlot.jsx";
import PageMetadata from "../components/PageMetadata.jsx";

const demoHighlights = [
  "Bring your hardest questions about routing, compliance, AI, or migrating from your current stack.",
  "Built for pest control operators running 10 to 1,000 technicians.",
  "If we’re not a fit, we’ll tell you on the call.",
];

const expectations = [
  {
    title: "Your Operation",
    description: "Route count, tech count, what stack you’re on today, what’s not working. We listen before we show anything.",
  },
  {
    title: "Dream running Pest Control",
    description: "A walkthrough of the customer arc from handraiser to advocacy. We’ll show you what’s possible.",
  },
  {
    title: "Honest Fit",
    description: "Is Dream a fit for you? What might migration would look like? If we’re not a fit, we’ll say so.",
  },
];

const faqs = [
  {
    question: "We’re on PestPac / Evolve right now. Does that matter?",
    answer: "That’s most of who we talk to. Dream’s Sales CRM rides on top of PestPac, Evolve, Sage, or NetSuite if you want to migrate the CRM first and leave the ERP where it is. Dream ERP is available if you want to consolidate. We’ll walk through the path that fits your situation on the call.",
  },
  {
    question: "We don’t have a budget approved yet. Should we still book?",
    answer: "Yes. Booking now means you’ll have the information you need when the budget conversation comes up, and we’ll answer all your questions.",
  },
];

const HUBSPOT_SCRIPT_ID = "hubspot-demo-form-embed";

export default function Contact() {
  useEffect(() => {
    if (document.getElementById(HUBSPOT_SCRIPT_ID)) {
      return;
    }

    const script = document.createElement("script");
    script.id = HUBSPOT_SCRIPT_ID;
    script.src = "https://js-na2.hsforms.net/forms/embed/246029292.js";
    script.defer = true;
    document.body.appendChild(script);
  }, []);

  const testimonial = testimonials[0];

  return (
    <div className="contact-page">
      <PageMetadata
        title="Book a 30-Minute Dream Demo | Dream Service Software"
        description="Looking for the best CRM software to manage your pest control business? Contact us at +1 210-695-0795 to get a demo."
        canonical="https://dreamservicesoftware.com/contact/"
        modifiedTime="2026-11-17T05:32:11+00:00"
        openGraphDescription="Looking for the best CRM software to manage your pest control business? Contact us at +1 210-695-0795 to get a demo."
        openGraphImage="https://dreamservicesoftware.com/wp-content/uploads/elementor/thumbs/logo2-ro1apvk7tmfiphs2vor26riasu2u0oc21k83iz5o98.png"
        twitterReadingTime="4 minutes"
        siteVerification="Ta9fZeMt2vMblz0CtqZYRkUg8tNBKtmFi98vNNyN2f0"
      />

      <section className="contact-hero">
        <div className="container contact-hero__grid">
          <div className="contact-hero__copy">
            <span className="eyebrow">Let’s talk</span>
            <h1>Book your 30-minute Dream demo.</h1>
            <p>
              See how Dream’s AI-based CRM and ERP can run your pest control operation:
              sales, scheduling, service, billing all on one platform.
            </p>
            <ul className="contact-highlights">
              {demoHighlights.map((highlight) => (
                <li key={highlight}>{highlight}</li>
              ))}
            </ul>
          </div>

          <div className="contact-form-card" id="contact-form">
            <h2>Tell us about your operation</h2>
            <div
              className="hs-form-frame"
              data-region="na2"
              data-form-id="e96de60a-429b-42f3-92eb-f3e43de82942"
              data-portal-id="246029292"
            />
            <noscript>Enable JavaScript to load the demo booking form.</noscript>
          </div>
        </div>
      </section>

      <section className="contact-trust" aria-label="Trusted by pest control operators">
        <div className="container">
          <p className="eyebrow">Trusted by pest control operators</p>
          <ul className="contact-trust__logos">
            {trusted.filter(([name]) => name !== "trusted-3").map(([name, label]) => (
              <li key={name}>
                <ImageSlot name={name} label={label} alt={label} />
                <span>{label}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section contact-expect">
        <div className="container">
          <span className="eyebrow">Your demo, your operation</span>
          <h2 className="h2">What to Expect</h2>
          <div className="contact-expect__grid">
            {expectations.map(({ title, description }) => (
              <article className="card contact-expect__card" key={title}>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>

          <blockquote className="contact-testimonial">
            <span className="contact-testimonial__quote" aria-hidden="true">“</span>
            <p>
              Dream has been a game-changer for our business, providing an all-in-one CRM that seamlessly integrates
              with our service, routing, and accounting needs—something few competitors can offer.
            </p>
            <strong>{testimonial.name}</strong>
            <span>{testimonial.company} · running Dream since 2012</span>
          </blockquote>
        </div>
      </section>

      <section className="section contact-faq">
        <div className="container">
          <span className="eyebrow">A few common questions</span>
          <h2 className="h2">Before you book</h2>
          <div className="contact-faq__list">
            {faqs.map(({ question, answer }) => (
              <details key={question}>
                <summary>{question}</summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
          <a className="btn btn-primary btn-arrow contact-faq__cta" href="#contact-form">
            Book my 30-minute demo
          </a>
        </div>
      </section>

      <section className="contact-details">
        <div className="container contact-details__grid">
          <div className="contact-details__emails">
            <div>
              <h2>Looking for support?</h2>
              <p>
                Existing customers email <a href="mailto:team@dreamservicesoftware.com">team@dreamservicesoftware.com</a>
                {" "}— reply within four business hours, Monday–Friday, 9–5 Central.
              </p>
            </div>
            <div>
              <h2>Partnerships:</h2>
              <a href="mailto:partnerships@dreamservicesoftware.com">partnerships@dreamservicesoftware.com</a>
            </div>
            <div>
              <h2>Press:</h2>
              <a href="mailto:press@dreamservicesoftware.com">press@dreamservicesoftware.com</a>
            </div>
          </div>
          <address className="contact-details__office">
            <h2>Office:</h2>
            Dream Service Software<br />
            11802 Warfield St. #200,<br />
            San Antonio, TX 78216 · Quacito LLC ·<br />
            <a href="tel:2106950795">+1 210-695-0795</a>
          </address>
        </div>
      </section>
    </div>
  );
}
