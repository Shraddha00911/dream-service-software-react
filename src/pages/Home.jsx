import { Link } from "react-router-dom";
import {
  trusted, oldTools, painStats, arcSteps, layers, personas,
  storyStats, arcFeatures, products, testimonials,
} from "../data/siteData.js";
import ImageSlot from "../components/ImageSlot.jsx";
import PageMetadata from "../components/PageMetadata.jsx";

function TrustedRow({ title }) {
  const logos = trusted.map(([name, label]) => (
    <li key={name}>
      <ImageSlot name={name} label={label} alt={label} />
    </li>
  ));

  return (
    <div className="trusted">
      <h6>{title}</h6>
      <div className="trusted-marquee">
        <div className="trusted-track">
          <ul aria-label={title}>{logos}</ul>
          <ul aria-hidden="true">{logos}</ul>
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <>
      <PageMetadata
        title="Home - Pest Control CRM Software | Pest Management Software - Dream Service Software"
        openGraphDescription="The AI-based CRM and ERP for pest control. Run the whole customer arc from handraiser to advocacy on one platform. AI handles the handoffs. Pest-native modules handle the work.  Show me how Dream helps my operation Trusted by leaders in pest control Most pest control softwares are patched together with duct tape. At every… Continue reading Home"
        canonical="https://dreamservicesoftware.com/"
        openGraphType="website"
        modifiedTime="2026-10-27T15:16:10+00:00"
        openGraphImage="https://dreamservicesoftware.com/wp-content/uploads/2026/06/ABC_logo-300x139.png"
        siteVerification="Ta9fZeMt2vMblz0CtqZYRkUg8tNBKtmFi98vNNyN2f0"
      />
      {/* HERO */}
      <section className="hero">
        <div className="container center hero-content">
          <h1>The AI-based CRM and<br/> ERP for pest control.</h1>
          <p className="lead">
            Run the whole customer arc from handraiser to advocacy on one platform.
            <br />
            AI handles the handoffs. Pest-native modules handle the work.
          </p>
          <Link className="btn btn-primary btn-lg btn-arrow" to="/contact">Show me how Dream helps my operation</Link>
        </div>
      </section>
      <section className="trusted-band" aria-label="Client logos">
        <div className="container">
          <TrustedRow title="Trusted by leaders in pest control" />
        </div>
      </section>

      {/* PROBLEM */}
      <section className="section problem">
        <div className="container">
          <div className="problem-intro center">
            <h2 className="h2">Most pest control softwares are patched together with duct tape.</h2>
            <p className="lead">At every handoff customers are lost and revenue suffers.</p>
          </div>

          <div className="problem-layout">
            <div className="old-way">
              <span className="badge badge-red">✕ THE OLD WAY</span>
              <h3>Seven tools.<br />Zero visibility.</h3>
              <p>
                CRM in one tool, ERP in another, scheduling in a third, dispatch in a fourth. QuickBooks for the books.
                A spreadsheet your office manager wrote in 2019. A paper compliance binder on the back-office floor.
              </p>
              <div className="chips">
                {oldTools.map((t) => (
                  <span className="chip chip-red" key={t}>✕ <span>{t}</span></span>
                ))}
              </div>
            </div>

            <div className="problem-stats">
              {painStats.map((s) => (
                <div className="stat-card" key={s.label}>
                  <ImageSlot name={s.img} alt={s.label} />
                  <span className="badge">{s.label}</span>
                  <h2>{s.value}</h2>
                  <p>{s.text}</p>
                  <small>{s.foot}</small>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* DREAM WAY */}
      <section className="section bg-soft">
        <div className="container two-col">
           <div>
            <ImageSlot name="platform-chart" alt="Dream platform overview" />
          </div>
          <div>
            <span className="eyebrow">The Dream Way</span>
            <h2 className="h2">One platform. Every handoff, handled.</h2>
            <p className="lead">
              The solution is Dream, one platform for the whole customer arc: handraiser → close → schedule → service →
              advocacy. All in one place.
            </p>
            <ul className="steps">
              {arcSteps.map(([a, b]) => (
                <li key={a}><strong>{a}</strong> — {b}</li>
              ))}
            </ul>
          </div>
         
        </div>
      </section>

      {/* THREE LAYERS */}
      <section className="section solution">
        <div className="container solution-content">
          <span className="eyebrow">The Solution</span>
          <h2 className="h2">Record. Intelligence.<br />Action. All in one platform.</h2>
          <p className="lead">
            Dream is the only platform built to run all three inside the same system, so the automation and the data live
            together.
          </p>
          <div className="grid-3 text-left">
            {layers.map(([n, t, d]) => (
              <div className="card" key={n}>
                <span className="num">{n}</span>
                <h3>{t}</h3>
                <p>{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PERSONAS */}
      <section className="section personas">
        <div className="container personas-content">
          <div className="personas-intro">
            <h2 className="h2">Purpose built for scaling pest control companies.</h2>
            <p className="lead">
              Dream is for the CEO who's watched revenue leak across the customer arc for too long. For the VP of Sales who
              knows the first call is the close. For the Office Manager whose CSRs are tab-switching between four systems
              by 9 AM.
            </p>
            <p className="personas-promise">Growth leaders who care about the trade and their customers.</p>
          </div>
          <div className="personas-grid">
            {personas.map(([role, kpi, text]) => (
              <div className="persona-card" key={role}>
                <h3>{role}</h3>
                <div className="persona-detail">
                  <div className="persona-kpi">
                    <span className="badge">KPIS</span>
                    <p className="kpi">{kpi}</p>
                  </div>
                  <p className="persona-description">{text}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="personas-action">
            <Link className="btn btn-primary btn-arrow" to="/contact">Book a Demo</Link>
          </div>
        </div>
      </section>

      {/* STORY */}
      <section className="section story">
        <div className="container two-col story-content">
          <div className="story-copy">
            <h2 className="h2">Built inside a real pest control operation.</h2>
            <p>
              Dream was built in deep collaboration with pest control operators like ABC Home and Commercial by truly
              understanding the workflows that drive the business. Founded in 2012 for field reps, automated pricing,
              agreements and payments on the spot — that's what operators told us they needed. The platform grew from
              there, one workflow at a time.
            </p>
            <p>
              Fourteen years later we're trusted by over 1,500 other operators. Same founder, still privately owned.
            </p>
            <p className="story-callout">
              If you're closing WDO inspections on paper and your compliance binder lives on some desk, yeah, we know that
              operation. We built the thing that fixes it.
            </p>
          </div>
          <div className="story-stats">
            {storyStats.map(([n, l]) => (
              <div key={l}>
                <strong>{n}</strong>
                <span>{l}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ARC FEATURES */}
      <section className="section customer-arc">
        <div className="container center customer-arc-content">
          <h2 className="h2">The whole customer arc on one platform.</h2>
          <p className="customer-arc-path">handraiser → close → schedule → service → advocacy</p>
          <p className="customer-arc-intro">CRM and ERP together with AI handling the manual workflows at every handoff:</p>
          <div className="customer-arc-list">
            {arcFeatures.map(([t, s]) => (
              <div className="customer-arc-item" key={t}>
                <span className="customer-arc-check" aria-hidden="true">✓</span>
                <div>
                  <h3>{t}</h3>
                  <p>{s}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRODUCTS */}
      <section className="section products-section">
        <div className="container products-content">
          <span className="eyebrow">The Products</span>
          <h2 className="h2">Three products. <span>One platform.</span></h2>
          <p className="lead">
            Start with CRM, ERP, or the full stack. Add Dream Pulse to close the loop from sale to advocacy — all in one
            platform.
          </p>
          <div className="products-grid">
            {products.map((p) => (
              <div className="card product" key={p.name}>
                <div className="product-tag">
                  <span className="product-tag-icon" aria-hidden="true">➜</span>
                  <span className="badge">{p.tag}</span>
                </div>
                <h3 className="product-name">{p.name}</h3>
                <p className="product-headline">{p.headline}</p>
                <p className="product-description">{p.desc}</p>
                <ul className="check">
                  {p.items.map((i) => (
                    <li key={i}>{i}</li>
                  ))}
                </ul>
                <Link className="product-link" to={p.to}>{p.cta}</Link>
              </div>
            ))}
          </div>

          <div className="callouts products-callouts text-left">
            <div className="trade-modules">
              <h4>Pest-native modules built for the trade.</h4>
              <p>
                WDO inspections that file in state-ready format, especially efficient in complex compliance states like
                California. E-Logbook compliance that doesn't live in a spreadsheet. Commercial flow that knows the
                difference between a quarterly contract and a one-off rodent job. Door-to-door that knows the difference
                between a no-soliciting sign and a real lead. Termite quoting that prices off linear footage, the way the
                operator actually sells it.
              </p>
              <p>We built these modules to run a real pest control operation.</p>
            </div>
            <div className="proposal-callout">
              <h4>10% more closes from the proposals you're already sending.</h4>
              <p>
                Most pest control teams send a proposal and wait for the lead to call back. Dream runs an automated 7-15
                touch sequence after every proposal: emails, SMS, follow-ups, scheduled drop-offs that lifts close rate by
                8-10%.
              </p>
              <p className="proposal-revenue">
                For a $10M operator with $3M of annual pipeline, that's roughly $250K to $300K in recovered revenue every
                year.
              </p>
              <Link className="proposal-link" to="/contact">See how it works <span aria-hidden="true">→</span></Link>
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="section testimonials-section">
        <div className="container">
          <div className="eyebrow">What operators say</div>
          <h2 className="h2">Trusted by industry leaders.</h2>
          <div className="testimonials-grid">
            {testimonials.map((t) => (
              <div className="card testimonial" key={t.name + t.initial}>
                <span className="quote-mark">“</span>
                <p>{t.quote}</p>
                <div className="person">
                  <span className="avatar">{t.initial}</span>
                  <div>
                    <h4>{t.name}</h4>
                    <small>{t.company}</small>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta">
        <div className="container center">
          <span className="eyebrow eyebrow--light">Ready to Dream big?</span>
          <h2>Built for pest. Built by operators. See what it does for yours.</h2>
          <p>
            Operators who switch to Dream stop losing leads at handoffs, cut seven tools down to one, and see the
            difference inside 90 days. Your demo takes 30 minutes.
          </p>
          <div className="buttons-div">
          <Link className="btn btn-primary btn-arrow" to="/contact">Book a Demo</Link>
          <small>No commitment. No sales pressure.</small>
          </div>
        </div>
      </section>
    </>
  );
}
