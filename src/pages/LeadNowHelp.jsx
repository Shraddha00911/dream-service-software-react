import { Link } from "react-router-dom";
import PageMetadata from "../components/PageMetadata.jsx";

const contents = [
  ["dashboard", "Dashboard"],
  ["manage-leads", "Manage leads"],
  ["configuration", "Configuration"],
  ["company-settings", "Company settings"],
  ["faq", "FAQs"],
];

const dashboardTiles = [
  ["Total Leads", "everything captured in the period."],
  ["New Leads", "just arrived, nobody has worked them yet."],
  ["Open Leads", "at First Attempt or Second Attempt."],
  ["Pending", "at Scheduled On FI."],
  [
    "Complete",
    "closed out as Invalid, Not Reached, Not Interested, Scheduled, Completed Proposed or Sold.",
  ],
];

const faqItems = [
  {
    question: "Why don't my status changes save?",
    answer:
      "Status and Sub Status only take effect when you click Update Lead. There's no other status control on the profile.",
  },
  {
    question: "Which date does the date range filter on?",
    answer: "The submitted date, meaning when the technician logged the lead.",
  },
  {
    question: "Do we have to use the urgency field?",
    answer: "No. Set a default urgency in App Settings and every new lead starts there.",
  },
  {
    question: "Can we change what statuses are called?",
    answer: "Not from these screens. If a status doesn't match how you work, tell us.",
  },
  {
    question: "Why don't photos show for some leads?",
    beforeLink:
      "Photos stay with the version of the app they were submitted from. If your team is part way through the switch to the new app, see the ",
    linkText: "switch guide",
    href: "https://cf-pages-portal.pages.dev/leadnow-switch",
    afterLink: ".",
  },
  {
    question: "Can a technician open a lead they submitted?",
    answer:
      "Yes, in My LeadNow. They can open a lead and see its status, their description, their photos and their voice note.",
  },
  {
    question: "How do we add someone new?",
    answer:
      "Configuration, then Manage Users, then Add Employee. Set up the branch first, because they get assigned to one.",
  },
  {
    question: "Who do we contact for something not covered here?",
    beforeLink: "Send us a note through the ",
    linkText: "contact page",
    href: "https://dreamservicesoftware.com/contact/",
    afterLink: ".",
  },
];

const leadNowHelpUrl = "https://dreamservicesoftware.com/leadnow/help/";
const leadNowHelpStructuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      name: "Dream Service Software",
      url: "https://dreamservicesoftware.com",
      description: "Operator-built CRM and ERP for pest control. Privately owned, 14 years.",
      foundingDate: "2012",
    },
    {
      "@type": "FAQPage",
      mainEntity: faqItems.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer ?? `${item.beforeLink}${item.linkText}${item.afterLink}`,
        },
      })),
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Dream Service Software",
          item: "https://dreamservicesoftware.com",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "LeadNow",
          item: "https://dreamservicesoftware.com/leadnow/",
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Help",
          item: leadNowHelpUrl,
        },
      ],
    },
  ],
};

const moreOnLeadNow = [
  {
    title: "How LeadNow works",
    description: "The app, the office portal and reports.",
    href: "/leadnow-learn-more/",
  },
  {
    title: "Use cases",
    description: "How teams handle leads found in the field.",
    href: "/leadnow/use-cases/",
  },
  {
    title: "Switch to the new app",
    description: "Moving your team over.",
    href: "/leadnow/switch/",
  },
  {
    title: "Help guide",
    description: "Every screen in the office portal.",
    href: "/leadnow/help/",
  },
];

function HelpSection({ id, title, children }) {
  return (
    <section className="leadnow-help__section" id={id}>
      <h2>{title}</h2>
      {children}
    </section>
  );
}

function HelpTopic({ title, children }) {
  return (
    <div className="leadnow-help__topic">
      <h3>{title}</h3>
      {children}
    </div>
  );
}

export default function LeadNowHelp() {
  return (
    <div className="leadnow-help">
      <PageMetadata
        title="LeadNow help guide | Dashboard, leads, configuration and settings | Dream Service Software"
        description="How to use the LeadNow portal: the dashboard and its numbers, working a lead list, setting up branches and users, zip routing, and company-wide settings."
        canonical={leadNowHelpUrl}
        robots="index, follow"
        openGraphType="website"
        structuredData={leadNowHelpStructuredData}
        structuredDataId="leadnow-help-jsonld"
      />

      <div className="leadnow-help__title">
        <h1>LeadNow help guide</h1>
      </div>

      <div className="leadnow-help__layout">
        <nav className="leadnow-help__contents" aria-label="Help guide contents">
          <p>Contents</p>
          <ol>
            {contents.map(([id, title]) => (
              <li key={id}>
                <a href={`#${id}`}>{title}</a>
              </li>
            ))}
          </ol>
        </nav>

        <article className="leadnow-help__body">
          <HelpSection id="dashboard" title="Dashboard">
            <p>
              The first page you see after logging in. It shows how many leads are coming in, how
              many are still open, and who&apos;s handling them.
            </p>

            <HelpTopic title="Dates">
              <p>
                From Date and To Date set the range for everything on the page. Change them and
                click Search to update every number and chart.
              </p>
              <p>
                You don&apos;t have to set the dates every visit. In Settings you can choose a
                number of days, and the dashboard opens on that range. The note under the date fields
                shows it, for example &quot;Based on Settings: Dashboard Leads Before = 60 days&quot;.
              </p>
              <p>
                Settings, then App Settings, then Dashboard Dates. Enter the number of days and save.
              </p>
            </HelpTopic>

            <HelpTopic title="The five tiles">
              <p>Five colored tiles break your leads down by status for whatever range is set above.</p>
              <ul>
                {dashboardTiles.map(([title, description]) => (
                  <li key={title}>
                    <strong>{title}:</strong> {description}
                  </li>
                ))}
              </ul>
              <p>
                They follow the date filter, so you can compare one period against another.
              </p>
            </HelpTopic>

            <HelpTopic title="Service leads chart">
              <p>
                The same numbers as the tiles, drawn as proportions, so you can see how many leads
                are stuck in Pending.
              </p>
            </HelpTopic>

            <HelpTopic title="Notifications">
              <p>
                Shows the number of new leads this month. Below it are the follow-ups due today,
                with each lead&apos;s status.
              </p>
            </HelpTopic>

            <HelpTopic title="Leads by rep">
              <p>
                How many leads each rep has. Leads are assigned by the zip routing rules under
                Configuration.
              </p>
            </HelpTopic>

            <HelpTopic title="Monthly report and recent leads">
              <p>
                New leads against completed leads, month by month for the last 12 months, and the 8
                most recent leads. If reps don&apos;t update statuses, the chart undercounts
                completed leads.
              </p>
            </HelpTopic>
          </HelpSection>

          <HelpSection id="manage-leads" title="Manage leads">
            <p>This is where you work leads: find one, filter by status, or export the list.</p>

            <HelpTopic title="Status tiles and sub-statuses">
              <p>The same status tiles appear here with counts, and three of them open up.</p>
              <ul>
                <li>Open Lead: First Attempt, Second Attempt</li>
                <li>Pending Lead: Scheduled On FI</li>
                <li>
                  Complete: Invalid, Not Reached, Not Interested, Scheduled, Completed Proposed,
                  Sold
                </li>
              </ul>
              <p>Click a tile to filter the table. A sub-status inside the tile narrows it further.</p>
            </HelpTopic>

            <HelpTopic title="Search, refresh and export">
              <p>
                Search by name, account number, service or zip, and set a date range with From and
                To or the This month shortcut. Click Search to apply both together.
              </p>
              <p>
                Refresh pulls the latest data without reloading the page. Export downloads either
                everything or just the filtered list.
              </p>
            </HelpTopic>

            <HelpTopic title="Adding a lead by hand">
              <p>Submit Lead adds one manually, for a lead that came in by phone or in person.</p>
            </HelpTopic>

            <HelpTopic title="The lead profile">
              <p>
                Two ways in: View Lead on any row, or Submit Lead for a new one. Both open the same
                screen. Under the name you get the Lead ID, Status, Sub Status and Account number.
              </p>
              <p>
                Send Mail emails the customer. Back returns you to the filtered list. Update Lead
                saves changes made anywhere on the page, and it&apos;s the only way to change a
                status: editing Status or Sub Status does nothing until you click it.
              </p>
            </HelpTopic>

            <HelpTopic title="What the profile holds">
              <ul>
                <li>
                  Customer and submission information: contact details and the full mailing
                  address, all editable, plus the original request.
                </li>
                <li>
                  Service detail: the tech&apos;s original submission, locked. Only Assigned To can
                  be changed.
                </li>
                <li>Integrated System</li>
                <li>Attachments: the photos and audio the technician captured on site.</li>
                <li>
                  Office notes: each note tagged Office, Integration or Field, with the rep,
                  follow-up date and amount.
                </li>
                <li>
                  Associated leads: other leads submitted for the same customer at the same time.
                </li>
              </ul>
              <p>
                The zip in the address decides which rep gets the lead. If it&apos;s missing, call
                the tech who sent it.
              </p>
            </HelpTopic>
          </HelpSection>

          <HelpSection id="configuration" title="Configuration">
            <p>Set up branches, users, customers, services, zip routing and email templates here.</p>

            <HelpTopic title="Branches">
              <p>
                Use branches if you operate from more than one location. Every user and lead
                belongs to a branch, and reports can be split by branch.
              </p>
              <p>
                Add Branch, type a name, save. The list shows every branch with its status and edit
                or delete actions, plus a search box once it gets long.
              </p>
              <p>
                Set branches up first. Each one becomes an option in the Branch dropdown on a
                user&apos;s profile.
              </p>
            </HelpTopic>

            <HelpTopic title="Manage users">
              <p>
                Your own team&apos;s roster: admins, sales reps, technicians and any other role.
                Search by name or email, filter by status, and set how many rows load at once.
              </p>
              <p>
                Export downloads the list. Import CSV adds users from a file. Add Employee adds
                one person. Edit opens the same form, prefilled.
              </p>
            </HelpTopic>

            <HelpTopic title="Adding or editing someone">
              <ul>
                <li>
                  General information: name, role, branch, assigned manager, email, account number,
                  phone numbers, an external CRM ID if you use one, and active or inactive status.
                </li>
                <li>Address information: the usual address fields.</li>
                <li>
                  Login information: the username and password the person signs in with.
                </li>
              </ul>
              <p>
                Roles are picked from a predefined list. You can assign roles, but you can&apos;t
                create or edit them here.
              </p>
            </HelpTopic>

            <HelpTopic title="Customers and services">
              <p>
                Manage Customers holds the customer records leads attach to. A new lead for an
                existing customer stacks under their account instead of creating a duplicate.
                Manage Services holds the service types a technician can pick, each tagged
                Residential or Commercial if you want, and a retired service keeps its history.
              </p>
            </HelpTopic>

            <HelpTopic title="Zip routing">
              <p>
                Zip routing decides which rep gets a lead. Assign zip codes to each rep, and leads
                from those areas are assigned automatically.
              </p>
              <p>
                This is what drives Leads by Rep on the dashboard, and the Assigned To on a lead
                profile.
              </p>
            </HelpTopic>

            <HelpTopic title="Email templates">
              <p>
                The automatic emails LeadNow sends, such as the one telling a rep a lead has been
                assigned to them.
              </p>
              <p>
                Every event has its own editable template. Pick the event, write the subject and
                body, then click the available variables to drop placeholders in: first name, last
                name, email, role, service type, zip code, lead ID, sale amount, company name,
                activation link. Each is swapped for the real value when the email sends. One
                template covers every lead.
              </p>
            </HelpTopic>
          </HelpSection>

          <HelpSection id="company-settings" title="Company settings">
            <p>
              Company-wide settings: your company profile, and the switches that control how the
              app works for everyone.
            </p>

            <HelpTopic title="Company information">
              <p>
                Company name, slogan, logo (PNG, JPG or SVG, shown in the sidebar and the mobile
                app), phone, website, email and billing email. Save Profile to store it.
              </p>
            </HelpTopic>

            <HelpTopic title="Company key">
              <p>
                This is your account&apos;s unique identifier. The mobile app and any integrations
                use it to find your account. It isn&apos;t a password. Click Check to confirm it&apos;s
                available, then Save Key.
              </p>
            </HelpTopic>

            <HelpTopic title="Administrator and profile settings">
              <p>
                The main admin&apos;s own account: name, phone number and password. It&apos;s one
                person&apos;s login, separate from the Manage Users list. Address Information here
                is your office address.
              </p>
            </HelpTopic>

            <HelpTopic title="App settings">
              <p>Switches that control the mobile app for every technician and rep.</p>
              <ul>
                <li>
                  Enable Comment: technicians can add a comment on a lead from the app.
                </li>
                <li>Enable ZipCode: shows a zip code field in the app.</li>
                <li>Enable Customer Detail: shows customer details in the app.</li>
                <li>
                  Self Assign: a lead submitted from the app is assigned to whoever submitted it,
                  instead of going through normal routing.
                </li>
                <li>IS Address: whether the address field appears at all.</li>
                <li>Assign Team Lead: allows a team lead to be assigned to a specific lead.</li>
                <li>
                  Overwrite Customer Detail: lets a new lead update an existing customer&apos;s
                  saved details instead of leaving the record untouched.
                </li>
                <li>Enable Employee Type: turns on employee-type classification.</li>
                <li>IS Email Required: makes email a required field.</li>
              </ul>
              <p>
                Below those, you set which option is preselected when someone starts a new lead
                (Existing Customer, New Customer or Default) and the default urgency (Cold, Warm,
                Hot or Urgent). Email Bcc adds one address as a blind copy on every outgoing email,
                for example a shared inbox.
              </p>
            </HelpTopic>

            <HelpTopic title="Dashboard dates">
              <p>
                The number of days the dashboard opens on. Set it here and save.
              </p>
            </HelpTopic>
          </HelpSection>

          <HelpSection id="faq" title="Frequently asked questions">
            <div className="leadnow-help__faq">
              {faqItems.map((item) => (
                <details className="leadnow-help__faq-item" key={item.question}>
                  <summary>{item.question}</summary>
                  <div className="leadnow-help__faq-answer">
                    {item.answer ?? (
                      <>
                        {item.beforeLink}
                        <a href={item.href}>{item.linkText}</a>
                        {item.afterLink}
                      </>
                    )}
                  </div>
                </details>
              ))}
            </div>
          </HelpSection>
        </article>
      </div>

      <section className="leadnow-help__more">
        <div className="leadnow-help__more-inner">
          <h2>More on LeadNow</h2>
          <div className="leadnow-help__more-grid">
            {moreOnLeadNow.map(({ title, description, href }) => (
              <a className="leadnow-help__more-card" key={title} href={href}>
                <h3>{title}</h3>
                <p>{description}</p>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="leadnow-help__cta">
        <h2>Contact us to learn more about LeadNow</h2>
        <Link to="/contact">Get in touch</Link>
      </section>
    </div>
  );
}
