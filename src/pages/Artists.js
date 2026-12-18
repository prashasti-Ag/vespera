import { useState } from 'react';
import { html } from '../html.js';
import { ARTISTS } from '../data/artists';
import { Art } from '../components/Art';
import { Portrait } from '../components/Portrait';
import { Modal } from '../components/Modal';
import { Hero } from '../components/Scene';

export function Artists({ go, setPre }) {
  const [o, setO] = useState(null);
  const [lb, setLb] = useState(null);
  return html`<div><${Hero} sm title="the artists" text="Three people whose own skin tells you exactly what to expect from theirs."/>
<div className="wrap"><div className="grid" style=${{ gridTemplateColumns: 'repeat(auto-fit,minmax(240px,1fr))' }}>${ARTISTS.map((a, i) => html`<${Portrait} key=${a.id} a=${a} i=${i} onClick=${() => setO(a)}/>`)}</div></div>
${
  o &&
  html`<${Modal} onClose=${() => setO(null)}><h2>${o.id}</h2><div className="tag">${o.role}</div><p>${o.bio}</p><p className="tag">Look: ${o.look}</p><p>${o.tags.map((t) => html`<span className="pill" key=${t} style=${{ marginRight: 6 }}>${t}</span>`)}</p>
<h3>Portfolio: healed & fresh</h3><div className="grid" style=${{ gridTemplateColumns: 'repeat(3,1fr)', gap: '.6rem' }}>${[
    0, 1, 2, 3, 4, 5,
  ].map((k) => {
    const s = ARTISTS.indexOf(o) * 2 + k;
    return html`<button key=${k} style=${{ padding: 0, border: 'var(--bd)', background: 'none' }} onClick=${() => setLb(s)}><${Art} s=${s}/><span className="tag">${k % 2 ? 'fresh' : 'healed'}</span></button>`;
  })}</div>
<button className="btn" onClick=${() => {
    setPre({ artist: o.id });
    go('contact');
  }}>Request ${o.id}</button><//>`
}
${lb != null && html`<${Modal} onClose=${() => setLb(null)}><${Art} s=${lb} k=${1}/><//>`}</div>`;
}
