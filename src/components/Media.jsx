import React from 'react';

// Foto real si hay ruta; si no, un hueco sobrio con una cruz fina
export default function Media({ src, alt, label, variant = 0 }) {
  if (src) return <img className="media" src={src} alt={alt} loading="lazy" />;
  return (
    <div className={`media ph ph${variant % 4}`} role="img" aria-label={`${alt}. ${label}`}>
      <span className="cross" />
      <small>{label}</small>
    </div>
  );
}
