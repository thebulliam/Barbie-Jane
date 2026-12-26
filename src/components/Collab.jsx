import React from 'react';
import { collabTypes, config } from '../data/content';
import { go } from '../App.jsx';

export default function Collab({ t, tr }) {
  return (
    <section id="collab">
      <h2>{t.collabTitle}</h2>
      <p className="sub">{t.collabSub}</p>
      <h3 className="vt">{t.collabWhat}</h3>
      <ul className="meals collab-types">
        {collabTypes.map((c) => (
          <li key={c.title.en} className="panel"><b>{tr(c.title)}</b><span>{tr(c.text)}</span></li>
        ))}
      </ul>
      <div className="panel compcard">
        <h3>{t.collabHow}</h3>
        <ol className="steps">{t.collabSteps.map((x) => <li key={x}>{x}</li>)}</ol>
        <div className="row">
          <button className="btn" onClick={() => go('contact')}>{t.collabCta}</button>
          {config.mediaKit && <a className="textlink" href={config.mediaKit} target="_blank" rel="noopener noreferrer">{t.mediaKit} <span aria-hidden="true">↓</span></a>}
        </div>
      </div>
    </section>
  );
}
