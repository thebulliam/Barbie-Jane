import React from 'react';
import { posts } from '../data/content';

export default function Blog({ t, tr, lang }) {
  const fmt = new Intl.DateTimeFormat(lang === 'ru' ? 'ru-RU' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
  return (
    <section id="blog">
      <h2>{t.blogTitle}</h2>
      <p className="sub">{t.blogSub} <span className="tag">{t.postSample}</span></p>
      <div className="posts">
        {posts.map((p) => (
          <details key={p.date + p.title.en}>
            <summary>
              <span className="meta">{fmt.format(new Date(p.date))}<br />{tr(p.cat)}</span>
              <span><span className="ptitle">{tr(p.title)}</span><small>{tr(p.excerpt)}</small></span>
            </summary>
            <div className="post-body">{p.body[lang].map((x) => <p key={x}>{x}</p>)}</div>
          </details>
        ))}
      </div>
    </section>
  );
}
