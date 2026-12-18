import { useState } from 'react';
import { html } from '../html.js';
import { FAQ } from '../data/faq';
import { ENERGY, SUBJ } from '../data/matcher';
import { Card } from '../components/Ornaments';
import { Hero } from '../components/Scene';

export function Find({ go, setPre }) {
  const [e, setE] = useState();
  const [s, setS] = useState();
  const [p, setP] = useState();
  const [tab, setTab] = useState(0);
  const [cat, setCat] = useState('Before You Book');
  const [oq, setOq] = useState(null);
  const Pick = ({ a, v, set }) =>
    html`<div className="pills">${a.map((x) => html`<button key=${x} className=${'pill' + (v == x ? ' on' : '')} onClick=${() => set(x)}>${x}</button>`)}</div>`;
  const r = e && s && p && SUBJ[s];
  const J = [
    ['Consultation', 'We talk ideas, placement, budget and dates. Photos and references welcome.'],
    ['Custom design', 'Your artist draws the piece. Revisions are free until you love it.'],
    ['The session', 'Stencil, sterile setup, breaks as needed. Tea is on us.'],
    ['Aftercare & healing', 'You leave with a written plan. Touch-ups are free within 90 days.'],
  ];
  const AC = [
    [
      'Keep the wrap on for 2–4 hours. Wash gently with unscented soap, pat dry, and apply a thin layer of fragrance-free balm 2–3 times a day.',
      'Avoid pools, sun and picking for 3 weeks.',
    ],
    [
      'Rinse with sterile saline twice a day. Do not twist the jewelry or use alcohol or ointments.',
      'Keep hair, phones and pillowcases clean. Downsize the bar when we advise.',
    ],
  ];
  return html`<div><${Hero} sm title="find your ink" text="From “I don’t know yet” to healed skin, in four steps."/>
<div className="wrap"><${Card}><h2>Step 1: Match your vibe</h2><p>Choose your energy</p><${Pick} a=${Object.keys(ENERGY)} v=${e} set=${setE}/><p>Choose your subject</p><${Pick} a=${Object.keys(SUBJ)} v=${s} set=${setS}/><p>Choose placement comfort</p><${Pick} a=${['Hidden & discreet', 'Visible but tasteful', 'Statement piece']} v=${p} set=${setP}/>
${
  r
    ? html`<div className="ledger" style=${{ margin: '1rem 0 0' }}><h3>Your match</h3><div><span>Tattoo style</span><span>${r[0]}</span></div><div><span>Best-fit artist</span><span>${r[1]}</span></div><div><span>Piercing pairing</span><span>${r[2]}</span></div><div><span>Estimated range</span><span>${ENERGY[e]}</span></div><div style=${{ justifyContent: 'center', borderBottom: 0 }}><button className="btn" onClick=${() => {
        setPre({
          artist: r[1],
          service: 'Both',
          note:
            'Style: ' +
            r[0] +
            '. Energy: ' +
            e +
            '. Placement: ' +
            p +
            '. Piercing idea: ' +
            r[2] +
            '.',
        });
        go('contact');
      }}>Take this to booking</button></div></div>`
    : html`<p className="tag">Pick one option in each row to see your match.</p>`
}<//>
<h2 style=${{ marginTop: '3rem' }}>Step 2: The four-stage journey</h2>${J.map((j, i) => html`<div className="step" key=${j[0]}><b>0${i + 1}</b><div><h3>${j[0]}</h3>${j[1]}</div></div>`)}
<div className="pills">${['Tattoo aftercare', 'Piercing aftercare'].map((x, i) => html`<button key=${x} className=${'pill' + (tab == i ? ' on' : '')} onClick=${() => setTab(i)}>${x}</button>`)}</div><${Card}><p>${AC[tab][0]}</p><p>${AC[tab][1]}</p><//>
<h2 style=${{ marginTop: '3rem' }}>Step 3: Questions</h2><div className="pills">${Object.keys(
    FAQ,
  ).map(
    (c) =>
      html`<button key=${c} className=${'pill' + (cat == c ? ' on' : '')} onClick=${() => {
        setCat(c);
        setOq(null);
      }}>${c}</button>`,
  )}</div>
<div className="faq">${FAQ[cat].map((q, i) => html`<div key=${q[0]}><button className="q" aria-expanded=${oq == i} onClick=${() => setOq(oq == i ? null : i)}>${q[0]}<span>${oq == i ? '−' : '+'}</span></button>${oq == i && html`<p>${q[1]}</p>`}</div>`)}</div>
<${Card} style=${{ textAlign: 'center', marginTop: '3rem' }}><h2>Step 4: Ready to begin?</h2><p>Tell us what you have in mind and we will reply within two working days.</p><button className="btn" onClick=${() => go('contact')}>Start your enquiry</button><//></div></div>`;
}
