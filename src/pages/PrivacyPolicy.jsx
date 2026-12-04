import { Link } from "react-router-dom";
import PageMetadata from "../components/PageMetadata.jsx";

const pageUrl = "https://dreamservicesoftware.com/privacy-policy-dream-service-software/";
const policyDescription =
  "How Dream Service Software collects, uses, and protects information on dreamservicesoftware.com, and the privacy choices available to you.";

function PolicyList({ items }) {
  return (
    <ul>
      {items.map((item) => <li key={item}>{item}</li>)}
    </ul>
  );
}

export default function PrivacyPolicy() {
  return (
    <article className="privacy-page">
      <PageMetadata
        title="Privacy Policy - Pest Control CRM Software | Pest Management Software - Dream Service Software"
        description={policyDescription}
        canonical={pageUrl}
        modifiedTime="2026-07-30T06:29:21+00:00"
        openGraphDescription={policyDescription}
        openGraphType="article"
        twitterReadingTime="4 minutes"
        siteVerification="Ta9fZeMt2vMblz0CtqZYRkUg8tNBKtmFi98vNNyN2f0"
      />

      <section className="privacy-hero">
        <div className="container">
          <h1>Privacy Policy</h1>
          <Link className="btn btn-primary btn-arrow privacy-cta" to="/contact">
            Show me how Dream can help
          </Link>
        </div>
      </section>

      <section className="legal-content">
        <div className="container">
          <p>
            Dream Service Software (“Dream Service Software,” “we,” “us,” or “our”) operates the
            website dreamservicesoftware.com (the “Site”). This Privacy Policy explains what
            information we collect when you use the Site, how we use it, and the choices you have.
            This policy covers the Site only; your use of the Dream Service Software products is
            governed by the separate agreement between you and us.
          </p>

          <h2>Information we collect</h2>
          <p>
            <strong>Information you provide to us.</strong> When you fill out a contact form,
            request a demo, or otherwise communicate with us, we collect the information you submit
            — typically your name, business email, phone number, company name, and any message
            content.
          </p>
          <p>
            <strong>Information collected automatically.</strong> When you visit the Site, we and
            our analytics and advertising providers automatically collect certain technical
            information, including your IP address, device and browser type, operating system,
            referring/exit pages, pages viewed, and the dates/times of your visits. We collect this
            using cookies and similar technologies (see below).
          </p>

          <h2>Cookies and tracking technologies</h2>
          <p>
            We use cookies, pixels, and similar technologies to operate the Site, understand how
            it’s used, and measure and improve our marketing. These include:
          </p>
          <PolicyList
            items={[
              "Google Analytics 4 — website usage and audience measurement.",
              "Google Ads — conversion measurement and remarketing/advertising.",
              "Google Tag Manager — to manage the tags above.",
              "Meta (Facebook) Pixel — advertising measurement and remarketing.",
            ]}
          />
          <p>
            You can control cookies through your browser settings, and you can opt out of certain
            advertising cookies via{" "}
            <a href="https://adssettings.google.com" target="_blank" rel="noreferrer">Google Ads Settings</a>,{" "}
            <a href="https://www.facebook.com/adpreferences" target="_blank" rel="noreferrer">Meta ad preferences</a>,
            {" "}and industry tools such as{" "}
            <a href="https://optout.aboutads.info" target="_blank" rel="noreferrer">optout.aboutads.info</a>.
            {" "}You can opt out of Google Analytics via the{" "}
            <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noreferrer">
              Google Analytics opt-out browser add-on
            </a>.
          </p>

          <h2>How we use information</h2>
          <p>We use the information we collect to:</p>
          <PolicyList
            items={[
              "respond to your inquiries and demo requests and communicate with you;",
              "provide, operate, maintain, and improve the Site;",
              "measure and improve our marketing and advertising;",
              "detect, prevent, and address security issues, fraud, or abuse; and",
              "comply with legal obligations.",
            ]}
          />

          <h2>How we share information</h2>
          <p>We do not sell your personal information for money. We share information only as follows:</p>
          <PolicyList
            items={[
              "Service providers who perform services on our behalf (e.g., hosting, analytics, advertising, email/CRM), under obligations to protect it;",
              "Advertising and analytics partners (e.g., Google, Meta) as described above;",
              "Legal and safety reasons — to comply with law, enforce our terms, or protect the rights, safety, and property of Dream Service Software, our users, or others; and",
              "Business transfers — in connection with a merger, acquisition, or sale of assets.",
            ]}
          />
          <p>
            Note: some U.S. state privacy laws define “sale” or “sharing” broadly to include certain
            advertising cookie activity. Where those laws apply, you may opt out — see “Your
            privacy rights” below.
          </p>

          <h2>Third-party services</h2>
          <p>
            The Site relies on third-party services with their own privacy policies, including
            Google (<a href="https://policies.google.com/privacy" target="_blank" rel="noreferrer">policy</a>)
            {" "}and Meta (<a href="https://www.facebook.com/privacy/policy" target="_blank" rel="noreferrer">policy</a>).
            {" "}We encourage you to review them.
          </p>

          <h2>Data retention</h2>
          <p>
            We retain personal information for as long as needed to fulfill the purposes described
            in this policy, unless a longer retention period is required or permitted by law.
            Analytics data is retained according to our provider settings.
          </p>

          <h2>Your privacy rights</h2>
          <p>
            Depending on where you live, you may have rights over your personal information,
            including the right to access, correct, delete, or receive a copy of it, and to opt out
            of certain processing.
          </p>
          <PolicyList
            items={[
              "U.S. state residents (e.g., California / CCPA-CPRA): you may request access to or deletion of your personal information, and you may opt out of the “sale” or “sharing” of personal information for cross-context behavioral advertising. We do not discriminate against you for exercising these rights.",
              "EEA / UK residents (GDPR): you may exercise rights of access, rectification, erasure, restriction, portability, and objection, and you may lodge a complaint with your local supervisory authority.",
            ]}
          />
          <p>
            To exercise any of these rights, contact us at{" "}
            <a href="mailto:team@dreamservicesoftware.com">team@dreamservicesoftware.com</a>. We
            will verify and respond as required by applicable law.
          </p>

          <h2>Data security</h2>
          <p>
            We use reasonable administrative, technical, and physical safeguards designed to
            protect personal information. No method of transmission or storage is completely
            secure, however, and we cannot guarantee absolute security.
          </p>

          <h2>International visitors</h2>
          <p>
            We are based in the United States, and the Site is operated from the United States. If
            you access the Site from outside the U.S., your information may be transferred to,
            stored, and processed in the U.S.
          </p>

          <h2>Children’s privacy</h2>
          <p>
            The Site is intended for businesses and is not directed to children under 16, and we do
            not knowingly collect personal information from children.
          </p>

          <h2>Links to other sites</h2>
          <p>
            The Site may contain links to third-party websites. We are not responsible for the
            privacy practices or content of those sites.
          </p>

          <h2>Changes to this policy</h2>
          <p>
            We may update this Privacy Policy from time to time. We will post the updated version
            here and revise the “Effective date” above.
          </p>

          <h2>Contact us</h2>
          <p>Questions about this Privacy Policy or your information:</p>
          <address>
            Dream Service Software<br />
            Email: <a href="mailto:team@dreamservicesoftware.com">team@dreamservicesoftware.com</a><br />
            Phone: <a href="tel:2106950795">(210) 695-0795</a>
          </address>
        </div>
      </section>
    </article>
  );
}
