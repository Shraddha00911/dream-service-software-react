import { Link } from "react-router-dom";
import ImageSlot from "../components/ImageSlot.jsx";
import PageMetadata from "../components/PageMetadata.jsx";

const pageTitle = "WDO / Termite Inspection Report Software | Dream";
const pageDescription =
  "Termite inspection report software for the whole WDO flow: run the inspection, attach the property graph, and move termite completion reports through your own approval chain.";

const faqs = [
  {
    question: "What does the report actually contain?",
    answer:
      "Findings from the inspection: the areas of the home inside and out, visible signs of infestation, and the contact detail needed to go to a proposal.",
  },
  {
    question: "Who approves it?",
    answer:
      "Whoever you say. The approval process is configurable from corporate approval through to branch admin, and reports are approved or declined in the flow.",
  },
  {
    question: "Why is California the reference point?",
    answer:
      "California requires that whoever identifies the problem is also responsible for repairing it. That makes inspection alone insufficient, so the flow carries the repair too. Dream built its California WDO and E-Logbook coverage in-house, for a California operator.",
  },
  {
    question: "Does the graph attach to the report?",
    answer:
      "Yes. The graphing tool marks findings at the property, and earlier graphs of the same address come back up inside the WDO flow.",
  },
  {
    question: "Can a technician run this from the field?",
    answer:
      "Yes. The inspection covers what an inspector can reach and see, and the graphing tool runs on the mobile app as well as the web portal.",
  },
  {
    question: "Do we still print termite invoices?",
    answer:
      "No. Batch emailing and paperless billing run from the same record as the report.",
  },
];

function ProcessSection({ id, eyebrow, title, children, variant = "soft", narrow = false }) {
  return (
    <section
      className={`termite-process-section termite-process-section--${variant}`}
      aria-labelledby={`${id}-title`}
    >
      <div className={`container termite-process-layout${narrow ? " termite-process-layout--narrow" : ""}`}>
        <div className="termite-process-copy">
          <p className="termite-eyebrow">{eyebrow}</p>
          <h2 id={`${id}-title`}>{title}</h2>
          {children}
        </div>
      </div>
    </section>
  );
}

const termiteTrustCompanies = [
  ["trusted-5", "Big Blue Bug"],
  ["trusted-1", "ABC Home & Commercial"],
  ["trusted-2", "Clark Pest Control"],
  ["trusted-3", "J.P. McCall"],
];

export default function TermiteInspection() {
  return (
    <div className="termite-page">
      <PageMetadata
        title={pageTitle}
        description={pageDescription}
        canonical="https://dreamservicesoftware.com/termite-inspection-report-software/"
        modifiedTime="2026-09-01T06:07:24+00:00"
        openGraphImage="https://dreamservicesoftware.com/wp-content/uploads/2026/06/ABC_logo-300x139.png"
        twitterReadingTime="7 minutes"
        siteVerification="Ta9fZeMt2vMblz0CtqZYRkUg8tNBKtmFi98vNNyN2f0"
      />

      <section className="termite-hero">
        <div className="container">
          <p className="termite-eyebrow">WDO &amp; TERMITE</p>
          <h1>Termite inspection report software that carries the inspection through to the repair</h1>
          <p>
            Run the WDO inspection, attach the property graph, and move the
            report through your own approval chain. Where the law makes
            whoever identifies the problem responsible for repairing it, the
            same record carries the repair, the work and the invoice.
          </p>
          <Link className="btn btn-primary btn-arrow" to="/contact">
            Show me how Dream helps my operation
          </Link>
        </div>
      </section>

      <ProcessSection
        id="termite-cost"
        eyebrow="WHAT TERMITE WORK COSTS YOU TODAY"
        title="Bothered by tedious termite data entry? Troubled with manual scheduling?"
      >
        <p>
          The inspection gets written on paper and typed up later. The report
          waits on a signature from whoever the approval chain points at, and
          the invoice gets printed and mailed while the cash sits somewhere
          behind it.
        </p>
        <p>
          In California there is a further obligation: whoever identifies the
          problem is required to repair it. Software that ends at the report
          leaves the operator holding that obligation on their own.
        </p>
      </ProcessSection>

      <ProcessSection
        id="termite-record"
        eyebrow="HOW DREAM HANDLES IT"
        title="One inspection, from the customer's request to the completed service"
        variant="white"
      >
        <p>
          WDO/Termite runs inside Dream, so the inspection, the graph, the
          approval, the repair and the billing all work against one record.
        </p>
        <p>
          Dream's California WDO and E-Logbook coverage was built in-house,
          for a California operator, after the platform they were on could
          not carry those requirements. That team runs its inspections in
          Dream today. E-Logbook sits alongside as its own part of Dream for
          commercial logbook access.
        </p>
      </ProcessSection>

      <ProcessSection
        id="termite-inspect"
        eyebrow="WALK IT AND WRITE IT"
        title="Your inspection team captures the findings and the graph at the house"
        narrow
      >
        <p>
          Let your inspection team complete an inspection of all accessible
          and visible areas of a building or home to identify any presence of
          wood destroying organisms. The{" "}
          <Link to="/software-features#graphing">graphing tool</Link> marks
          what was found with shapes, elements and stamps, and a technician
          can pull up graphs drawn on earlier visits to the same address.
        </p>
        <p>
          No more entering a client's termite inspection on paper. Termite
          completion reports carry the findings: the interior and exterior
          areas of the customer's home, visible signs of infestation, and the
          contact detail needed to move straight to a proposal.
        </p>
        <p className="termite-section-callout">
          The second visit to a property starts from what the last inspector
          drew.
        </p>
      </ProcessSection>

      <ProcessSection
        id="termite-approval"
        eyebrow="APPROVE IT YOUR WAY"
        title="The approval chain is configured to how your company actually signs off"
        variant="white"
        narrow
      >
        <p>
          The approval process runs from corporate approval through to branch
          admin, and reports are approved or declined inside the flow.
          Configuring it is a setup conversation, so the chain matches the
          way your company already signs off.
        </p>
        <p>
          Work Order Management schedules it in the first place, taking the
          service and billing address, the time and date of service, and the
          assigned route.
        </p>
        <p className="termite-section-callout">
          A report does not sit waiting on the wrong person's screen for a
          week.
        </p>
      </ProcessSection>

      <ProcessSection
        id="termite-repair"
        eyebrow="FIX IT AND BILL IT"
        title="Propose the repair against the finding, do the work, and invoice from the same record"
        narrow
      >
        <p>
          The flow covers the termite work you already do: real-estate WDO
          and WDI inspections with a closing date on them, ongoing recurring
          termite service, and the repair and damage flow for whatever the
          inspection turns up. Propose it against the finding, do the work,
          monitor it.
        </p>
        <p>
          Batch emailing, paperless estimates, invoices and billing run from
          the same record as the report, which takes the printing and mailing
          out of the cycle and brings the cash in sooner. Schedule the jobs,
          optimize the routes, manage the work orders and send the agreements
          from one place.
        </p>
        <p className="termite-section-callout">
          Nobody prints and mails a termite invoice, and the repair is on the
          record that found the problem.
        </p>
      </ProcessSection>

      <section className="termite-testimonial">
        <div className="container">
          <blockquote>
            <p>“DREAM CRM exceeded our expectations, even creating a custom WDO solution”</p>
            <cite>Nicole Keefe, Clark Pest Control</cite>
          </blockquote>
          <p className="termite-trust-label">TRUSTED BY LEADERS ACROSS THE INDUSTRY</p>
          <ul className="termite-trust-logos">
            {termiteTrustCompanies.map(([name, label]) => (
              <li key={name}>
                <ImageSlot name={name} alt={label} label={label} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="termite-faq" aria-labelledby="termite-faq-title">
        <div className="container">
          <p className="termite-eyebrow">WDO &amp; TERMITE</p>
          <h2 id="termite-faq-title">Questions inspectors and branch admins ask us</h2>
          <div className="termite-faq-list">
            {faqs.map((faq, index) => (
              <details className="termite-faq-item" key={faq.question} open={index === 0}>
                <summary>{faq.question}</summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="termite-cta" aria-labelledby="termite-cta-title">
        <div className="container">
          <p className="termite-eyebrow">WDO AND TERMITE</p>
          <h2 id="termite-cta-title">
            See how the inspection, the approval and the repair sit on one
            record
          </h2>
          <p>
            From the scheduled work order through to the paid invoice, with
            the graph, the approval chain and the repair all on the same
            record. Built to the strictest state requirements, so it holds
            wherever you run.
          </p>
          <Link className="btn btn-primary btn-arrow" to="/contact">
            Book a Demo
          </Link>
        </div>
      </section>
    </div>
  );
}
