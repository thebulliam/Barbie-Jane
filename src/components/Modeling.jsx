import React, { useRef } from 'react';
import Media from './Media';
import { portfolio, measurements } from '../data/content';

export default function Modeling({ t, tr, ask }) {
  const ref = useRef(null);
  const move = (d) => ref.current.scrollBy({ left: d * ref.current.clientWidth * 0.8, behavior: 'smooth' });
  return (
    <section id="model">
      <h2>{t.modelTitle}</h2>
      <p className="sub">{t.modelSub}</p>
      <div className="strip" ref={ref} tabIndex="0">
        {portfolio.map((c, i) => (
          <article key={i} className="tarot">
            <Media src={c.src} alt={tr(c.title)} label={t.photo} variant={i} />
            <h3>{tr(c.title)}</h3>
            <p>{tr(c.text)}</p>
          </article>
        ))}
      </div>
      <div className="row end">
        <button className="arrow" onClick={() => move(-1)} aria-label={t.prev}>←</button>
        <button className="arrow" onClick={() => move(1)} aria-label={t.next}>→</button>
      </div>
      <div className="panel compcard">
        <h3>{t.card}</h3>
        <dl>{measurements.map((m, i) => <div key={i}><dt>{tr(m.label)}</dt><dd>{m.value}</dd></div>)}</dl>
        <button className="btn" onClick={() => ask(3)}>{t.book}</button>
      </div>
    </section>
  );
}
