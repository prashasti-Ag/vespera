import { useState } from 'react';
import { html } from '../html.js';
import { TATS } from '../data/tattoos';
import { Art } from '../components/Art';
import { Modal } from '../components/Modal';
import { Hero } from '../components/Scene';

export function Tattoos({ go, setPre }) {
  const [f, setF] = useState('All');
  const [q, setQ] = useState('');
  const [o, setO] = useState(null);
  const cats = [
    'All',
    'Traditional',
    'Minimal',
    'Realistic',
    'Geometric',
    'Abstract',
    'Fine-Line',
    'Blackwork',
    'Psychic / Occult',
  ];
  const list = TATS.filter(
    (t) =>
      (f == 'All' || t.style == f) &&
      (t.title + t.style + t.artist).toLowerCase().includes(q.toLowerCase()),
  );
  return html`<div><${Hero} sm title="the flash wall" text="Pinned flash under tungsten light. Pick a piece, or use it as a starting point for something of your own." pos="85% 25%"/>
<div className="wrap"><input value=${q} onChange=${(e) => setQ(e.target.value)} placeholder="Search by title, style or artist" aria-label="Search tattoos"/>
<div className="pills">${cats.map((c) => html`<button key=${c} className=${'pill' + (f == c ? ' on' : '')} onClick=${() => setF(c)}>${c}</button>`)}</div>
<div className="grid">${list.map((t) => html`<button key=${t.i} onClick=${() => setO(t)} style=${{ background: 'var(--card)', border: 'var(--bd)', padding: 8, textAlign: 'left', color: 'var(--mu)' }}><${Art} s=${t.i} img=${t.img} alt=${t.title}/><h3 style=${{ margin: '.6rem 0 0' }}>${t.title}</h3><span className="tag">${t.style} · ${t.artist}</span></button>`)}</div>
${!list.length && html`<p>No flash matches that search. Clear the filter or try another style, or ask for a custom design.</p>`}
<div className="ledger"><h3>Tattoo rate ledger</h3>${[
    ['Micro (under 3cm)', 'from £80'],
    ['Small / palm', '£120 – £250'],
    ['Medium', '£250 – £500'],
    ['Half-sleeve', '£850 – £1,400'],
    ['Full-day session', '£850'],
    ['Shop minimum', '£80'],
  ].map(
    (r) => html`<div key=${r[0]}><span>${r[0]}</span><span>${r[1]}</span></div>`,
  )}<p style=${{ fontSize: '.8rem' }}>£50 deposit is deducted from the final price.</p></div></div>
${
  o &&
  html`<${Modal} onClose=${() => setO(null)}><${Art} s=${o.i} img=${o.img} alt=${o.title}/><h2 style=${{ marginTop: '1rem' }}>${o.title}</h2><p className="tag">${o.style} · by ${o.artist}<br/>Session: ${o.time} · Placement: ${o.place}</p><button className="btn" onClick=${() => {
    setPre({
      artist: o.artist,
      service: 'Custom Tattoo',
      note: 'I would like something similar to “' + o.title + '”.',
    });
    go('contact');
  }}>Book similar piece</button><//>`
}</div>`;
}
