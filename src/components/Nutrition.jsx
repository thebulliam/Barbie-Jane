import React, { useState } from 'react';
import { nutrition } from '../data/content';

export default function Nutrition({ t, tr }) {
  const [goal, setGoal] = useState(0);
  return (
    <section id="nutrition">
      <h2>{t.nutritionTitle}</h2>
      <p className="sub">{t.nutritionSub}</p>
      <div className="chips">
        {nutrition.map((n, i) => <button key={i} aria-pressed={i === goal} onClick={() => setGoal(i)}>{tr(n.goal)}</button>)}
      </div>
      <ul className="meals">
        {nutrition[goal].meals.map((m) => {
          const [title, ...rest] = tr(m).split(': ');
          return <li key={m.en} className="panel"><b>{title}</b><span>{rest.join(': ')}</span></li>;
        })}
      </ul>
      <p className="warn">{t.nutritionWarn}</p>
    </section>
  );
}
