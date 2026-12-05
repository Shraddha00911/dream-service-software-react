import { Link } from "react-router-dom";
import ImageSlot from "../components/ImageSlot.jsx";
import PageMetadata from "../components/PageMetadata.jsx";

const pageTitle = "Pest Control Scheduling & Dispatch Software | Dream";
const pageDescription =
  "Pest control scheduling and dispatch on one board. Find the customer, drag the job onto another technician, and that technician gets an email or SMS about it.";

const trustLogos = [
  ["trusted-1", "ABC Home & Commercial"],
  ["trusted-4", "Clark Pest Control"],
  ["trusted-3", "J.P. McCall"],
  ["trusted-5", "Big Blue Bug Solutions"],
];

const questions = [
  {
    question: "What does the dispatch board help a customer service rep do?",
    answer:
      "Look up a customer on the calendar, move a job to an available technician, and settle the scheduling call while the customer is still on the phone.",
  },
  {
    question: "Can I assign and reassign work orders by drag and drop?",
    answer:
      "Yes. Pending work orders can be dragged onto available technicians, with assignment based on availability, skillset and job location.",
  },
  {
    question: "Can I lock a technician's schedule for an appointment?",
    answer:
      "Yes. Lock the technician's schedule so the assigned team member reaches the job site at the given time.",
  },
  {
    question: "How are technicians notified about assigned work?",
    answer:
      "Assigned jobs notify technicians by email or SMS, with the work order attached so they have the job details.",
  },
  {
    question: "Can I schedule across multiple branches or departments?",
    answer:
      "Yes. Filter technicians by branch or department, then schedule the job with an available team member.",
  },
  {
    question: "How does dispatch work with route optimization?",
    answer: (
      <>
        Dispatch is the hands-on board for the day in front of you.{" "}
        <Link to="/route-planning-and-optimization-software">Route optimization</Link> plans and
        reshapes work across the week and month. Both read the same schedule, so a change in one
        shows up in the other.
      </>
    ),
  },
];

export default function Dispatching() {
  return (
    <div className="dispatch-page">
      <PageMetadata
        title={pageTitle}
        description={pageDescription}
        canonical="https://dreamservicesoftware.com/dispatching-and-scheduling-software/"
        modifiedTime="2026-08-27T03:57:54+00:00"
        openGraphImage="https://dreamservicesoftware.com/wp-content/uploads/2026/08/VRM-Dispatch-Mockup-768x597.png"
        twitterReadingTime="7 minutes"
        siteVerification="Ta9fZeMt2vMblz0CtqZYRkUg8tNBKtmFi98vNNyN2f0"
      />

      <section className="route-hero">
        <div className="container">
          <h1>Pest control scheduling on one board: look the customer up, move them, done.</h1>
          <p>
            Dispatch is the calendar view inside Dream, and it is where a customer service rep
            works all day. Find the customer, drag the job onto another technician, and that
            technician gets an email or SMS about it.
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
              name="dispatch-board"
              alt="Dream dispatch board showing a week of color-coded work orders assigned to technicians"
            />
            <figcaption>
              A week on the board. Job status is color coded, and pending work orders drag onto an
              available technician.
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="route-story route-story--soft">
        <div className="container">
          <div className="route-story__copy">
            <p className="route-eyebrow">What the customer is doing meanwhile</p>
            <h2>Your customers want service today, and they are on the phone now</h2>
            <p>
              Somebody calls about their home or office and wants a technician today. What happens
              next decides how that call feels: a rep who can see the day and move a job, or a rep
              who promises to check and call back.
            </p>
            <p>
              Behind them a reassignment usually costs three phone calls. One to the office, one to
              the technician losing the job, one to the technician getting it. The customer waits
              through all three.
            </p>
          </div>
        </div>
      </section>

      <section className="route-story route-story--white">
        <div className="container">
          <div className="route-story__copy">
            <p className="route-eyebrow">How Dream handles it</p>
            <h2>The board reads the same schedule the technicians are working</h2>
            <p>
              Dispatch is one screen inside Dream, sitting alongside service setup, the technician
              mobile app and the back-office workflow. There is no separate scheduling system to
              reconcile, because the board is reading the live record.
            </p>
            <p>
              Managers get color codes based on the status of the job, so the day is readable at a
              glance rather than by interrogation.
            </p>
          </div>
        </div>
      </section>

      <section className="route-story route-story--soft">
        <div className="container">
          <div className="route-story__layout">
            <figure className="route-story__media">
              <ImageSlot
                name="dispatch-service-setup"
                alt="Dream service scheduling interface with customer work orders ready for dispatch"
              />
            </figure>
            <div className="route-story__copy">
              <p className="route-eyebrow">Before the board</p>
              <h2>Recurring service puts the jobs there without anyone keying them in</h2>
              <p>
                Frequency, cadence and customer preference become work orders. Recurring service
                generates them automatically. That is service setup, and it runs before dispatch
                has a thing to move.
              </p>
              <p>
                Each work order already carries what the technician will read: client address,
                time, duration, urgency and service rates. Nothing is retyped at the point of
                assignment.
              </p>
              <p>
                The board shows what service setup generated. Once a technician has the job, the
                chemicals, devices, stations and cages are handled in the mobile app.
              </p>
              <p className="route-story__emphasis">
                The calendar fills itself from the service program you already sold, so the board
                starts the week complete.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="route-story route-story--white">
        <div className="container">
          <div className="route-story__copy route-story__copy--narrow">
            <p className="route-eyebrow">Look them up, move them</p>
            <h2>Drag the pending work order onto an available technician</h2>
            <p>
              The call comes in and the customer is on the calendar. Drag and drop pending work
              orders onto your team and save time while you grow the business. Assignment goes on
              availability, skillset and job location, and you can pull up the nearest technician
              to a job site instead of guessing which truck is close.
            </p>
            <p>
              When a client wants service today, lock the technician&apos;s schedule so the assigned
              team member reaches the job site at the given time. Unassigned work orders can be
              sent out to any team member based on their schedule rather than sitting until
              someone notices.
            </p>
            <p className="route-story__emphasis">
              The rep settles it while the customer is still on the line, instead of promising to
              call back.
            </p>
          </div>
        </div>
      </section>

      <section className="route-story route-story--soft">
        <div className="container">
          <div className="route-story__copy route-story__copy--narrow">
            <p className="route-eyebrow">Tell the technician</p>
            <h2>Assigned jobs notify by email or SMS, with the work order attached</h2>
            <p>
              Nobody rings round the trucks to check the change went through. The technician gets
              the notification on assignment, opens the work order, and knows the address, the
              appointment length and how urgent it is before pulling out.
            </p>
            <p>
              Filter technicians by branch or department and schedule to an available team member
              in a few clicks, so a multi-branch operation does not turn into one enormous list.
            </p>
            <p className="route-story__emphasis">
              A change made on the board is a change the technician already knows about, and
              everyone&apos;s appointments stay organized without a round of phone calls.
            </p>
          </div>
        </div>
      </section>

      <section className="route-proof">
        <div className="container">
          <blockquote>
            <p>“Now we have 1 flow from the initial call to setting up service.”</p>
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

      <section className="route-faq" aria-labelledby="dispatch-faq-title">
        <div className="container">
          <h2 id="dispatch-faq-title">Questions dispatchers and service managers ask us</h2>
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
          <p className="route-eyebrow">Dispatch</p>
          <h2>See what your customer service reps could settle on the first call</h2>
          <p>
            One board carrying the day, the customer found and moved while they are still on the
            phone, and the technician notified without a round of calls.
          </p>
          <Link className="btn btn-primary btn-arrow" to="/contact">
            Book a Demo
          </Link>
        </div>
      </section>
    </div>
  );
}
