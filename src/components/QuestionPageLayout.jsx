import { useTonightRecommendations } from '../hooks/useTonightRecommendations.js';
import ObjectDiscoveryStrip from './ObjectDiscoveryStrip.jsx';
import SEOHead from './SEOHead.jsx';
import TonightToolSection from './TonightToolSection.jsx';

export default function QuestionPageLayout({
  path,
  metaTitle,
  metaDescription,
  title,
  answer,
  sections,
  faq,
  discoveryExcludeObjectId,
}) {
  const tonight = useTonightRecommendations();

  return (
    <>
      <SEOHead
        title={metaTitle}
        description={metaDescription}
        path={path}
        faq={faq}
      />
      <article className="question-page">
        <header className="question-page__hero">
          <h1 className="question-page__title">{title}</h1>
        </header>

        <section
          className="question-page__answer-block"
          aria-labelledby="direct-answer-heading"
        >
          <h2 id="direct-answer-heading" className="question-page__label">
            Answer
          </h2>
          <p className="question-page__answer">{answer}</p>
        </section>

        <TonightToolSection {...tonight} />

        {sections.map((section, index) => (
          <section
            key={section.heading}
            className="question-page__block"
            aria-labelledby={`question-section-${index}`}
          >
            <h2 id={`question-section-${index}`} className="question-page__label">
              {section.heading}
            </h2>
            <ul className="question-page__list">
              {section.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
        ))}

        <section
          className="question-page__block question-page__faq"
          aria-labelledby="question-faq-heading"
        >
          <h2 id="question-faq-heading" className="question-page__label">
            Common questions
          </h2>
          <div className="question-page__faq-list">
            {faq.map((item) => (
              <div key={item.question} className="question-page__faq-item">
                <h3 className="question-page__faq-q">{item.question}</h3>
                <p className="question-page__faq-a">{item.answer}</p>
              </div>
            ))}
          </div>
        </section>

        <ObjectDiscoveryStrip excludeObjectId={discoveryExcludeObjectId} />
      </article>
    </>
  );
}
