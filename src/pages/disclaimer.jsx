import { Link } from 'react-router-dom';
import SEOHead from '../components/SEOHead.jsx';
import { CONTACT_EMAIL } from '../config/site.js';

export default function Disclaimer() {
  return (
    <>
      <SEOHead
        title="Disclaimer | See in the Sky"
        description="Important limitations for See in the Sky: observing guidance is informational, not professional astronomy advice."
        path="/en/disclaimer"
      />
      <article className="doc-page">
        <Link to="/en/see-tonight" className="doc-page__back">
          ← Tonight
        </Link>
        <h1 className="doc-page__title">Disclaimer</h1>
        <p className="doc-page__meta">Effective date: January 1, 2026</p>

        <section className="doc-page__section">
          <h2>General</h2>
          <p>
            See in the Sky provides informational observing guidance only. While we aim for useful,
            plain-language recommendations, we make no warranty that any suggestion is complete,
            accurate, or suitable for your exact situation. You use this site at your own discretion.
          </p>
        </section>

        <section className="doc-page__section">
          <h2>Not professional advice</h2>
          <p>
            Nothing on this site is professional astronomy, navigation, safety, travel, or weather
            advice. Recommendations are a calm starting point for recreational stargazing — not a
            substitute for trained observers, observatory planning, or official forecasts.
          </p>
        </section>

        <section className="doc-page__section">
          <h2>Algorithmic guidance</h2>
          <p>
            Tonight’s picks are produced by simplified models using representative sky conditions,
            your optional location, and telescope size. Outputs may be incomplete or imperfect.
            Skies change hour to hour; your eyes and local conditions always have the final say.
          </p>
        </section>

        <section className="doc-page__section">
          <h2>No guarantee of visibility</h2>
          <p>
            Cloud cover, light pollution, equipment limits, and personal comfort can change what you
            actually see. A “visible tonight” label means the model leans favorable — not a promise
            of a perfect view.
          </p>
        </section>

        <section className="doc-page__section">
          <h2>External links and data</h2>
          <p>
            The site may link to other pages or rely on third-party services (such as place-name
            lookup). We do not control external sites and are not responsible for their content or
            availability.
          </p>
        </section>

        <section className="doc-page__section">
          <h2>Limitation of liability</h2>
          <p>
            To the fullest extent permitted by law, See in the Sky and its operators shall not be
            liable for damages arising from reliance on this site, including missed observations,
            equipment use, travel, or outdoor activity decisions.
          </p>
        </section>

        <section className="doc-page__section">
          <h2>Jurisdiction</h2>
          <p>
            This site is intended for users in Canada and the United States. If you access it from
            elsewhere, you are responsible for compliance with local laws.
          </p>
        </section>

        <section className="doc-page__section">
          <h2>Contact</h2>
          <p>
            Questions about this disclaimer:{' '}
            <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
          </p>
        </section>
      </article>
    </>
  );
}
