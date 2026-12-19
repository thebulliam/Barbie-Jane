import React, { useEffect, useState } from 'react';
import { go } from '../App.jsx';

export default function Header({ t, lang, setLang }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('home');

  useEffect(() => {
    const ids = ['home', ...Object.keys(t.nav)];
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) setActive(e.target.id); });
    }, { rootMargin: '-45% 0px -50% 0px' });
    ids.forEach((id) => { const el = document.getElementById(id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, [t]);

  return (
    <header>
      <button className="logo link" onClick={() => go('home')}>Barbie Jane</button>
      <nav className={open ? 'open' : ''} id="nav">
        {Object.entries(t.nav).map(([id, label]) => (
          <button key={id} className="link" aria-current={active === id ? 'true' : undefined} onClick={() => { setOpen(false); go(id); }}>{label}</button>
        ))}
      </nav>
      <div className="lang" role="group" aria-label="Language">
        {['en', 'ru'].map((l) => (
          <button key={l} aria-pressed={lang === l} onClick={() => setLang(l)}>{l.toUpperCase()}</button>
        ))}
      </div>
      <button className="burger" aria-expanded={open} aria-controls="nav" onClick={() => setOpen(!open)}>
        {open ? t.close : t.menu}
      </button>
    </header>
  );
}
