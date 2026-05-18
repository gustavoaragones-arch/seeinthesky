import { Link } from 'react-router-dom';
import SEOHead from '../components/SEOHead.jsx';
import { CONTACT_EMAIL } from '../config/site.js';

export default function Privacy() {
  return (
    <>
      <SEOHead
        title="Privacy | See in the Sky"
        description="How See in the Sky handles location, browser data, and your privacy when you check what to observe tonight."
        path="/en/privacy"
      />
      <article className="doc-page">
        <Link to="/en/see-tonight" className="doc-page__back">
          ← Tonight
        </Link>
        <h1 className="doc-page__title">Privacy</h1>
        <p className="doc-page__meta">Effective date: January 1, 2026</p>

        <section className="doc-page__section">
          <h2>Introduction</h2>
          <p>
            See in the Sky respects your privacy. This policy explains what information may be
            processed when you use this site, how it is used, and the choices you have. By using
            the site, you consent to the practices described here.
          </p>
        </section>

        <section className="doc-page__section">
          <h2>Information we process</h2>
          <p>
            <strong>Location you choose to share:</strong> If you tap auto-detect, your browser may
            share approximate coordinates so tonight’s recommendations can match your sky. We do not
            display raw coordinates on the page.
          </p>
          <p>
            <strong>Place labels:</strong> Coordinates may be used once to request a human-readable
            place name (for example, a city and region). That label is shown in the interface only
            to make results easier to understand.
          </p>
          <p>
            <strong>Browser and usage basics:</strong> Like most websites, basic technical data such
            as device type, browser type, and general usage may be processed by hosting or
            infrastructure providers to keep the site available and secure.
          </p>
        </section>

        <section className="doc-page__section">
          <h2>What we do not do</h2>
          <p>
            We do not require an account to use the core experience. We do not sell personal
            information. We do not build advertising profiles from your sky checks. We do not ask
            you to submit sensitive personal data to use the tonight tool.
          </p>
        </section>

        <section className="doc-page__section">
          <h2>How information is used</h2>
          <p>
            Information is used only to provide and improve the site’s observing guidance, respond
            to support requests, maintain security, and comply with legal obligations where
            applicable.
          </p>
        </section>

        <section className="doc-page__section">
          <h2>Third-party services</h2>
          <p>
            The site may rely on third-party services for hosting, content delivery, or reverse
            geocoding (turning coordinates into a place name). Those providers operate under their
            own policies. See in the Sky is not responsible for third-party practices outside this
            site.
          </p>
        </section>

        <section className="doc-page__section">
          <h2>Data retention</h2>
          <p>
            Recommendations are generated for your current session in the browser. We do not
            describe a long-term observing profile tied to your identity on this site. If you
            contact us, we retain correspondence only as long as needed to respond.
          </p>
        </section>

        <section className="doc-page__section">
          <h2>Your rights</h2>
          <p>
            Depending on where you live, you may have rights to access, correct, or delete personal
            data we hold about you. To make a request, email{' '}
            <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>. We aim to respond within a
            reasonable time.
          </p>
        </section>

        <section className="doc-page__section">
          <h2>Children</h2>
          <p>
            This site is not directed to children under 13. We do not knowingly collect personal
            information from children under 13.
          </p>
        </section>

        <section className="doc-page__section">
          <h2>Security</h2>
          <p>
            We use reasonable safeguards appropriate to a small public website. No method of
            transmission over the internet is completely secure.
          </p>
        </section>

        <section className="doc-page__section">
          <h2>Changes</h2>
          <p>
            We may update this policy from time to time. The effective date at the top will change
            when we do. Continued use after an update means you accept the revised policy.
          </p>
        </section>

        <section className="doc-page__section">
          <h2>Contact</h2>
          <p>
            Privacy questions: <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
          </p>
        </section>
      </article>
    </>
  );
}
