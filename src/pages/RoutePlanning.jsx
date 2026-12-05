import { Link } from "react-router-dom";
import ImageSlot from "../components/ImageSlot.jsx";
import PageMetadata from "../components/PageMetadata.jsx";

const pageTitle = "Visual Route Manager | Pest Control Routing | Dream";
const pageDescription =
  "Visual Route Manager lets a manager cut routes on a map the way they cut territory. Best Fit tests a new job against every technician's week before you promise a date.";

const trustLogos = [
  ["trusted-1", "ABC Home & Commercial"],
  ["trusted-4", "Clark Pest Control"],
  ["trusted-3", "J.P. McCall"],
  ["trusted-5", "Big Blue Bug Solutions"],
];

const questions = [
  {
    question: "A customer books after the month is already planned. What happens?",
    answer:
      "Best Fit tests that job against every technician's week, reshuffles, and reports the added drive time for each option, so the booking is priced against the current plan rather than dropped on top of it.",
  },
  {
    question: "How large a run can the optimizer take?",
    answer:
      "It runs the whole month at once: eight hundred technicians at two hundred work orders each, a hundred and sixty thousand jobs.",
  },
  {
    question: "Can we still route by hand?",
    answer:
      "Yes. Schedule jobs manually or by minimum route optimization, and a manager can cut routes on the map directly.",
  },
  {
    question: "Does a route change reach the technician?",
    answer: "Yes. Route changes reflect in the technician's mobile app.",
  },
  {
    question: "Can we see whether the route was actually followed?",
    answer:
      "Yes. You can see how the technician completed assigned jobs against the suggested route.",
  },
  {
    question: "Who works in the calendar view?",
    answer: (
      <>
        That is the <Link to="/dispatching-and-scheduling-software">dispatch board</Link>, where a
        customer service rep looks a customer up and moves them.
      </>
    ),
  },
];

export default function RoutePlanning() {
  return (
    <div className="route-planning-page">
      <PageMetadata
        title={pageTitle}
        description={pageDescription}
        canonical="https://dreamservicesoftware.com/route-planning-and-optimization-software/"
        modifiedTime="2026-09-02T06:39:58+00:00"
        openGraphDescription={pageDescription}
        openGraphImage="https://dreamservicesoftware.com/wp-content/uploads/2026/08/route-768x571.png"
        twitterReadingTime="7 minutes"
        siteVerification="Ta9fZeMt2vMblz0CtqZYRkUg8tNBKtmFi98vNNyN2f0"
      />

      <section className="route-hero">
        <div className="container">
          <h1>Visual Route Manager: cut routes on the map and fit the new job into the week</h1>
          <p>
            Plan the fastest routes and save hours each day. Dream tests a new customer against
            every technician&apos;s week before you promise a date, runs the whole month in bulk for
            least drive time, and lets a manager cut routes on a map the way they cut territory.
          </p>
          <Link className="btn btn-primary btn-arrow" to="/contact">
            Show me how Dream helps my operation
          </Link>
        </div>
      </section>

      <section className="route-shot">
        <div className="container">
          <figure>
            <ImageSlot
              name="route-planning-day"
              alt="A technician's daily route sequenced on a map with numbered stops"
            />
            <figcaption>
              One day&apos;s route, sequenced on the map. Every stop numbered in the order it will be
              driven.
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="route-story route-story--soft">
        <div className="container">
          <div className="route-story__copy">
            <p className="route-eyebrow">What a route plan is up against</p>
            <h2>A route plan survives until the first customer calls</h2>
            <p>
              Route planning has to weigh vehicle capacity constraints, travel time and
              transportation costs, and scheduling has to weigh workloads and workforce
              availability. Getting that right by hand takes a planner most of a day.
            </p>
            <p>
              Then the month starts. Someone books, someone cancels, a technician calls in sick, a
              branch shifts. Every one of those changes what the plan costs, and most offices find
              out afterwards.
            </p>
          </div>
        </div>
      </section>

      <section className="route-story route-story--white">
        <div className="container">
          <div className="route-story__copy">
            <p className="route-eyebrow">How Dream handles it</p>
            <h2>Routing works off the same record that carries the sale and the invoice</h2>
            <p>
              Routing runs off the same customer record the sale was written on and the invoice
              will be posted against. It decides who goes where, and when.
            </p>
            <p className="route-story__emphasis">
              Nothing is re-keyed between the sale and the route.
            </p>
          </div>
        </div>
      </section>

      <section className="route-story route-story--soft">
        <div className="container">
          <div className="route-story__copy route-story__copy--narrow">
            <p className="route-eyebrow">Plan and price</p>
            <h2>Run the whole month at once, then price the next call against it</h2>
            <p>
              Route Optimizer takes the whole month in a single run. It handles eight hundred
              technicians at two hundred work orders each, a hundred and sixty thousand jobs,
              organized for least drive time while honoring every customer constraint.
            </p>
            <p>
              Then a customer calls and someone has to say where they go. Best Fit tests that job
              against every technician&apos;s week, reshuffles, and reports the added drive time for
              each option. Thirty minutes of manual work, done in about thirty seconds.
            </p>
            <p className="route-story__emphasis">
              The date you give the customer is a date the route has already been tested against,
              and the planner gets their afternoon back.
            </p>
          </div>
        </div>
      </section>

      <section className="route-story route-story--white">
        <div className="container">
          <div className="route-story__layout">
            <figure className="route-story__media">
              <ImageSlot
                name="route-planning-optimizer"
                alt="Visual route management screen showing scheduled jobs and route filters"
              />
            </figure>
            <div className="route-story__copy">
              <p className="route-eyebrow">Cut the map</p>
              <h2>Cut routes on a map the way you cut territory</h2>
              <p>
                Visual route management lets a manager draw routes directly on the map, read
                production value off them, and move people around when a branch shifts. Geo-fencing
                draws a virtual perimeter around a real geographic area, so a route boundary matches
                a boundary the business already recognizes.
              </p>
              <p>
                Schedule jobs manually or by minimum route optimization. The optimizer is there on
                every run without being mandatory on any of them, and quick changes to the route map
                take seconds.
              </p>
              <p className="route-story__emphasis">
                Your managers work in the boundaries they already argue about, using the language
                they already use.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="route-story route-story--soft">
        <div className="container">
          <div className="route-story__copy route-story__copy--narrow">
            <p className="route-eyebrow">See it all in one place</p>
            <h2>Every scheduled job in one place, on a list or on the map</h2>
            <p>
              The visual route map gives you three flows in one view: create project service
              setups, service orders and sales appointments without leaving it. An easy interface
              puts every scheduled job in one place, and you can view all of that data filtered to
              the project you searched for.
            </p>
            <p>
              You can see the same jobs on the map view with pins. Click a pin to open the job
              details, and reassign the job from the options on that same pin. A reassignment made
              on the map reflects in the technician&apos;s mobile app out on the route, and after the
              day closes you can see how the technician completed the assigned jobs against the
              suggested route.
            </p>
            <p className="route-story__emphasis">
              Everything scheduled sits in one screen, and you can hold the route you planned
              against the route that was driven.
            </p>
          </div>
        </div>
      </section>

      <section className="route-proof">
        <div className="container">
          <blockquote>
            <p>
              “Since implementing the software, we have improved our monthly route completion rate
              by 5 percentage points.”
            </p>
            <cite>John C., VP Office Operations, verified G2 review</cite>
          </blockquote>
          <div className="route-trust">
            <p className="route-eyebrow">Trusted by leaders across the industry</p>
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

      <section className="route-faq" aria-labelledby="route-faq-title">
        <div className="container">
          <h2 id="route-faq-title">Questions operations managers ask us</h2>
          <div className="route-faq__list">
            {questions.map(({ question, answer }, index) => (
              <details key={question} open={index === 0}>
                <summary>{question}</summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="route-cta">
        <div className="container">
          <p className="route-eyebrow">Route Planning</p>
          <h2>See what a new job costs the week before you promise a date</h2>
          <p>
            The whole month planned in one run, routes cut on the map, and the added drive time
            visible before anyone commits to a date.
          </p>
          <Link className="btn btn-primary btn-arrow" to="/contact">
            Book a Demo
          </Link>
        </div>
      </section>
    </div>
  );
}
