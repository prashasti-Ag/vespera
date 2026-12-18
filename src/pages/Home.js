import { html } from '../html.js';
import { Card, Div } from '../components/Ornaments';
import { Scene } from '../components/Scene';

export function Home({ go }) {
  return html`<div><${Scene} cls="hero" pos="50% 55%"><svg className="emb" viewBox="0 0 100 100" fill="none" stroke="#c9b08a" strokeWidth="1.2"><circle cx="50" cy="50" r="40"/><circle cx="50" cy="50" r="34" opacity=".6"/><path d="M50 4v18M50 78v18M4 50h18M78 50h18"/><path d="M58 30a22 22 0 1 0 0 40a17 17 0 1 1 0-40z" fill="#d9c7ad" stroke="none"/><path d="M62 44l3 7 7 3-7 3-3 7-3-7-7-3 7-3z" fill="#fff" stroke="none"/></svg><h1 className="bigwm">vespera</h1><div className="tl"><i>✦</i><b></b><span>ink your alter ego</span><b></b><i>✦</i></div><p className="tg">Every mark tells a story.<br/>Every design carries a piece of you.</p>
<div><button className="btn x" onClick=${() => go('tattoos')}>Explore the Art</button><button className="btn alt x" onClick=${() => go('contact')}>Book Your Session</button></div><//>
<div className="wrap"><h2 style=${{ textAlign: 'center' }}>Three doors into the studio</h2><${Div}/><div className="grid">
${[
  ['artists', 'Meet the hands', 'Three artists, three obsessions, one needle-lit room.', '20% 35%'],
  [
    'tattoos',
    'The flash wall',
    'Pinned designs from fine-line sigils to heavy blackwork.',
    '85% 25%',
  ],
  [
    'piercing',
    'The piercing menu',
    'Placements, gauges and hardware, kept in separate drawers.',
    '100% 80%',
  ],
].map(
  (t) =>
    html`<${Card} key=${t[0]} style=${{ padding: 0 }}><${Scene} pos=${t[3]} size="320%" style=${{ height: 150 }}/><div style=${{ padding: '1.2rem' }}><h3>${t[1]}</h3><p>${t[2]}</p><button className="btn x alt" onClick=${() => go(t[0])}>Enter ✦</button></div><//>`,
)}</div></div></div>`;
}
