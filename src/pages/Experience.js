import { html } from '../html.js';
import { Hero, Scene } from '../components/Scene';

export function Experience() {
  const sh = [
    ['Entrance view', '50% 50%', '100%'],
    ['The central chair', '45% 62%', '240%'],
    ['Waiting corner', '0% 85%', '260%'],
    ['Sterilization station', '100% 70%', '280%'],
    ['Pinned flash wall', '85% 15%', '260%'],
  ];
  const T = [
    [
      'Marguerite K.',
      'Fine-line moth, forearm',
      'Lucien',
      'I came in nervous and left feeling like I’d been let in on a secret. Every needle came out of a sealed pouch in front of me.',
    ],
    [
      'Dom R.',
      'Briar sleeve panel',
      'Raven',
      'Seven hours in the chair and the candles never stopped feeling calming. Raven’s healed work is exactly as sharp as her fresh.',
    ],
    [
      'Imogen T.',
      'Helix and daith',
      'Silas',
      'Silas talked me through the gauge, the healing and the jewelry. Gold barbell, no fuss, and it healed perfectly.',
    ],
  ];
  return html`<div><${Hero} sm title="the experience" text="What it is like to walk into vespera, from the first creak of the door."/>
<div className="wrap"><h2>Studio atmosphere</h2><div className="gal">${sh.map((s) => html`<${Scene} key=${s[0]} pos=${s[1]} size=${s[2]}><span>${s[0]}</span><//>`)}</div>
<h2 style=${{ marginTop: '3rem' }}>Pinned notes from clients</h2><div className="grid">${T.map((t) => html`<div className="note" key=${t[0]}><b>${t[0]}</b><br/>${t[1]} with ${t[2]}<p>“${t[3]}”</p></div>`)}</div></div></div>`;
}
