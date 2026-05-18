import { Helmet } from 'react-helmet-async';
import { absoluteUrl } from '../config/site.js';
import { buildFaqJsonLd } from '../utils/faqJsonLd.js';

export default function SEOHead({ title, description, path, faq }) {
  const canonical = absoluteUrl(path);
  const faqJsonLd = buildFaqJsonLd(faq);

  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={canonical} />
      {faqJsonLd ? (
        <script type="application/ld+json">{JSON.stringify(faqJsonLd)}</script>
      ) : null}
    </Helmet>
  );
}
