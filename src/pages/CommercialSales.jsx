import { Link } from "react-router-dom";
import ImageSlot from "../components/ImageSlot.jsx";
import PageMetadata from "../components/PageMetadata.jsx";

const pageTitle = "Commercial Pest Control Sales & Proposals | Dream";
const pageDescription =
  "Commercial pest control software for proposals built at the property, in your own branding, off your own pricing rules. Tracked from first lead to signature.";

const trustLogos = [
  ["trusted-3", "J.P. McCall"],
  ["trusted-5", "Big Blue Bug Solutions"],
  ["trusted-1", "ABC Home & Commercial"],
  ["trusted-4", "Clark Pest Control"],
];

const questions = [
  {
    question: "Can a rep build a commercial proposal in the field?",
    answer: "Yes, from the mobile app or the web portal.",
  },
  {
    question: "How many steps is the commercial flow?",
    answer:
      "A complex proposal is built inside a five-step sales flow, from the mobile app or the web portal.",
  },
  {
    question: "Can we use our own cover letter and marketing content?",
    answer:
      "Yes. You upload the cover letter, introduction letter and marketing content, and they carry into the proposal.",
  },
  {
    question: "How does pricing stay consistent across branches?",
    answer:
      "One central pricing source feeds every brand, location and channel, with the quoting engine applying your configured rules.",
  },
  {
    question: "Can a door-to-door rep sell a commercial job?",
    answer: "No. Commercial needs a Branch 1 certification and runs under different permissions.",
  },
  {
    question: "Do commercial accounts live somewhere separate?",
    answer: "No. They are managed on the same platform as the rest of the book.",
  },
];

function CommercialStorySection({
  eyebrow,
  title,
  children,
  tone = "soft",
  image,
  imageAlt,
  imageFirst = false,
  narrow = false,
}) {
  const layoutClass = [
    "commercial-story__layout",
    image ? "" : "commercial-story__layout--text-only",
    imageFirst ? "commercial-story__layout--image-first" : "",
  ]
    .filter(Boolean)
    .join(" ");

  const copy = (
    <div className={`commercial-story__copy${narrow ? " commercial-story__copy--narrow" : ""}`}>
      <p className="commercial-eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      <div className="commercial-story__body">{children}</div>
    </div>
  );

  return (
    <section className={`commercial-story commercial-story--${tone}`}>
      <div className="container">
        <div className={layoutClass}>
          {image && imageFirst ? (
            <figure className="commercial-story__media">
              <ImageSlot name={image} alt={imageAlt} />
            </figure>
          ) : null}
          {copy}
          {image && !imageFirst ? (
            <figure className="commercial-story__media">
              <ImageSlot name={image} alt={imageAlt} />
            </figure>
          ) : null}
        </div>
      </div>
    </section>
  );
}

export default function CommercialSales() {
  return (
    <div className="commercial-page">
      <PageMetadata
        title={pageTitle}
        description={pageDescription}
        canonical="https://dreamservicesoftware.com/commercial-sales/"
        modifiedTime="2026-09-01T09:22:07+00:00"
        openGraphDescription={pageDescription}
        openGraphType="article"
        openGraphImage="https://dreamservicesoftware.com/wp-content/uploads/2026/08/SAles-CRM-Mockup-768x512.png"
        twitterReadingTime="6 minutes"
        siteVerification="Ta9fZeMt2vMblz0CtqZYRkUg8tNBKtmFi98vNNyN2f0"
      />

      <section className="commercial-hero">
        <div className="container">
          <h1>
            Commercial pest control software that builds the proposal while you are still in the
            building
          </h1>
          <p>
            Reps build commercial proposals from the mobile app or the web portal, in your branding
            and off your pricing rules. The deal is tracked from lead creation through to close on
            the same platform as everything else.
          </p>
          <Link className="btn btn-primary btn-arrow" to="/contact">
            Show me how Dream helps my operation
          </Link>
        </div>
      </section>

      <section className="commercial-dashboard">
        <div className="container">
          <figure>
            <ImageSlot
              name="commercial-dashboard"
              alt="Commercial sales dashboard displayed on a desktop computer"
            />
            <figcaption>
              The commercial pipeline on one screen: opportunities, proposal tools, agreements
              pending and closing rate by branch.
            </figcaption>
          </figure>
        </div>
      </section>

      <CommercialStorySection
        eyebrow="How commercial actually sells"
        title="A commercial deal runs on weeks, and the paperwork is what the buyer judges you on"
        tone="soft"
      >
        <p>
          A commercial deal runs on weeks. The rep is standing in a building, taking notes on a job
          that prices by linear footage or by site, and the paperwork that wins it gets rebuilt at a
          desk days later.
        </p>
        <p>
          By then the pricing is a rep&apos;s best recollection. The cover letter is whatever sat on
          the shared drive, and the branch across the state quotes the same work off a different
          book.
        </p>
      </CommercialStorySection>

      <CommercialStorySection
        eyebrow="How Dream handles it"
        title="The commercial flow runs on the same record as the rest of the book"
        tone="white"
      >
        <p>
          Commercial accounts are managed on the same platform as everything else, so the pipeline
          runs from lead creation through to close without a second system to reconcile.
        </p>
        <p>
          The commercial flow builds a full proposal in a guided sequence. Nothing is pieced
          together by hand.
        </p>
      </CommercialStorySection>

      <CommercialStorySection
        eyebrow="Build it on site"
        title="Start the proposal where the sale is, in your own branding"
        tone="soft"
        narrow
      >
        <p>
          Reps build proposals from the mobile app or the web portal. The document gets started at
          the property, while the walkthrough is still fresh in everyone&apos;s mind.
        </p>
        <p>
          Operators upload their own cover letter, introduction letter and marketing content, so
          what the prospect opens is your company&apos;s own document, in your branding.
        </p>
        <p className="commercial-story__emphasis">
          The rep leaves with the proposal already built, while the buyer still remembers the
          walkthrough.
        </p>
      </CommercialStorySection>

      <CommercialStorySection
        eyebrow="Price it off your rules"
        title="One pricing source of truth across every brand, location and channel"
        tone="white"
        image="commercial-pricing"
        imageAlt="Commercial pricing and opportunity map displayed on a desktop computer"
        imageFirst
      >
        <p>
          The quoting engine runs guided selling with dynamic pricing rules and real-time product
          configuration, working from one central pricing source. Every branch quotes off that
          book.
        </p>
        <p>
          Dream carries six pricing models: parameter-based, renewal, package, bundle, unit-based
          and custom. That covers a job priced by linear footage and one priced by site without a
          workaround for either.
        </p>
        <p className="commercial-story__emphasis">
          What a rep can concede at the table is set by the company in advance, so the number is
          defensible without a call to the office.
        </p>
      </CommercialStorySection>

      <CommercialStorySection
        eyebrow="Sign it and track it"
        title="Agreements go out, come back signed, and stay on the record"
        tone="soft"
        narrow
      >
        <p>
          Agreements are sent, signed and stored digitally. The signature sits on the customer
          record, and rich reporting tracks the sales team from the creation of the lead to the
          closing of a sale, across commercial and residential together.
        </p>
        <p>
          Commercial runs from the map view with its own access rules, separate from{" "}
          <Link to="/door-to-door">door-to-door</Link>, because a commercial estimate requires a
          Branch 1 certification. Bed bugs, rodents and termites need a licensed operator. The
          permissions follow the law.
        </p>
        <p className="commercial-story__emphasis">
          Commercial and residential show in one pipeline, so the team generates more leads and
          closes more sales without a second system to reconcile.
        </p>
      </CommercialStorySection>

      <section className="commercial-proof">
        <div className="container">
          <blockquote>
            <p>
              “The streamlined agreement-building tool allows our field sales team to bid jobs on
              the spot.”
            </p>
            <cite>Bo Jenkins, ABC Home &amp; Commercial Services</cite>
          </blockquote>
          <div className="commercial-trust">
            <p className="commercial-eyebrow">Trusted by leaders across the industry</p>
            <ul>
              {trustLogos.map(([image, name]) => (
                <li key={image}>
                  <ImageSlot name={image} alt={name} />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="commercial-faq" aria-labelledby="commercial-faq-title">
        <div className="container">
          <h2 id="commercial-faq-title">Questions commercial reps and sales managers ask us</h2>
          <div className="commercial-faq__list">
            {questions.map(({ question, answer }, index) => (
              <details key={question} open={index === 0}>
                <summary>{question}</summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="commercial-cta">
        <div className="container">
          <p className="commercial-eyebrow">Commercial proposals</p>
          <h2>See how a commercial proposal comes together on your own pricing rules</h2>
          <p>
            Reps building at the property, one pricing book across every branch, and the deal
            tracked from lead to signature. We will walk you through how operators run it.
          </p>
          <Link className="btn btn-primary btn-arrow" to="/contact">
            Book a Demo
          </Link>
        </div>
      </section>
    </div>
  );
}
