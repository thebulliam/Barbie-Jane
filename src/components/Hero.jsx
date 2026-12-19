import React from 'react';
import Media from './Media';
import { config } from '../data/content';
import { go } from '../App.jsx';

export default function Hero({ t }) {
  const days = config.nextShow ? Math.ceil((new Date(config.nextShow) - Date.now()) / 86400000) : 0;
  return (
    <section id="home" className="hero">
      <h1>Barbie <em>Jane</em></h1>
      <div className="hero-body">
        <div className="hero-text">
          <p className="roles">{t.roles}</p>
          <p className="lead">{t.tagline}</p>
          <div className="row">
            <button className="btn" onClick={() => go('services')}>{t.cta}</button>
            <button className="textlink" onClick={() => go('model')}>{t.cta2} <span aria-hidden="true">→</span></button>
          </div>
          {days > 0 && (
            <p className="count">{t.countdown} <b>{days}</b> {t.days} <span className="tag">{t.sample}</span></p>
          )}
        </div>
        <div className="frame hero-photo">
          <Media src={config.heroPhoto} alt="Barbie Jane" label={t.photo} />
        </div>
      </div>
    </section>
  );
}
