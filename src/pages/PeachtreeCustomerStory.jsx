import { Link } from "react-router-dom";
import ImageSlot from "../components/ImageSlot.jsx";
import PageMetadata from "../components/PageMetadata.jsx";

const reasons = [
  {
    icon: "clock",
    title: "Time already paid for",
    description: "Time techs already spend on site becomes new revenue.",
  },
  {
    icon: "bolt",
    title: "Quick adoption",
    description: "No sales training. Techs send a lead with one question and one tap.",
  },
  {
    icon: "link",
    title: "Fits how you work",
    description: "Leads flow into the CRM you already use.",
  },
  {
    icon: "eye",
    title: "Techs see what they earn",
    description: "Techs track their leads and incentives in the app.",
  },
  {
    icon: "trophy",
    title: "Campaigns that motivate",
    description: "Contests and campaigns keep the team engaged.",
  },
  {
    icon: "team",
    title: "Never on your own",
    description: "Your Dream Customer Success Manager plans with you every month.",
  },
];

const icons = {
  clock: <><circle cx="12" cy="12" r="8.5" /><path d="M12 7v5l3 2" /></>,
  bolt: <path d="m13 2-8 12h6l-1 8 9-13h-6z" />,
  link: <><path d="m9.5 14.5 5-5" /><path d="M7.5 16.5h-1a4 4 0 0 1 0-8h4" /><path d="M16.5 7.5h1a4 4 0 0 1 0 8h-4" /></>,
  eye: <><path d="M2.5 12s3.2-5 9.5-5 9.5 5 9.5 5-3.2 5-9.5 5-9.5-5-9.5-5Z" /><circle cx="12" cy="12" r="2" /></>,
  trophy: <><path d="M8 21h8m-4-4v4M7 4h10v5a5 5 0 0 1-10 0z" /><path d="M7 6H4v2a4 4 0 0 0 4 4m9-6h3v2a4 4 0 0 1-4 4" /></>,
  team: <><circle cx="9" cy="8" r="3" /><path d="M3 20v-1a6 6 0 0 1 12 0v1zm13-9a3 3 0 1 0-1-5.8M18 14a5 5 0 0 1 3 5v1h-3" /></>,
};

function StoryQuote({ children, author = "Kerry Martin" }) {
  return (
    <blockquote className="peachtree-quote">
      <p>{children}</p>
      <cite>{author}</cite>
    </blockquote>
  );
}

export default function PeachtreeCustomerStory() {
  return (
    <div className="peachtree-story">
      <PageMetadata
        title="Peachtree Pest Control customer story: $1M+ in sales from technician leads | Dream"
        description="Peachtree Pest Control's technicians won 600 leads worth over $1 million in 2026 with LeadNow. Kerry Martin explains how they did it."
        robots="index, follow"
        canonical="https://dreamservicesoftware.com/customer-stories/peachtree-pest-control/"
        openGraphType="article"
      />

      <header className="peachtree-story__hero">
        <div className="container">
          <p className="peachtree-story__eyebrow">Customer Story</p>
          <h1>
            How Peachtree Pest Control
            <br />
            turned tech leads into
            <br />
            <span>$1M+ in sales</span>
          </h1>
        </div>
      </header>

      <div className="peachtree-story__content">
        <section className="peachtree-story__summary" aria-label="Peachtree results">
          <div className="peachtree-story__stats">
            <div><strong>600</strong><span>won leads in 2026</span></div>
            <div><strong>$1M+</strong><span>in sales from those leads</span></div>
            <div><strong>100+</strong><span>opportunities a month</span></div>
          </div>

          <div className="peachtree-story__testimonial">
            <ImageSlot
              name="peachtree-customer-photo"
              label="Add customer photo"
              alt="Kerry Martin, Vice President of Business Development at Peachtree Pest Control"
              className="peachtree-story__portrait"
            />
            <div>
              <blockquote>
                “At Peachtree Pest Control, our Service Professionals love LeadNow. We can prove
                that with 600 won leads for over $1 million dollars in 2026.”
              </blockquote>
              <p><strong>Kerry Martin</strong><span>Vice President of Business Development</span></p>
            </div>
          </div>

          <dl className="peachtree-story__details">
            <div><dt>Company</dt><dd>Peachtree Pest Control, an Anticimex company</dd></div>
            <div><dt>Service Area</dt><dd>Georgia and North Carolina, since 1976</dd></div>
            <div><dt>LeadNow Customer</dt><dd>Since 2018</dd></div>
            <div><dt>Runs Alongside</dt><dd>PestPac</dd></div>
          </dl>
        </section>

        <section className="peachtree-story__section" aria-labelledby="peachtree-challenge-title">
          <p className="peachtree-story__eyebrow peachtree-story__eyebrow--light">The Challenge</p>
          <h2 id="peachtree-challenge-title">Leads were getting lost between the tech and the sales team</h2>
          <p className="peachtree-story__body">
            Peachtree’s technicians are on customers’ properties every day, on visits the customer
            is already paying for, and they spot work nobody has asked for yet. Kerry Martin named
            two problems that kept those leads from turning into sales.
          </p>
          <div className="peachtree-story__challenge-grid">
            <article>
              <h3>Most technicians aren’t salespeople</h3>
              <p>Only a few of Peachtree’s technicians were interested in sales.</p>
            </article>
            <article>
              <h3>Leads disappeared</h3>
              <p>Kerry: “Technicians would send in leads and there was no reliable way to track the lead through the sales process.”</p>
            </article>
          </div>
        </section>

        <section className="peachtree-story__section peachtree-story__section--changed" aria-labelledby="peachtree-changed-title">
          <p className="peachtree-story__eyebrow peachtree-story__eyebrow--light">What Changed</p>
          <h2 id="peachtree-changed-title">With LeadNow, techs ask one question and the sales team does the rest</h2>
          <StoryQuote>
            “It enabled shy techs to simply ask, ‘Can I have someone give you a quote?’ Then throw it in the app and leave the sales to the sales team.”
          </StoryQuote>
          <p className="peachtree-story__body">
            Techs log the lead in LeadNow in seconds, with photos. Peachtree uses LeadNow alongside
            their existing system, which in this case is PestPac, so the office can follow each
            lead to the end. Techs check the app to see whether their lead was scheduled, sold or lost.
          </p>
          <p className="peachtree-story__body">
            See <Link to="/leadnow">how LeadNow works</Link>, from the app to the office portal.
          </p>
          <StoryQuote>
            “At Peachtree we celebrate LeadNow wins and train our techs regularly on the benefits.”
          </StoryQuote>
          <p className="peachtree-story__body">
            Each month Peachtree also reviews a report with their Customer Success Manager to see
            which branches are leading.
          </p>
          <div className="peachtree-story__return">
            <div><strong>90x+</strong><span>return in 2026</span></div>
            <div>
              <h3>The return</h3>
              <p>In 2026, LeadNow has brought Peachtree over $1M in sales, making it one of their most effective sales channels.</p>
              <p>“LeadNow produces over 100 opportunities per month and we average over $80K monthly in sales from those leads.” Kerry Martin</p>
            </div>
          </div>
        </section>

        <section className="peachtree-story__section peachtree-story__section--reasons" aria-labelledby="peachtree-reasons-title">
          <h2 id="peachtree-reasons-title">Why pest control companies choose LeadNow</h2>
          <div className="peachtree-story__reasons">
            {reasons.map(({ icon, title, description }) => (
              <article key={title}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  {icons[icon]}
                </svg>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
          <StoryQuote>
            “The DREAM team is quick to help if we have any issues and the program is very affordable.”
          </StoryQuote>
        </section>
      </div>

      <section className="peachtree-story__reading" aria-labelledby="peachtree-reading-title">
        <div className="container">
          <h2 id="peachtree-reading-title">Keep reading</h2>
          <div>
            <Link to="/testimonial"><strong>More customer stories</strong><span>What operators running Dream say.</span></Link>
            <Link to="/leadnow"><strong>LeadNow</strong><span>The app Peachtree’s techs use to send leads.</span></Link>
            <a href="https://dreamservicesoftware.com/leadnow/use-cases/"><strong>LeadNow use cases</strong><span>Leads techs find on visits, and how the office handles them.</span></a>
          </div>
        </div>
      </section>

      <section className="peachtree-story__cta">
        <div className="container">
          <h2>See what your technicians are<br /> leaving on the table</h2>
          <p>Book a 30-minute demo and see how many qualified leads your techs could be sending you every month.</p>
          <Link className="btn btn-primary btn-arrow" to="/contact">Book a 30-minute demo</Link>
        </div>
      </section>
    </div>
  );
}
