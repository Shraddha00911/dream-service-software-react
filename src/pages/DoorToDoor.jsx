import { Link } from "react-router-dom";
import ImageSlot from "../components/ImageSlot.jsx";
import PageMetadata from "../components/PageMetadata.jsx";

const pageTitle = "Door-to-Door Sales Software for Pest Control | Dream Service Software";
const pageDescription =
  "Door-to-door sales software built for pest control reps. Hand out territory on a map, close at the door in under two minutes, and land the sale in the office as a real customer.";

const faqs = [
  {
    question: "Can a rep sell with no signal?",
    answer:
      "Yes. A rep can start a new customer from the Deals page while offline. The app queues the sale and synchronizes it when connectivity returns, and shows anything still waiting to go.",
  },
  {
    question: "How long does a signup take?",
    answer:
      "The four-step flow is built to close in sixty to ninety seconds: customer details, the service, payment, and a signature.",
  },
  {
    question: "Can reps discount to close a door?",
    answer:
      "Only inside what you configure. The service step enforces your minimum pricing and your authorized discount rules, so what a rep can concede at the door is set before they knock.",
  },
  {
    question: "Does card data sit on the rep's phone?",
    answer:
      "No. Payment runs through an embedded, compliant payment flow. Raw card and bank details are never stored in the door-to-door database.",
  },
  {
    question: "How do we stop reps knocking our existing customers?",
    answer:
      "The map distinguishes current customers, previous customers and canceled customers, and areas can be marked no-knock, so a rep sees it before they reach the door.",
  },
  {
    question: "Does it work for a builder list rather than open territory?",
    answer:
      "Yes. A lead-driven territory imports the list and reps work only those addresses, which is how operators handle builder and partner accounts.",
  },
];

const trustCompanies = [
  ["trusted-3", "J.P. McCall"],
  ["trusted-5", "Big Blue Bug"],
  ["trusted-1", "ABC Home & Commercial"],
  ["trusted-4", "Clark Pest Control"],
];

function ProductSection({
  id,
  eyebrow,
  title,
  children,
  image,
  imageAlt,
  imageCaption,
  variant = "soft",
  reverse = false,
}) {
  return (
    <section
      className={`door-section door-section--${variant}`}
      aria-labelledby={`${id}-title`}
    >
      <div
        className={`container door-section__grid${image ? "" : " door-section__grid--text-only"}${reverse ? " door-section__grid--reverse" : ""}`}
      >
        <div className="door-section__copy">
          <p className="door-eyebrow">{eyebrow}</p>
          <h2 id={`${id}-title`}>{title}</h2>
          {children}
        </div>
        {image && (
          <figure className="door-section__media">
            <ImageSlot name={image} alt={imageAlt} />
            {imageCaption && <figcaption>{imageCaption}</figcaption>}
          </figure>
        )}
      </div>
    </section>
  );
}

export default function DoorToDoor() {
  return (
    <div className="door-to-door-page">
      <PageMetadata
        title={pageTitle}
        description={pageDescription}
        canonical="https://dreamservicesoftware.com/door-to-door/"
        modifiedTime="2026-09-02T06:55:19+00:00"
        openGraphImage="https://dreamservicesoftware.com/wp-content/uploads/2026/08/Group-444.png"
        twitterReadingTime="8 minutes"
        siteVerification="Ta9fZeMt2vMblz0CtqZYRkUg8tNBKtmFi98vNNyN2f0"
      />

      <section className="door-hero">
        <div className="container">
          <p className="door-eyebrow">DOOR TO DOOR</p>
          <h1>Door-to-door sales software a new rep can use on day one</h1>
          <p>
            Built for pest control operators running knocking teams, year round or for a season. Hand out territory on
            a map, take payment and a signature at the door, and let the sale land in the office as a real customer.
          </p>
          <Link className="btn btn-primary btn-arrow" to="/contact">
            Show me how Dream helps my operation
          </Link>
        </div>
      </section>

      <section className="door-dashboard">
        <div className="container">
          <figure>
            <ImageSlot
              name="door-to-door-dashboard"
              alt="Dream mobile app showing a rep's tasks, new leads, and sales stats"
            />
            <figcaption>
              What a rep sees between houses: today's tasks, new leads, and where their numbers stand.
            </figcaption>
          </figure>
        </div>
      </section>

      <ProductSection
        id="door-knocking-season"
        eyebrow="THE KNOCKING SEASON"
        title="Your reps turn over, and most of them have never sold pest control"
      >
        <p>
          Some teams knock all year. Some staff up for a season and bring reps on in groups. Either way the people at
          the door are new, they are working one-handed on a phone in the heat, and every extra tap is a door that
          does not get knocked.
        </p>
        <p>
          So the tooling stays thin. A paper map cut up between reps, a group chat for who covered what, a signed
          sheet driven back to the office. Then someone loses a full workday typing those sales in, calling customers
          back for a card number, and working out which streets actually got worked.
        </p>
      </ProductSection>

      <ProductSection
        id="door-in-dream"
        eyebrow="DOOR TO DOOR, INSIDE DREAM"
        title="One app for the door, wired to the system that runs the service"
        variant="white"
      >
        <p>
          Dream's door-to-door (D2D) app opens on four tabs: Deals, Map, Schedule and Stats. A manager cuts territory
          on the map and hands it out. A rep knocks it, sells at the door, takes payment and a signature, and books
          the first service against real technician capacity. The office gets a customer record.
        </p>
      </ProductSection>

      <ProductSection
        id="door-plan-price"
        eyebrow="PLAN AND PRICE"
        title="Hand out streets and know who worked them"
        image="door-to-door-territory"
        imageAlt="Map showing assigned door-to-door territory and customer locations"
        imageCaption="Territory assignments and customer locations are visible on the map."
      >
        <p>
          Managers draw areas on the map, name them, and assign them to a company, a branch, a marketing company, a
          team or a single rep. Areas can be blocked, or marked for a re-knock later in the season. Assigned areas
          outline blue, unassigned outline red. A rep can pull some of the customer's information before they knock
          on the door.
        </p>
        <p>
          Pins carry the status the rep found: prospect, not home, callback, not interested, no-knock, current
          customer, previous customer, canceled customer. Notes and a dated callback attach to the pin, and every
          assignment change is timestamped and attributable. Nothing rests on memory.
        </p>
        <p className="door-section__callout">
          Your reps touch more homes in a day, and you can see who worked which streets, on which day.
        </p>
      </ProductSection>

      <ProductSection
        id="door-close"
        eyebrow="THE CLOSE"
        title="Sell, take payment and get a signature at the door"
        image="door-to-door-closing"
        imageAlt="Dream field app displaying pest control sales information"
        imageCaption="A rep can complete the sale and schedule work from the field."
        variant="white"
        reverse
      >
        <p>Four steps, built to close in sixty to ninety seconds:</p>
        <ol className="door-close-steps">
          <li>Customer details and a verified service address, capturing only the data your business needs</li>
          <li>The service: type, frequency, start date, quote and recurring price, with your minimum pricing and authorized discounts enforced</li>
          <li>Payment, card on file or authorized ACH, through an embedded compliant flow</li>
          <li>The right agreement, signed on the phone</li>
        </ol>
        <p className="door-section__callout">
          The deal is closed, paid and scheduled before the rep reaches the next house.
        </p>
      </ProductSection>

      <ProductSection
        id="door-back-office"
        eyebrow="BACK OFFICE"
        title="A signed door becomes a customer, a service and a work order"
        image="door-to-door-back-office"
        imageAlt="Dream scheduling and work order interface with technician routes"
      >
        <p>
          The submitted sale creates the lead, the customer account, the service location, the sold subscription, the
          agreement and the sale attribution, then the first service and the recurring work order behind it. Payment
          moves as a secure provider token. Agreements go out to the customer from the same flow, and an appointment
          transfers between reps without a phone call.
        </p>
        <p>
          Deals carry their status the whole way: Pending, Serviced or Active, Completed, Canceled. Filter by date,
          status, rep, branch or marketing company.
        </p>
        <p className="door-section__callout">
          Nobody loses a full workday re-keying the weekend, and the field revenue shows up in the book instead of on
          a signed sheet in somebody's truck.
        </p>
      </ProductSection>

      <section className="door-testimonial">
        <div className="container">
          <blockquote>
            <p>
              “We needed a Sales CRM that could manage both residential and commercial sales across various channels,
              Phone, Field, Door-to-Door, and Web-Bot interactions.”
            </p>
            <cite>Nicole Keefe, Clark Pest Control</cite>
          </blockquote>
          <p className="door-trust-label">TRUSTED BY LEADERS ACROSS THE INDUSTRY</p>
          <ul className="door-trust-logos">
            {trustCompanies.map(([name, label]) => (
              <li key={name}>
                <ImageSlot name={name} alt={label} label={label} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="door-faq" aria-labelledby="door-faq-title">
        <div className="container">
          <p className="door-eyebrow">DOOR TO DOOR</p>
          <h2 id="door-faq-title">Questions reps and managers ask us</h2>
          <div className="door-faq-list">
            {faqs.map((faq, index) => (
              <details className="door-faq-item" key={faq.question} open={index === 0}>
                <summary>{faq.question}</summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="door-cta" aria-labelledby="door-cta-title">
        <div className="container">
          <p className="door-eyebrow">DOOR TO DOOR</p>
          <h2 id="door-cta-title">See what a knocking team looks like when the office stops re-keying</h2>
          <p>
            Territory handed out on a map, the sale closed and paid at the door, and the customer arriving in the
            office as a real account.
          </p>
          <Link className="btn btn-primary btn-arrow" to="/contact">
            Book a Demo
          </Link>
        </div>
      </section>
    </div>
  );
}
