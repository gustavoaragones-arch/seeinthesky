/**
 * FAQPage JSON-LD from displayed FAQ only (no hidden content).
 */
export function buildFaqJsonLd(faq) {
  if (!faq?.length) return null;

  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faq.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };
}
