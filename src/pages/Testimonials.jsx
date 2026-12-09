import { Link } from "react-router-dom";
import ImageSlot from "../components/ImageSlot.jsx";
import PageMetadata from "../components/PageMetadata.jsx";

const customerLogos = [
  { image: "trusted-4", label: "Clark Pest Control" },
  { image: "trusted-3", label: "J.P. McHale" },
  { image: "leadnow-big-blue-bug", label: "Big Blue Bug Solutions" },
  { image: "trusted-1", label: "ABC Home & Commercial Services" },
];

const testimonials = [
  {
    quote:
      "Dream has been a game-changer for our business, providing an all-in-one CRM that seamlessly integrates with our service, routing, and accounting needs—something few competitors can offer.",
    name: "Russell Jenkins",
    company: "ABC Home & Commercial Services",
    highlight: true,
  },
  {
    quote:
      "At Clark Pest Control, we needed a Sales CRM that could manage both residential and commercial sales across various channels—Phone, Field, Door-to-Door, and Web-Bot interactions. Dream CRM exceeded our expectations.",
    name: "Nicole Keefe",
    company: "Clark Pest Control",
    highlight: true,
  },
  {
    quote:
      "Dream CRM has transformed our sales process. With automatic follow-ups, drip marketing, and easy-to-access KPIs, our closing rate has soared, and team management has become more efficient.",
    name: "Bo Jenkins",
    company: "ABC Home & Commercial Services",
    highlight: true,
  },
  {
    quote:
      "I no longer have to close a sale in one system and then take that same information to re-enter it or translate it into another system for service.",
    name: "Dania H.",
    company: "Customer Onboarding Team Manager",
    verified: true,
  },
  {
    quote: "It integrates our sales CRM and service software, streamlining transitions without needing different systems.",
    name: "Joe C.",
    verified: true,
  },
  {
    quote: "Now we have one flow from the initial call to setting up service.",
    name: "Brandi L.",
    company: "Project Implementation Manager",
    verified: true,
  },
  {
    quote:
      "Since implementing the software, we’ve improved our monthly route completion rate by 5 percentage points—Dream’s intelligent routing reduces windshield time and increases time with customers.",
    name: "John C.",
    company: "VP Office Operations",
    verified: true,
  },
  {
    quote:
      "Dream Service Software helps us sell better, and I appreciate the door-to-door functionality. It’s great having Nitesh, the owner, willing to work with us in providing better service than the platform itself.",
    name: "Bradley P.",
    verified: true,
  },
  {
    quote:
      "One of the best things about Dream is how responsive they are. Being able to automate my reports through the system saves me time and energy every day.",
    name: "James W.",
    company: "National Senior Sales Account Manager",
    verified: true,
  },
];

function CustomerLogos() {
  return (
    <section className="testimonial-logos" aria-labelledby="testimonial-logos-title">
      <div className="container">
        <article className="testimonial-featured-story">
          <ImageSlot
            name="peachtree-customer-photo"
            label="Add customer photo"
            alt="Kerry Martin at Peachtree Pest Control"
            className="testimonial-featured-story__image"
          />
          <div className="testimonial-featured-story__content">
            <p className="testimonial-featured-story__eyebrow">Featured Customer Story</p>
            <h2>How Peachtree Pest Control turned tech leads into $1M+ in sales</h2>
            <div className="testimonial-featured-story__stats" aria-label="Peachtree results">
              <p><strong>600</strong><span>won leads in 2026</span></p>
              <p><strong>$1M+</strong><span>in sales from those leads</span></p>
              <p><strong>100+</strong><span>opportunities a month</span></p>
            </div>
            <blockquote>
              “At Peachtree Pest Control, our Service Professionals love LeadNow.”
              <cite>Kerry Martin, Vice President of Business Development</cite>
            </blockquote>
            <Link className="btn btn-primary btn-arrow" to="/dream-peachtree-customer-story">
              Read Peachtree&apos;s story
            </Link>
          </div>
        </article>
        <h2 id="testimonial-logos-title">Leaders in Pest Control Trust Dream</h2>
        <ul>
          {customerLogos.map(({ image, label }) => (
            <li key={label}>
              <ImageSlot name={image} alt={label} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default function Testimonials() {
  return (
    <div className="testimonials-page">
      <PageMetadata
        title="Customer Testimonials | Dream Service Software"
        description="Hear from pest control operators who use Dream Service Software to manage sales, service, routing, and customer relationships."
        canonical="https://dreamservicesoftware.com/testimonial/"
        openGraphDescription="See what real pest control operators running Dream have to say about Dream Service Software."
        openGraphType="website"
        openGraphImage="https://dreamservicesoftware.com/wp-content/uploads/2026/06/ABC_logo-300x139.png"
        siteVerification="Ta9fZeMt2vMblz0CtqZYRkUg8tNBKtmFi98vNNyN2f0"
      />

      <section className="testimonial-hero">
        <div className="container center">
          <h1>See what real operators running Dream have to say</h1>
          <p>
            From 10 techs to 1,000, our customers are real pest control operators that rely on
            <br className="testimonial-desktop-break" /> Dream day in and day out.
          </p>
          <Link className="btn btn-primary btn-arrow" to="/contact">Book my 30-minute demo</Link>
        </div>
      </section>

      <CustomerLogos />

      <section className="testimonial-quotes" aria-labelledby="testimonial-quotes-title">
        <div className="container">
          <p className="testimonial-eyebrow">IN THEIR OWN WORDS</p>
          <h2 id="testimonial-quotes-title">The Dream Difference</h2>
          <div className="testimonial-grid">
            {testimonials.map(({ quote, name, company, highlight, verified }) => (
              <article
                className={`testimonial-card${highlight ? " testimonial-card--highlight" : ""}`}
                key={name}
              >
                <blockquote>{quote}</blockquote>
                <p className="testimonial-author">{name}</p>
                {company && <p className="testimonial-company">{company}</p>}
                {verified && <p className="testimonial-verified">Verified G2 Review</p>}
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="testimonial-demo">
        <div className="container center">
          <h2>Book my 30-minute demo</h2>
          <Link className="btn btn-primary btn-arrow" to="/contact">Book my 30-minute demo</Link>
        </div>
      </section>
    </div>
  );
}
