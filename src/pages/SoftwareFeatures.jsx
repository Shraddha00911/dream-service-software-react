import { Link } from "react-router-dom";
import ImageSlot from "../components/ImageSlot.jsx";
import PageMetadata from "../components/PageMetadata.jsx";
import { products, trusted } from "../data/siteData.js";

const pageTitle =
  "Software Features | Everything a Pest Control Operation Runs On | Dream";
const pageDescription =
  "Sales, service, compliance and billing on one customer record. Dream covers lead capture, quoting, work orders, routing, the field app, invoicing, payments, WDO and E-Logbook for pest control operators.";

const featureGroups = [
  {
    id: "win-the-work",
    eyebrow: "WIN THE WORK",
    intro:
      "A pest control deal is won or lost in the gap between the call and the signature, and most of that gap is paperwork. The quote that takes a day to produce. The proposal rebuilt at a desk from notes. The follow-up nobody made. Everything here exists to close that gap while the customer is still interested.",
    productPath: "/sales-crm",
    features: [
      {
        id: "salesfeature1",
        title: "Lead management",
        description:
          "Every lead from web, phone, door-to-door and referral in one prioritized pipeline, with filters, a configurable column layout and one-click progression through follow-up, void or dead.",
      },
      {
        id: "salesfeature2",
        title: "Pricing and quotation",
        description:
          "Property details pulled automatically so a customer can get an instant estimate from their address and service type, and reps quote off one dynamic pricing engine instead of judgement.",
      },
      {
        id: "salesfeature3",
        title: "Multi-service sales flow",
        description:
          "A structured discovery process tuned for pest, termite, lawn and specialty services, with cross-sell and upsell prompts built into the flow.",
      },
      {
        id: "commercial-sales",
        title: "Commercial sales",
        description:
          "Build the commercial proposal at the property in your own branding, price it off one central book, and track the deal from lead creation through to signature.",
      },
      {
        id: "door-to-door",
        title: "Door to door",
        description:
          "Territory drawn and assigned on a map, knock status recorded at the pin, and a sale closed with payment and a signature at the door.",
      },
      {
        id: "graphing",
        title: "Graphing",
        description:
          "Graph the property perimeter inside the opportunity over Google Earth imagery, in minutes, and the graph goes out attached to the agreement.",
      },
      {
        id: "paperless-agreement",
        title: "Paperless agreement and e-sign",
        description:
          "Send an unsigned agreement by email or text, preview it before it goes, and let the customer review, select their service and sign. Signed and unsigned both stay on the record.",
      },
      {
        id: "marketing-automation",
        title: "Marketing automation",
        description:
          "Lead and opportunity campaigns that fire on the stage the deal is actually at, with a buy-now link that lets the customer accept from the email, and a hold or skip for any individual account.",
      },
      {
        id: "form-builder",
        title: "Form builder",
        description:
          "Scan the forms you are legally required to use straight into the system, then drag and drop the fields you need and place graphs and photos directly into the document.",
      },
      {
        id: "salesfeature12",
        title: "Technician qualified leads",
        description:
          "The neighbor watching from the driveway, the bed bugs mentioned at the door. Technicians submit those leads from the mobile app and they route into the sales pipeline automatically.",
      },
    ],
  },
  {
    id: "run-the-service",
    eyebrow: "RUN THE SERVICE",
    intro:
      "Between the signed agreement and the completed visit sits the part of the business that actually costs money: who goes where, in what order, with what on the truck. An hour of windshield time per technician per day is a branch's worth of margin across a year.",
    productPath: "/erp",
    features: [
      {
        id: "salesfeature13",
        title: "Setup and work order generation",
        description:
          "Set the service frequency once and the recurring work orders generate behind it, monthly, bi-monthly or quarterly, with invoices raised on however that customer pays.",
      },
      {
        id: "salesfeature4",
        title: "Work order management",
        description:
          "The record a job travels on, from creation and assignment through to confirmed completion, with technician notes, chemical logs and completion photos attached as it goes.",
      },
      {
        id: "salesfeature8",
        title: "Scheduling and dispatch",
        description:
          "One board carrying the day. Find the customer, drag the job onto an available technician, and they get an email or SMS with the work order attached.",
      },
      {
        id: "salesfeature10",
        title: "Routing and optimization",
        description:
          "Plan the fastest routes and save hours each day. Cut routes on the map the way you cut territory, and test a new job against every technician's week before you promise a date.",
      },
      {
        id: "salesfeature14",
        title: "AI scheduling and best fit",
        description:
          "Matches the right technician to each job on proximity, certifications and customer history, then sequences the day around it for fewer drive miles and more stops.",
      },
      {
        id: "salesfeature5",
        title: "Field technician mobile app",
        description:
          "Technicians run residential and commercial services from the app, capture before and after images, upsell on the spot, and send a lead back to sales from the driveway.",
      },
      {
        id: "vehicle-resource-management",
        title: "Vehicle and resource management",
        description:
          "Fleet visibility and accountability in one screen: mileage, maintenance windows and equipment assignment across the whole operation.",
      },
      {
        id: "inventory-management",
        title: "Inventory management",
        description:
          "Chemical and supply stock tracked automatically against completed work orders, with low-stock alerts, usage by technician and product, and reorder triggers.",
      },
    ],
  },
  {
    id: "get-paid",
    eyebrow: "GET PAID, AND PAY YOUR PEOPLE",
    intro:
      "Service delivered is not revenue collected. The gap between the two is where a mid-market operator loses a month of cash: invoices raised late, accounts nobody chased, and a pay run assembled by hand in a spreadsheet every fortnight.",
    productPath: "/erp",
    features: [
      {
        id: "salesfeature6",
        title: "Batch management and invoicing",
        description:
          "Review the day's completed work, correct anything wrong, and release it as one batch that charges or invoices each customer the way they pay.",
      },
      {
        id: "salesfeature7",
        title: "Payments and collection",
        description:
          "Capture payment at the time of service or on monthly recurring billing, then work overdue accounts with statements and tiered collection letters set to your own payment terms.",
      },
      {
        id: "salesfeature11",
        title: "Dream Pay",
        description:
          "Payroll for a workforce that is mostly on commission. Sales commission and production commission calculated from the work already recorded, with the arithmetic visible behind every figure.",
      },
      {
        id: "customer-portal",
        title: "Customer portal",
        description:
          "Customers reschedule, pay and sign for themselves, and the change writes back in real time. The calls that should self-serve stop reaching your CSRs.",
      },
    ],
  },
  {
    id: "built-for-pest-control",
    eyebrow: "BUILT FOR PEST CONTROL",
    intro:
      "This is the part a horizontal field service tool cannot follow you into. Compliance is not a module somebody added; it is the reason Dream exists. The first version was written in 2012 to get a WDO inspection off paper before the inspector arrived.",
    productPath: "/erp",
    features: [
      {
        id: "salesfeature15",
        title: "WDO and termite management",
        description:
          "Run the inspection, attach the property graph, and move termite completion reports through your own approval chain, from corporate down to branch admin.",
      },
      {
        id: "salesfeature9",
        title: "E-Logbook",
        description:
          "Service records, inspection logs and history kept organized by site and retrievable the moment an auditor asks, which is what a commercial account expects on the wall.",
      },
      {
        id: "open-integration",
        title: "Open integration",
        description:
          "Dream runs on top of the ERP you already have, or alongside it: PestPac, Evolve, Sage, NetSuite or your own stack, with the new account and first work order pushed across automatically.",
        productPath: "/sales-crm",
      },
    ],
  },
];

function FeatureCard({ feature, defaultProductPath }) {
  return (
    <article className="software-feature-card" id={feature.id}>
      <h3>{feature.title}</h3>
      <p>{feature.description}</p>
      <Link to={feature.productPath || defaultProductPath}>
        See how it works <span aria-hidden="true">→</span>
      </Link>
    </article>
  );
}

function TrustedCompanies() {
  return (
    <section className="software-trust" aria-label="Customer testimonial and logos">
      <div className="container">
        <blockquote className="software-review">
          <p>“Now we have 1 flow from the initial call to setting up service.”</p>
          <cite>Brandi J., Project Implementation Manager, verified G2 review</cite>
        </blockquote>
        <p className="software-trust-label">TRUSTED BY LEADERS ACROSS THE INDUSTRY</p>
        <ul className="software-trust-logos">
          {trusted.slice(0, 4).map(([name, label]) => (
            <li key={name}>
              <ImageSlot name={name} label={label} alt={label} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default function SoftwareFeatures() {
  return (
    <div className="software-features-page">
      <PageMetadata
        title={pageTitle}
        description={pageDescription}
        canonical="https://dreamservicesoftware.com/software-features/"
        modifiedTime="2026-09-02T06:03:56+00:00"
        openGraphImage="https://dreamservicesoftware.com/wp-content/uploads/2026/06/ABC_logo-300x139.png"
        twitterReadingTime="8 minutes"
        siteVerification="Ta9fZeMt2vMblz0CtqZYRkUg8tNBKtmFi98vNNyN2f0"
      />

      <section className="software-features-hero">
        <div className="container">
          <h1>Everything a pest control operation runs on, in one platform</h1>
          <p>
            Sales, service, compliance and billing on one customer record,
            built inside a working pest control company since 2012 rather than
            adapted from a generic field service tool.
          </p>
          <Link className="btn btn-primary btn-arrow" to="/contact">
            Show me how Dream helps my operation
          </Link>
        </div>
      </section>

      <div className="software-features-content container">
        <section className="software-products" aria-labelledby="software-products-title">
          <p className="software-eyebrow" id="software-products-title">
            TWO PRODUCTS, ONE PLATFORM
          </p>
          <p className="software-group-intro">
            Available separately or together. Both run on the same customer
            record.
          </p>
          <div className="software-product-grid">
            {products.slice(0, 2).map((product) => (
              <article className="software-product-card" key={product.name}>
                <h2>{product.name}</h2>
                <p className="software-product-headline">{product.headline}</p>
                <p>{product.desc}</p>
                <Link to={product.to}>See the product →</Link>
              </article>
            ))}
          </div>
        </section>

        {featureGroups.map((group) => (
          <section
            className="software-feature-group"
            id={group.id}
            key={group.id}
            aria-labelledby={`${group.id}-title`}
          >
            <p className="software-eyebrow" id={`${group.id}-title`}>
              {group.eyebrow}
            </p>
            <p className="software-group-intro">{group.intro}</p>
            <div className="software-feature-grid">
              {group.features.map((feature) => (
                <FeatureCard
                  key={feature.id}
                  feature={feature}
                  defaultProductPath={group.productPath}
                />
              ))}
            </div>
          </section>
        ))}
      </div>

      <TrustedCompanies />

      <section className="software-features-cta">
        <div className="container">
          <p className="software-eyebrow">SEE THE WHOLE ARC ON YOUR OWN OPERATION</p>
          <h2>Bring a lead, a route and an invoice</h2>
          <p>
            We will take a lead through to a booked job, route the week around
            it, and show the invoice coming off the same record.
          </p>
          <Link className="btn btn-primary btn-arrow" to="/contact">
            Book a Demo
          </Link>
        </div>
      </section>
    </div>
  );
}
