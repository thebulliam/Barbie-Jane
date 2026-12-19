import React from 'react';
import { services, testimonials, faq } from '../data/content';

export default function Services({ t, tr, lang, ask }) {
  return (
    <section id="services">
      <h2>{t.servicesTitle}</h2>
      <div className="cards">
        {services.map((s, i) => (
          <article key={i} className="card">
            <div><h3>{tr(s.name)}</h3><p className="price">{t.price}</p></div>
            <ul>{s.items[lang].map((x) => <li key={x}>{x}</li>)}</ul>
            <button className="textlink" onClick={() => ask(i)}>{t.ask} <span aria-hidden="true">→</span></button>
          </article>
        ))}
      </div>
      {testimonials.length > 0 && (
        <>
          <h3 className="vt">{t.testTitle}</h3>
          <div className="quotes">{testimonials.map((q) => <blockquote key={q.name} className="panel">{tr(q.text)}<cite>{q.name}</cite></blockquote>)}</div>
        </>
      )}
      <h3 className="vt">{t.faqTitle}</h3>
      {faq.map((f, i) => <details key={i}><summary>{tr(f.q)}</summary><p>{tr(f.a)}</p></details>)}
    </section>
  );
}
