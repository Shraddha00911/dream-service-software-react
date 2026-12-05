import { Link } from "react-router-dom";
import PageMetadata from "../components/PageMetadata.jsx";

const faqGroups = [
  {
    title: "About Dream",
    questions: [
      {
        question: "What is Dream Service Software?",
        answer:
          "Dream is a pest-control-focused CRM and ERP platform that brings sales, service operations, and customer management together. Teams can use Dream Sales CRM and Dream ERP separately or together.",
      },
      {
        question: "Is Dream designed specifically for pest control businesses?",
        answer:
          "Yes. Dream was built inside a pest control operation and is designed around the way pest control teams sell, schedule, service, and support their customers.",
      },
      {
        question: "What parts of my business can Dream help manage?",
        answer:
          "Dream supports the customer journey from lead and sales management through scheduling, dispatch, field service, work orders, routing, invoicing, and customer engagement. Available capabilities depend on the products and modules your business uses.",
      },
    ],
  },
  {
    title: "Products & features",
    questions: [
      {
        question: "Can I use Dream Sales CRM and Dream ERP separately?",
        answer:
          "Yes. Dream Sales CRM and Dream ERP are available separately or together, so you can choose the product that fits your current needs.",
      },
      {
        question: "Does Dream support termite and WDO workflows?",
        answer:
          "Dream includes termite and WDO capabilities to help pest control teams organize inspections and create detailed inspection reports. Explore the termite inspection software page to learn more.",
      },
      {
        question: "Can technicians and field teams use Dream on the go?",
        answer:
          "Dream's field tools are designed to help technicians work from mobile devices, access their work, and complete paperwork in the field. The exact tools available depend on your setup.",
      },
    ],
  },
  {
    title: "Getting started",
    questions: [
      {
        question: "How can I find out if Dream is right for my business?",
        answer:
          "Schedule a demo with our team. We can learn about your workflows and show you how the relevant Dream products and features fit your operation.",
      },
      {
        question: "How do I contact the Dream team?",
        answer:
          "Use our contact page to reach the team or schedule a demo. You can also call 210-695-0795 or email team@dreamservicesoftware.com.",
      },
    ],
  },
];

function FaqItem({ question, answer }) {
  return (
    <details className="faq-item">
      <summary>{question}</summary>
      <p className="faq-item__answer">{answer}</p>
    </details>
  );
}

export default function Faq() {
  return (
    <div className="faq-page">
      <PageMetadata
        title="Frequently Asked Questions | Dream Service Software"
        description="Find answers about Dream Service Software, our pest control CRM and ERP, product features, and getting started."
        canonical="https://dreamservicesoftware.com/faq/"
        openGraphType="website"
        openGraphImage="https://dreamservicesoftware.com/wp-content/uploads/2026/06/ABC_logo-300x139.png"
        siteVerification="Ta9fZeMt2vMblz0CtqZYRkUg8tNBKtmFi98vNNyN2f0"
      />

      <section className="faq-hero">
        <div className="container">
          <p className="eyebrow">HELP CENTER</p>
          <h1>Frequently asked questions</h1>
          <p>
            Get to know Dream and how our pest control CRM and ERP can support your team.
            Still have a question? We’re happy to help.
          </p>
          <Link className="btn btn-primary btn-arrow" to="/contact">Talk to our team</Link>
        </div>
      </section>

      <section className="faq-content" aria-label="Frequently asked questions">
        <div className="container faq-content__layout">
          <nav className="faq-nav" aria-label="FAQ topics">
            <p>Browse by topic</p>
            {faqGroups.map(({ title }) => (
              <a key={title} href={`#${title.toLowerCase().replaceAll(" ", "-")}`}>{title}</a>
            ))}
          </nav>

          <div className="faq-groups">
            {faqGroups.map(({ title, questions }) => {
              const sectionId = title.toLowerCase().replaceAll(" ", "-");
              return (
                <section className="faq-group" id={sectionId} key={title}>
                  <h2>{title}</h2>
                  <div className="faq-group__items">
                    {questions.map(({ question, answer }) => (
                      <FaqItem key={question} question={question} answer={answer} />
                    ))}
                  </div>
                </section>
              );
            })}
            <aside className="faq-contact">
              <div>
                <h2>Didn’t find your answer?</h2>
                <p>Our team can help you find the right information for your business.</p>
              </div>
              <Link className="btn btn-primary" to="/contact">Contact us</Link>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}
