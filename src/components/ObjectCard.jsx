export default function ObjectCard({
  name,
  status,
  statusLabel,
  bestTime,
  explanation,
  trustLine,
  editorialLabel,
  tier,
}) {
  const tierClass =
    tier === 'lead' ? 'object-card--tier-lead' : tier === 'soft' ? 'object-card--tier-soft' : 'object-card--tier-support';

  return (
    <article
      className={`object-card object-card--${status} ${tierClass}${
        editorialLabel ? ' object-card--has-editorial' : ''
      }`}
    >
      {editorialLabel ? (
        <p className="object-card__editorial">{editorialLabel}</p>
      ) : null}
      <div className="object-card__top">
        <h3 className="object-card__title">{name}</h3>
        <span className="object-card__badge">{statusLabel}</span>
      </div>
      <p className="object-card__time">{bestTime}</p>
      {trustLine ? <p className="object-card__trust">{trustLine}</p> : null}
      <p className="object-card__text">{explanation}</p>
    </article>
  );
}
