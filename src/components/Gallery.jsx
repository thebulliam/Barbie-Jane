import React, { useEffect, useRef, useState } from 'react';
import Media from './Media';
import { gallery, videos } from '../data/content';

const youtubeId = (url) => (url.match(/(?:v=|youtu\.be\/|shorts\/|embed\/)([\w-]{11})/) || [])[1];

export default function Gallery({ t, tr }) {
  const [cat, setCat] = useState('all');
  const [index, setIndex] = useState(null);
  const touch = useRef(0);
  const closeRef = useRef(null);
  const items = gallery.filter((g) => cat === 'all' || g.cat === cat);
  const step = (d) => setIndex((i) => (i + d + items.length) % items.length);
  const isOpen = index !== null;

  useEffect(() => {
    if (!isOpen) return undefined;
    closeRef.current?.focus();
    const key = (e) => {
      if (e.key === 'Escape') setIndex(null);
      if (e.key === 'ArrowRight') setIndex((i) => (i + 1) % items.length);
      if (e.key === 'ArrowLeft') setIndex((i) => (i - 1 + items.length) % items.length);
    };
    window.addEventListener('keydown', key);
    document.body.style.overflow = 'hidden';
    return () => { window.removeEventListener('keydown', key); document.body.style.overflow = ''; };
  }, [isOpen, items.length]);

  const current = isOpen ? items[index] : null;

  return (
    <section id="gallery">
      <h2>{t.galleryTitle}</h2>
      <div className="chips">
        {Object.entries(t.filters).map(([k, label]) => (
          <button key={k} aria-pressed={cat === k} onClick={() => setCat(k)}>{label}</button>
        ))}
      </div>
      <div className="grid">
        {items.map((g, i) => (
          <button key={g.caption.en} className="tile" onClick={() => setIndex(i)}>
            <Media src={g.src} alt={tr(g.caption)} label={t.photo} variant={gallery.indexOf(g)} />
            <span>{tr(g.caption)}</span>
          </button>
        ))}
      </div>

      <h3 className="vt">{t.videosTitle}</h3>
      <div className="videos">
        {videos.map((v, i) => (
          <figure key={i}>
            {v.src ? <video src={v.src} poster={v.poster || undefined} controls preload="metadata" playsInline />
              : youtubeId(v.youtube) ? <iframe src={`https://www.youtube-nocookie.com/embed/${youtubeId(v.youtube)}`} title={tr(v.title)} allow="fullscreen; encrypted-media" />
                : <div className="vph"><span className="play" aria-hidden="true" /><small>{t.videoSoon}</small></div>}
            <figcaption>{tr(v.title)}</figcaption>
          </figure>
        ))}
      </div>

      {current && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={tr(current.caption)}
          onClick={() => setIndex(null)}
          onTouchStart={(e) => { touch.current = e.touches[0].clientX; }}
          onTouchEnd={(e) => { const d = e.changedTouches[0].clientX - touch.current; if (Math.abs(d) > 50) step(d < 0 ? 1 : -1); }}>
          <div onClick={(e) => e.stopPropagation()}>
            <Media src={current.src} alt={tr(current.caption)} label={t.photo} variant={gallery.indexOf(current)} />
            <p>{tr(current.caption)}</p>
            <div className="row center">
              <button className="arrow" onClick={() => step(-1)} aria-label={t.prev}>←</button>
              <button className="btn" ref={closeRef} onClick={() => setIndex(null)}>{t.close}</button>
              <button className="arrow" onClick={() => step(1)} aria-label={t.next}>→</button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
