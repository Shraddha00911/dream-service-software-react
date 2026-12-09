import { Link } from "react-router-dom";
import ImageSlot from "../components/ImageSlot.jsx";
import PageMetadata from "../components/PageMetadata.jsx";

const pageTitle = "Property & Termite Graphing Tool for Pest Control | Dream";
const pageDescription =
  "Graph the property perimeter inside the opportunity, over Google Earth imagery. The termite graph attaches to the agreement automatically and comes back on the next visit.";

const faqs = [
  {
    question: "Where does the graph stay?",
    answer: "With the opportunity and account. It goes out on the agreement or proposal and stays stored for later review.",
  },
  {
    question: "Can we graph from the field?",
    answer: "Yes. The mobile application and the web portal both graph, and the mobile app includes Google Earth graphing.",
  },
  {
    question: "Does the agreement need a separate attachment?",
    answer: "No. The agreement and the graph leave together automatically.",
  },
  {
    question: "Does it work with termite inspections?",
    answer: "Yes. The WDO flow shows previously drawn graphs of the same property.",
  },
  {
    question: "How long does a drawing take?",
    answer: "Minutes, using the stamps and drawing tools.",
  },
];

const trustCompanies = [
  ["trusted-5", "Big Blue Bug"],
  ["trusted-1", "ABC Home & Commercial"],
  ["trusted-2", "Clark Pest Control"],
  ["trusted-3", "J.P. McCall"],
];

function ProcessSection({ id, eyebrow, title, children, variant = "soft", narrow = false }) {
  return (
    <section
      className={`graphing-section graphing-section--${variant}`}
      aria-labelledby={`${id}-title`}
    >
      <div className={`container graphing-layout${narrow ? " graphing-layout--narrow" : ""}`}>
        <div className="graphing-copy">
          <p className="graphing-eyebrow">{eyebrow}</p>
          <h2 id={`${id}-title`}>{title}</h2>
          {children}
        </div>
      </div>
    </section>
  );
}

export default function Graphing() {
  return (
    <div className="graphing-page">
      <PageMetadata
        title={pageTitle}
        description={pageDescription}
        canonical="https://dreamservicesoftware.com/graphing/"
        modifiedTime="2026-09-01T05:52:45+00:00"
        openGraphType="article"
        openGraphImage="https://dreamservicesoftware.com/wp-content/uploads/2026/06/ABC_logo-300x139.png"
        twitterReadingTime="6 minutes"
        siteVerification="Ta9fZeMt2vMblz0CtqZYRkUg8tNBKtmFi98vNNyN2f0"
      />

      <section className="graphing-hero">
        <div className="container">
          <p className="graphing-eyebrow">PROPERTY GRAPHING</p>
          <h1>Draw the termite graph at the property and send it with the agreement</h1>
          <p>
            Graph saves technician time in the field. Draw the perimeter inside an
            opportunity from the mobile app or web portal, then send the graph with
            the agreement without reattaching it.
          </p>
          <Link className="btn btn-primary btn-arrow" to="/contact">
            Show me how Dream helps my operation
          </Link>
        </div>
      </section>

      <ProcessSection
        id="graphing-quoting"
        eyebrow="WHO IS QUOTING THE JOB"
        title="Your rep is often pricing a property they have never seen"
      >
        <p>
          Most pest control work is sold in the field or over the phone. On a phone
          sale, the rep gives a price for a property they have not visited.
        </p>
        <p>
          The drawing has to be quick. If a technician goes back to a desk and scanner,
          the customer sees the graph days after the visit.
        </p>
      </ProcessSection>

      <ProcessSection
        id="graphing-dream"
        eyebrow="HOW DREAM HANDLES IT"
        title="The graph is drawn inside the opportunity and stays with the account"
        variant="white"
      >
        <p>
          Dream puts the drawing inside the opportunity. A technician graphs the
          property on the mobile app at the door. A rep works from the web portal.
        </p>
        <p>The graph saves directly to the account.</p>
      </ProcessSection>

      <ProcessSection
        id="graphing-draw"
        eyebrow="DRAW IT"
        title="A technician draws the whole property in minutes"
        narrow
      >
        <p>
          A technician outlines the property, marks evidence of pests, and places
          shapes and stamps where findings are visible. The result is a professional
          graph, drawn on site.
        </p>
        <p>
          The Field Tech Mobile App draws over Google Earth imagery. The outline
          follows the property's real footprint, and a rep at a desk can draw the
          same graph on the web portal.
        </p>
        <p className="graphing-callout">
          The technician can finish the drawing while the customer is still standing there.
        </p>
      </ProcessSection>

      <ProcessSection
        id="graphing-price"
        eyebrow="PRICE AGAINST IT"
        title="The address pulls property detail, and the graph measures the yard"
        variant="white"
      >
        <p>
          On a phone sale, the address pulls property detail. The graph measures the
          yard, giving the rep the property's real dimensions before quoting.
        </p>
        <p>
          Dream carries six pricing models: package, parameter by property size, unit
          by stations or cages, bundle, and custom.
        </p>
      </ProcessSection>

      <ProcessSection
        id="graphing-agreement"
        eyebrow="KEEP IT"
        title="Send the agreement with the graph attached, and keep both on the account"
        narrow
      >
        <p>
          Any graph created is associated directly with the agreement and account,
          so it goes out on the proposal and remains available for later review.
        </p>
        <p>
          Inside the <Link to="/termite-inspection-report-software">WDO flow</Link>,
          a technician can view previously drawn graphs of the property and the next
          inspector can see what the last one drew.
        </p>
      </ProcessSection>

      <section className="graphing-testimonial">
        <div className="container">
          <blockquote>
            <p>“It integrates our sales CRM and service software, streamlining transitions without needing different systems.”</p>
            <cite>Joe C., verified G2 review</cite>
          </blockquote>
          <p className="graphing-trust-label">TRUSTED BY LEADERS ACROSS THE INDUSTRY</p>
          <ul className="graphing-trust-logos">
            {trustCompanies.map(([name, label]) => (
              <li key={name}>
                <ImageSlot name={name} alt={label} label={label} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="graphing-faq" aria-labelledby="graphing-faq-title">
        <div className="container">
          <p className="graphing-eyebrow">PROPERTY GRAPHING</p>
          <h2 id="graphing-faq-title">Questions technicians and inspectors ask us</h2>
          <div className="graphing-faq-list">
            {faqs.map((faq, index) => (
              <details className="graphing-faq-item" key={faq.question} open={index === 0}>
                <summary>{faq.question}</summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="graphing-cta" aria-labelledby="graphing-cta-title">
        <div className="container">
          <p className="graphing-eyebrow">PROPERTY GRAPHING</p>
          <h2 id="graphing-cta-title">See a graph drawn at the property and sent with the agreement</h2>
          <p>
            See the graph drawn on site, attached automatically, and available on
            the account at the next inspection.
          </p>
          <Link className="btn btn-primary btn-arrow" to="/contact">
            Book a Demo
          </Link>
        </div>
      </section>
    </div>
  );
}
