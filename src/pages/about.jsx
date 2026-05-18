import { Link } from 'react-router-dom';
import SEOHead from '../components/SEOHead.jsx';
import { CONTACT_EMAIL } from '../config/site.js';

export default function About() {
  return (
    <>
      <SEOHead
        title="About | See in the Sky"
        description="See in the Sky is a calm nightly guide that helps you decide what may be worth observing with your telescope tonight."
        path="/en/about"
      />
      <article className="doc-page">
        <Link to="/en/see-tonight" className="doc-page__back">
          ← Tonight
        </Link>
        <h1 className="doc-page__title">About this place</h1>

        <section className="doc-page__section">
          <h2>What this project is</h2>
          <p>
            See in the Sky is a small nightly guide that answers one question: what feels worth
            stepping outside to see tonight. It is not a dashboard, not a pile of charts, and not a
            lecture about equipment.
          </p>
        </section>

        <section className="doc-page__section">
          <h2>Why it exists</h2>
          <p>
            Most people are not short on curiosity — they are short on a calm signal in the noise.
            This exists to give you a clear evening read, in plain language, so you can trust your
            time outside.
          </p>
        </section>

        <section className="doc-page__section">
          <h2>How tonight’s guidance works</h2>
          <p>
            When you share a general location and telescope size, the site estimates which familiar
            objects may be more rewarding for your sky this evening. The goal is direction and
            confidence — not a scientific almanac.
          </p>
          <p>
            Recommendations can change night to night. They are meant to support recreational
            observing, not professional work or safety-critical decisions.
          </p>
        </section>

        <section className="doc-page__section">
          <h2>Simplicity over complexity</h2>
          <p>
            The sky is already deep enough. We resist the extras that belong in expert software:
            dense readouts, rankings you have to interpret, and settings that feel like work. When
            in doubt, we choose fewer words and less clutter.
          </p>
        </section>

        <section className="doc-page__section">
          <h2>Encouraging people to look up again</h2>
          <p>
            A clear night does not need more homework. We hope this nudges you toward the porch, the
            driveway, or a darker pocket of the yard — wherever you can tilt your head up and feel a
            little wonder.
          </p>
        </section>

        <section className="doc-page__section">
          <h2>Contact</h2>
          <p>
            Questions or feedback: <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
          </p>
        </section>
      </article>
    </>
  );
}
