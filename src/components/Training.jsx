import React, { useState } from 'react';
import { routines } from '../data/content';

export default function Training({ t, tr }) {
  const [level, setLevel] = useState(0);
  const [day, setDay] = useState(0);
  const r = routines[level];
  const d = r.days[day];
  return (
    <section id="training">
      <h2>{t.trainingTitle}</h2>
      <p className="sub">{t.trainingSub}</p>
      <div className="chips">
        {routines.map((x, i) => <button key={i} aria-pressed={i === level} onClick={() => { setLevel(i); setDay(0); }}>{tr(x.level)}</button>)}
      </div>
      <div className="panel">
        <p>{tr(r.note)}</p>
        <div className="chips small">
          {r.days.map((x, i) => <button key={i} aria-pressed={i === day} onClick={() => setDay(i)}>{tr(x.name)}</button>)}
        </div>
        <table>
          <thead><tr><th>{tr(d.name)}</th><th>{t.sets}</th></tr></thead>
          <tbody>{d.list.map((e) => <tr key={e.name.en}><td>{tr(e.name)}</td><td>{e.sets}</td></tr>)}</tbody>
        </table>
      </div>
    </section>
  );
}
