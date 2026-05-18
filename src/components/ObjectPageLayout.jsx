import { useTonightRecommendations } from '../hooks/useTonightRecommendations.js';
import ObjectDiscoveryStrip from './ObjectDiscoveryStrip.jsx';
import SEOHead from './SEOHead.jsx';
import TonightToolSection from './TonightToolSection.jsx';

export default function ObjectPageLayout({
  objectId,
  path,
  metaTitle,
  metaDescription,
  title,
  lede,
  guidanceItems,
  faq,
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
      <article className="object-page">
        <header className="object-page__hero">
          <h1 className="object-page__title">{title}</h1>
          <p className="object-page__lede">{lede}</p>
        </header>

        <TonightToolSection {...tonight} />

        <section className="object-page__block" aria-labelledby="object-guidance-heading">
          <h2 id="object-guidance-heading" className="object-page__label">
            What you may notice
          </h2>
          <ul className="object-page__list">
            {guidanceItems.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>

        <section className="object-page__block object-page__faq" aria-labelledby="object-faq-heading">
          <h2 id="object-faq-heading" className="object-page__label">
            Common questions
          </h2>
          <div className="object-page__faq-list">
            {faq.map((item) => (
              <div key={item.question} className="object-page__faq-item">
                <h3 className="object-page__faq-q">{item.question}</h3>
                <p className="object-page__faq-a">{item.answer}</p>
              </div>
            ))}
          </div>
        </section>

        <ObjectDiscoveryStrip excludeObjectId={objectId} />
      </article>
    </>
  );
}
