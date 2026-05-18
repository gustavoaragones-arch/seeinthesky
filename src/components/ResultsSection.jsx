import ObjectCard from './ObjectCard.jsx';

function statusLabel(status) {
  if (status === 'visible') return 'Visible Tonight';
  if (status === 'difficult') return 'Difficult Tonight';
  return 'Not Worth It Tonight';
}

/** Internal only — confident editorial line on the lead card (never shown as a number). */
const TOP_PICK_SCORE_MIN = 0.8;
const BEST_VIEWING_SCORE_MIN = 0.74;

function framingForResults(rows) {
  const visible = rows.filter((r) => r.visibility_status === 'visible');
  const notIdeal = rows.filter((r) => r.visibility_status !== 'visible').length;
  const challenging = visible.length === 0 || notIdeal >= 5;
  const strongVisible = visible.filter((v) => v.visibility_score >= 0.72);

  let intro;
  if (!challenging) {
    if (strongVisible.length >= 2) {
      intro = 'Tonight offers a few strong viewing opportunities.';
    } else if (visible.length >= 2) {
      intro = 'Some brighter objects should look especially good tonight.';
    } else {
      intro = 'Tonight has a few patient, rewarding moments worth stepping outside for.';
    }
  } else if (visible.length === 0) {
    intro = 'Tonight looks quieter — still worth a calm look if you have a moment.';
  } else {
    intro = 'Tonight asks for an unhurried eye — a couple of brighter friends are still worth visiting.';
  }

  let support = null;
  if (challenging) {
    support =
      'Tonight looks quieter, but brighter objects may still reward a quick look outside.';
  }

  return { intro, support };
}

function editorialLabelForTop(top) {
  if (!top || top.visibility_status !== 'visible') return null;
  if (top.visibility_score >= TOP_PICK_SCORE_MIN) return 'Top Pick Tonight';
  if (top.visibility_score >= BEST_VIEWING_SCORE_MIN) return 'Best Viewing Tonight';
  return null;
}

function tierForRow(row, index) {
  if (index === 0) return 'lead';
  if (row.visibility_status === 'not_visible') return 'soft';
  return 'support';
}

export default function ResultsSection({ results }) {
  if (!results) {
    return (
      <section className="results results--empty" aria-live="polite">
        <p className="results__placeholder">
          {`Tap "Show Tonight's Sky" for calm, plain-English picks for your night.`}
        </p>
      </section>
    );
  }

  const { intro, support } = framingForResults(results);
  const top = results[0];
  const editorialLabel = editorialLabelForTop(top);

  return (
    <section className="results" aria-live="polite">
      <h2 className="results__heading">{`Tonight's lineup`}</h2>
      <p className="results__intro">{intro}</p>
      <p className="results__context">
        Recommendations are adjusted for your location and telescope.
      </p>
      {support ? <p className="results__support">{support}</p> : null}
      <div className="results__grid">
        {results.map((row, index) => (
          <ObjectCard
            key={row.object_id}
            name={row.object_name}
            status={row.visibility_status}
            statusLabel={statusLabel(row.visibility_status)}
            bestTime={row.best_viewing_time}
            explanation={row.human_explanation}
            trustLine={row.trust_line}
            editorialLabel={index === 0 ? editorialLabel : null}
            tier={tierForRow(row, index)}
          />
        ))}
      </div>
      <p className="results__habit">Sky conditions change night to night.</p>
    </section>
  );
}
