import { useState } from 'react';
import { html } from '../html.js';
import { JEW, PIERC } from '../data/piercing';
import { Card } from '../components/Ornaments';
import { Modal } from '../components/Modal';
import { Hero } from '../components/Scene';

export function Piercing({ go, setPre }) {
  const [pl, setPl] = useState('All');
  const [t, setT] = useState('All');
  const [m, setM] = useState('All');
  const [fi, setFi] = useState('All');
  const [o, setO] = useState(null);

  const Row = ({ a, v, set }) =>
    html`<div className="pills">${a.map((x) => html`<button key=${x} className=${'pill' + (v == x ? ' on' : '')} onClick=${() => set(x)}>${x}</button>`)}</div>`;

  const toSlug = (name) => name.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-');

  // Attach the right image path to every piercing & jewelry item once
  const piercingSrc = (p) =>
    p.img || p.image || `/images/piercings/${toSlug(p.name)}.jpg`;

  const jewWithImg = JEW.map((j, idx) => ({
    ...j,
    _img:
      j.img ||
      j.image ||
      `/images/jewelry/jewelry-${String((idx % 29) + 1).padStart(2, '0')}.jpg`,
  }));

  const pr = PIERC.filter((p) => pl == 'All' || p.place == pl);
  const jw = jewWithImg.filter(
    (j) =>
      (t == 'All' || j.type == t) && (m == 'All' || j.mat == m) && (fi == 'All' || j.fin == fi),
  );

  const imgBox = (src, alt) =>
    html`<div style=${{ width: '100%', aspectRatio: '4 / 3', overflow: 'hidden', marginBottom: '.75rem', border: '1px solid rgba(168,138,85,0.25)', background: '#0e0b0d' }}>
      <img
        src=${src}
        alt=${alt}
        loading="lazy"
        onError=${(e) => { e.currentTarget.style.display = 'none'; }}
        style=${{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
      />
    </div>`;

  return html`<div><${Hero} sm title="piercing" text="Two drawers: what we pierce, and what you wear in it." pos="100% 75%"/>
<div className="wrap"><${Card}><h2>Piercing designs & placements</h2><p>The service itself: anatomy, gauge, healing and the fee for the piercing.</p>
<${Row} a=${['All', 'Ear', 'Nose', 'Lip', 'Brow', 'Body']} v=${pl} set=${setPl}/>
<div className="grid">${pr.map((p) => html`<button key=${p.name} onClick=${() => setO(p)} style=${{ background: '#161214', border: 'var(--bd)', padding: '1rem', textAlign: 'left', color: 'var(--mu)' }}>
  ${imgBox(piercingSrc(p), p.name)}
  <h3>${p.name}</h3>
  <div className="tag">${p.place} · ${p.gauge}<br/>Heals: ${p.heal}</div>
  <p style=${{ margin: '.5rem 0 0', color: 'var(--iv)' }}>Service fee £${p.fee}</p>
</button>`)}</div><//>
<div style=${{ height: 40 }}/>
<${Card}><h2>Jewelry pieces: hardware catalog</h2><p>Ornaments worn and sold on their own, priced separately from the piercing.</p>
<${Row} a=${['All', 'Labret', 'Clickers', 'Barbells', 'Captive Rings', 'Studs', 'Tunnels']} v=${t} set=${setT}/>
<${Row} a=${['All', 'Implant-Grade Titanium', 'Solid Gold', 'Surgical Steel']} v=${m} set=${setM}/>
<${Row} a=${['All', 'Silver', 'Brass / Gold', 'Obsidian']} v=${fi} set=${setFi}/>
<div className="grid">${jw.map((j) => html`<div key=${j.name} style=${{ background: '#161214', border: 'var(--bd)', padding: '1rem' }}>
  ${imgBox(j._img, j.name)}
  <h3>${j.name}</h3>
  <div className="tag">${j.mat} · ${j.fin}<br/>Fits: ${j.pl.join(', ')}</div>
  <p style=${{ margin: '.5rem 0 0', color: 'var(--iv)' }}>£${j.price}</p>
</div>`)}</div>${!jw.length && html`<p>No jewelry matches those filters. Reset one of them to see more pieces.</p>`}<//>
<div className="ledger"><h3>Piercing rate list</h3>${[
    ['Service fee, ear (single)', '£30 – £65'],
    ['Service fee, nose / lip / brow', '£40 – £55'],
    ['Service fee, body', '£50'],
    ['Jewelry: titanium starter', 'included in upgrade tier'],
    ['Jewelry upgrade, solid gold', 'from £70'],
    ['Downsize check', 'free, once'],
  ].map(
    (r) => html`<div key=${r[0]}><span>${r[0]}</span><span>${r[1]}</span></div>`,
  )}<p style=${{ fontSize: '.8rem' }}>Base fee covers the piercing and sterile supplies. Jewelry is optional and charged on top.</p></div></div>
${
  o &&
  html`<${Modal} onClose=${() => setO(null)}>
    ${imgBox(piercingSrc(o), o.name)}
    <h2>${o.name} piercing</h2>
    <p className="tag">${o.place} · ${o.gauge} · heals in ${o.heal}</p>
    <p>${o.note}</p>
    <p style=${{ color: 'var(--iv)' }}>Service fee £${o.fee}, jewelry extra.</p>
    <button className="btn" onClick=${() => {
      setPre({
        service: 'Piercing',
        artist: 'Silas',
        note: 'I would like a ' + o.name + ' piercing.',
      });
      go('contact');
    }}>Book this piercing</button>
  <//>`
}</div>`;
}
