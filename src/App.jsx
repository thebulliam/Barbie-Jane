import React, { useEffect, useState } from 'react';
import { ui } from './data/ui';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Modeling from './components/Modeling';
import Gallery from './components/Gallery';
import Training from './components/Training';
import Nutrition from './components/Nutrition';
import Services from './components/Services';
import Blog from './components/Blog';
import Collab from './components/Collab';
import { config } from './data/content';

const initialLang = () => {
  try {
    const saved = localStorage.getItem('bj-lang');
    if (saved === 'en' || saved === 'ru') return saved;
  } catch (e) { /* sin almacenamiento */ }
  return (navigator.language || '').startsWith('ru') ? 'ru' : 'en';
};

export const go = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

export default function App() {
  const [lang, setLang] = useState(initialLang);
  const t = ui[lang];
  const tr = (o) => o[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
    try { localStorage.setItem('bj-lang', lang); } catch (e) { /* ignorar */ }
  }, [lang]);

  const ask = () => go('contact');
  const p = { t, tr, lang };

  return (
    <>
      <Header {...p} setLang={setLang} />
      <main>
        <Hero {...p} />
        <About {...p} />
        <Modeling {...p} ask={ask} />
        <Gallery {...p} />
        <Training {...p} />
        <Nutrition {...p} />
        <Services {...p} ask={ask} />
        <Blog {...p} />
        <Collab {...p} />
      </main>
      <footer id="contact">
        <div className="contact">
          <div>
            <h2>{t.contactTitle}</h2>
            <p>{t.contactSub}</p>
          </div>
          <ul>
            {config.contacts.map((c) => <li key={c.name}><a href={c.url} target="_blank" rel="noopener noreferrer"><span>{c.name}</span><span aria-hidden="true">→</span></a></li>)}
            <li><a href={`mailto:${config.email}`}><span>{config.email}</span><span aria-hidden="true">→</span></a></li>
          </ul>
        </div>
        <div className="copy">
          <span className="logo">Barbie Jane</span>
          <span>© {new Date().getFullYear()}</span>
          <button className="link" onClick={() => go('home')}>{t.top} ↑</button>
        </div>
      </footer>
    </>
  );
}
