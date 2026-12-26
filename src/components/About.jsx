import React from 'react';
import Media from './Media';
import { config, timeline, profiles } from '../data/content';

export default function About({ t, tr }) {
  return (
    <section id="about">
      <h2>{t.aboutTitle}</h2>
      <div className="split">
        <div className="frame"><Media src={config.aboutPhoto} alt="Barbie Jane" label={t.photo} variant={1} /></div>
        <div>
          {t.bio.map((x) => <p key={x}>{x}</p>)}
          <h3>{t.journey} <span className="tag">{t.sample}</span></h3>
          <ol className="timeline">
            {timeline.map((e) => (
              <li key={e.year}><b>{e.year}</b><div><strong>{tr(e.title)}</strong><span>{tr(e.text)}</span></div></li>
            ))}
          </ol>
        </div>
      </div>
      <h3 className="vt">{t.rolesTitle}</h3>
      <div className="role-grid">
        {profiles.map((r) => <div key={r.title.en} className="role"><h4>{tr(r.title)}</h4><p>{tr(r.text)}</p></div>)}
      </div>
    </section>
  );
}
