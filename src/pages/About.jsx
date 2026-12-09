import { Link } from "react-router-dom";
import ImageSlot from "../components/ImageSlot.jsx";
import PageMetadata from "../components/PageMetadata.jsx";

const team = [
  { image: "nitesh", name: "Nitesh Jain", role: "Founder & CEO" },
  { image: "ankit", name: "Ankit Kasliwal", role: "Technical Director" },
  { image: "udita", name: "Udita Jain", role: "Product Manager" },
];

const clientLogos = [
  { image: "trusted-1", label: "ABC Home & Commercial" },
  { image: "trusted-2", label: "Clark Pest Control" },
  { image: "trusted-3", label: "J.P. McCall" },
  { image: "trusted-4", label: "Makot Service" },
  { image: "trusted-5", label: "Big Blue Bug" },
];

const metrics = [
  ["60+", "Engineers building the platform"],
  ["14 Years", "In operation, same founder throughout"],
  ["Founder-owned", "Privately held, no private equity"],
];

const advisors = [
  {
    image: "rickey",
    name: "Rickey Burks",
    role: "Technical Advisor",
    bio: "Forty years in financial services technology, thirty of them at USAA, where he retired as Senior Vice President, Chief Technology Officer and Chief Innovation Officer. He is a named inventor on more than fifty innovations, including remote deposit capture, and now runs CTOPRO356 Consulting.",
    credentials: ["Ex-CTO & CIO, USAA", "50+ innovations", "Computerworld Premier 100"],
  },
  {
    image: "sameer",
    name: "Sameer Kamat",
    role: "Strategic Advisor",
    bio: "A B2B SaaS operator who has run companies from early stage through scale, through complex mergers and successful exits. He served as CEO of TrueLoyal and, before that, as CEO of Filestack. He spent fifteen years at Unitrends, latterly as Vice President of Product Management, and is a Venture Partner backing B2B SaaS.",
    credentials: ["Ex-CEO, TrueLoyal", "Ex-CEO, Filestack", "Ex-Unitrends", "Venture Partner"],
  },
];

function LogoStrip() {
  const logos = clientLogos.map(({ image, label }) => (
    <li key={label}>
      <ImageSlot name={image} alt={label} />
    </li>
  ));

  return (
    <section className="about-logo-band" aria-label="Trusted by pest control leaders">
      <div className="about-logo-track">
        <ul>{logos}</ul>
        <ul aria-hidden="true">{logos}</ul>
      </div>
    </section>
  );
}

export default function About() {
  return (
    <div className="about-page">
      <PageMetadata
        title="About Dream — The Only AI-Based CRM and ERP for Pest Control | Dream Service Software"
        description="The only purpose-built AI-based CRM and ERP for pest control. Built inside a real pest control business in 2012. Still founder-owned and led."
        canonical="https://dreamservicesoftware.com/about-us/"
        modifiedTime="2026-09-02T07:10:02+00:00"
        openGraphImage="https://dreamservicesoftware.com/wp-content/uploads/elementor/thumbs/nitesh-rs4darbbsw8h8a5fx6bwqdkg6s71tn46gfxvgics74.jpg"
        twitterReadingTime="7 minutes"
        siteVerification="Ta9fZeMt2vMblz0CtqZYRkUg8tNBKtmFi98vNNyN2f0"
      />
      <section className="about-hero">
        <div className="container center">
          <h1>About Dream Service Software, The only purpose-built AI-based CRM and ERP for pest control.</h1>
          <p>
            One platform that covers the whole customer arc from handraiser, close, schedule, service, to advocacy with
            AI handling the workflows where revenue leaks at every handoff. Sales CRM and ERP, available separately or
            together. Built inside a real pest control business in 2012. Still founder-owned and led.
          </p>
          <Link className="btn btn-primary btn-arrow" to="/contact">Show me how Dream can help</Link>
        </div>
      </section>

      <section className="section about-why">
        <div className="container">
          <h2>Why we built a CRM and ERP for pest control specifically.</h2>
          <p>
            A pest control deal leaks at every handoff. The handraiser call doesn’t close on the first try. The proposal
            sits unread for nine days. A route wastes ninety minutes because the schedule wasn’t tight.
          </p>
          <p>
            A technician notices a termite job on the property and has no way to feed it back to sales. The happy
            customer never gets asked for a review.
          </p>
          <p>
            Most operators run five tools and a paper logbook to cover that arc, and lose customers at every step. A
            delayed quote here, a missed follow-up there, an inspection that never makes it off paper into the compliance
            file.
          </p>
          <p>Dream is purpose built to connect and fix all steps in one system. Customer data lives and is actionable here in the Sales CRM and ERP.</p>
        </div>
      </section>

      <section className="section about-origin">
        <div className="container">
          <h2>Purpose built from the ground up inside a real pest control operation.</h2>
          <p>
            Nitesh Jain didn’t set out to build a software company. In 2012 he walked into ABC Home &amp; Commercial
            Services’ San Antonio office and saw a compliance binder on the back-office floor with a WDO inspector due
            Monday. He built the first version of Dream to fix that one problem, get the inspection off paper, into a
            database, signed off before the inspector landed.
          </p>
          <p>
            That became a sales CRM and eventually the CRM grew an ERP underneath it with pest-specific modules:
            E-Logbook, WDO/Termite, door-to-door, commercial flow, because the operators using it asked for them by name.
            Around 2016 a parallel partnership in California shaped the next decade of the product, especially with
            compliance work that other solutions couldn’t natively support.
          </p>
          <p>Fourteen years on, leading pest control operations across the nation still run Dream end to end.</p>
          <p>Dream is proud to be privately owned and operated.</p>
        </div>
      </section>

      <section className="section about-team">
        <div className="container">
          <h2>Meet the “Dream” team</h2>
          <div className="about-team-grid">
            {team.map(({ image, name, role }) => (
              <article className="about-person" key={name}>
                <ImageSlot name={image} label={name} alt={`${name} photo`} />
                <h3>{name}</h3>
                <p>{role}</p>
              </article>
            ))}
          </div>
          <div className="about-metrics">
            {metrics.map(([value, label]) => (
              <article key={value}>
                <h3>{value}</h3>
                <p>{label}</p>
              </article>
            ))}
          </div>

          <h2 className="about-advisory-title">Advisory board</h2>
          <div className="about-advisors">
            {advisors.map((advisor) => (
              <article className="about-advisor" key={advisor.name}>
                <ImageSlot name={advisor.image} alt={advisor.name} />
                <h3>{advisor.name}</h3>
                <span className="about-advisor-role">{advisor.role}</span>
                <p>{advisor.bio}</p>
                <ul>
                  {advisor.credentials.map((credential) => <li key={credential}>{credential}</li>)}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section about-operate">
        <div className="container">
          <h2>How we Operate</h2>
          <h3>Operator-built. Still operating</h3>
          <p>
            Every product decision is made by someone who has run a pest control route, in dialogue with real operating
            customers who run on the platform today. We won’t ship a feature we wouldn’t dispatch with.
          </p>
        </div>
      </section>

      <LogoStrip />

      <section className="about-demo">
        <div className="container center">
          <h2>Book my 30-minute demo</h2>
          <Link className="btn btn-primary btn-arrow" to="/contact">Book my 30-minute demo</Link>
        </div>
      </section>
    </div>
  );
}
