import PageMetadata from "../components/PageMetadata.jsx";
import pestworldBooth from "../assets/images/pestworld11.jpg";
import pestworldHeroBackground from "../assets/images/thankyoupageherobg.jpg";
import {
  pestWorldEventMetadata,
  pestWorldEventStructuredData,
} from "../data/pestWorldEventSchema.js";

const highlights = [
  {
    category: "Door-to-door sales",
    title: "Sign a customer at the door in 60 to 90 seconds",
    description:
      "Watch a rep go from knock to paid, signed customer on one phone, with the first service already booked.",
  },
  {
    category: "Sales CRM",
    title: "Quote, sign and schedule before the caller hangs up",
    description: "Every call, quote and booking stays on one customer record.",
  },
  {
    category: "Field service",
    title: "WDO reports signed and delivered in minutes",
    description:
      "Plus AI-driven scheduling and routing that lays out the day. Your dispatcher adjusts it and signs off before it goes out.",
  },
  {
    category: "LeadNOW",
    title: "Capture the leads your techs spot on the job",
    description:
      "From the driveway, a tech sends the address, the service and a photo or voice note. The lead goes to the rep for that zip code.",
  },
];

export default function PestWorldEvent() {
  return (
    <div className="pestworld-event">
      <PageMetadata
        title={pestWorldEventMetadata.title}
        description={pestWorldEventMetadata.description}
        canonical={pestWorldEventMetadata.canonical}
        robots={pestWorldEventMetadata.robots}
        openGraphType="website"
        structuredData={pestWorldEventStructuredData}
        structuredDataId="pestworld-event-jsonld"
      />

      <section
        className="pestworld-event__hero"
        style={{ "--pestworld-event-background": `url("${pestworldHeroBackground}")` }}
      >
        <div className="pestworld-event__container pestworld-event__hero-grid">
          <div className="pestworld-event__hero-copy">
            <span className="pestworld-event__brand" aria-label="PestWorld 2026">
              <span>PESTWORLD</span>
              <strong>2026</strong>
            </span>
            <p className="pestworld-event__eyebrow">
              Oct 20 to 23 · Gaylord Texan, Grapevine, TX
            </p>
            <h1>Thanks for visiting us at PestWorld 2026</h1>
            <p className="pestworld-event__intro">
              We had hundreds of conversations with operators on the show floor, over dinner and in
              the halls. We wrote up what they told us about leads from techs, sales and service in
              separate systems, and timing a software switch.
            </p>
            <a className="pestworld-event__button" href="/pestworld-2026-recap/">
              Read the PestWorld recap <span aria-hidden="true">›</span>
            </a>
          </div>

          <figure className="pestworld-event__photo-card">
            <img
              src={pestworldBooth}
              alt="Operators visiting the Dream Service Software booth at PestWorld 2026"
            />
            <figcaption>The Dream booth at the Gaylord Texan, Grapevine, TX.</figcaption>
          </figure>
        </div>
      </section>

      <section className="pestworld-event__showcase">
        <div className="pestworld-event__container">
          <h2>What we showed at PestWorld</h2>
          <p className="pestworld-event__showcase-intro">
            <strong>The AI-based CRM and ERP for pest control.</strong> Sales, scheduling, service
            and billing on one platform.
          </p>
          <p className="pestworld-event__showcase-note">
            Missed us, or want a longer look? We can walk you through any of it in a 30-minute demo.
          </p>
          <div className="pestworld-event__highlights">
            {highlights.map(({ category, title, description }) => (
              <article className="pestworld-event__card" key={category}>
                <p className="pestworld-event__card-category">{category}</p>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="pestworld-event__demo">
        <div className="pestworld-event__container">
          <h2>Talk to us about a demo</h2>
          <p>Tell us how your operation runs today and we will show you the same work in Dream.</p>
          <a className="pestworld-event__button" href="/contact/#contact-form">
            Book a 30-minute demo <span aria-hidden="true">›</span>
          </a>
        </div>
      </section>
    </div>
  );
}
