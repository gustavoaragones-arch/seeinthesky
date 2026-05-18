import { Link } from 'react-router-dom';
import { OBJECT_DISCOVERY } from '../data/objectDiscoveryData.js';

export default function ObjectDiscoveryStrip({ excludeObjectId }) {
  const items = OBJECT_DISCOVERY.filter((item) => item.id !== excludeObjectId);

  if (items.length === 0) return null;

  return (
    <section className="discovery-strip" aria-labelledby="discovery-strip-heading">
      <h2 id="discovery-strip-heading" className="discovery-strip__heading">
        More worth looking at tonight
      </h2>
      <ul className="discovery-strip__grid">
        {items.map((item) => (
          <li key={item.id}>
            <Link to={item.route} className="discovery-strip__card">
              <span className="discovery-strip__name">{item.name}</span>
              <span className="discovery-strip__line">{item.shortDescription}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
