import { useMemo } from 'react';
import { html } from '../html.js';

export function Portrait({ a, onClick, i }) {
  const ps = useMemo(
    () =>
      Array.from({ length: 14 }, (_, k) => ({
        k,
        x: (Math.random() - 0.5) * 240,
        y: -60 - Math.random() * 130,
        r: (Math.random() - 0.5) * 360,
        d: k * 0.17 + 's',
        c: a.ch[k % a.ch.length],
        col: a.col[k % a.col.length],
      })),
    [],
  );
  return html`<div className="meta" style=${{ marginTop: 0 }}><button className="pt" onClick=${onClick} aria-label=${'Open ' + a.id + ' profile'}>
<div className="bz"><img src=${a.img} alt=${a.id} style=${{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center top', display: 'block' }}/></div>
${ps.map((p) => html`<span key=${p.k} className="p" style=${{ '--x': p.x + 'px', '--y': p.y + 'px', '--r': p.r + 'deg', '--d': p.d, color: p.col, textShadow: '0 0 6px #A88A55' }}>${p.c}</span>`)}</button>
<h3 style=${{ marginTop: '1.4rem' }}>${a.id}</h3><div className="tag">${a.role}</div></div>`;
}
