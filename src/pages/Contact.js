import { useState } from 'react';
import { html } from '../html.js';
import { ARTISTS } from '../data/artists';
import { Card, Div } from '../components/Ornaments';
import { Hero, Scene } from '../components/Scene';

export function Contact({ pre }) {
  const [f, setF] = useState({
    name: '',
    email: '',
    phone: '',
    service: pre.service || 'Custom Tattoo',
    artist: pre.artist || 'No preference',
    method: 'Email',
    idea: pre.note || '',
    ok: false,
  });
  const [er, setEr] = useState({});
  const [done, setDone] = useState(false);
  const set = (k, v) => setF({ ...f, [k]: v });
  const sub = () => {
    const e = {};
    if (f.name.trim().length < 2) e.name = 'Please enter your name.';
    if (!/^\S+@\S+\.\S+$/.test(f.email))
      e.email = 'Enter a valid email address, like name@example.com.';
    if (f.idea.trim().length < 10) e.idea = 'Tell us a little more: at least 10 characters.';
    if (!f.ok) e.ok = 'Please agree to the privacy note to continue.';
    setEr(e);
    if (!Object.keys(e).length) setDone(true);
  };
  const Info = ({ t, children }) =>
    html`<div style=${{ marginBottom: '1.2rem' }}><h3 style=${{ color: 'var(--br)', marginBottom: '.1em' }}>${t}</h3>${children}</div>`;
  return html`<div><${Hero} sm title="let’s begin your next chapter" kicker="get in touch" text="Tell us what you imagine. We will help you find the right artist and the right first step."/>
<div className="wrap"><div className="two"><div><h2>Get in touch</h2><${Info} t="Visit the studio">314 Blackwood Alley, London EC1R 3BL<//><${Info} t="Call us">+44 (0) 20 7946 0192<//><${Info} t="Write to us">appointments@vesperatattoo.com<//><${Info} t="Studio hours">Tuesday – Saturday: 12:00 PM – 8:00 PM<br/>Sunday – Monday: Sanctuary closed<//><${Info} t="Follow our work">Instagram ✦ Pinterest ✦ YouTube (@vesperatattoo)<//><${Scene} pos="20% 30%" size="260%" style=${{ height: 190, border: 'var(--bd)', marginBottom: '1rem' }}/><${Card}><h3>What to bring</h3><p>Photo ID, reference images, a snack, and a note of any allergies or medication.</p><//></div>
<${Card}>${
    done
      ? html`<div style=${{ textAlign: 'center', padding: '2rem 0' }}><h2>Your enquiry is sealed</h2><${Div}/><p>Thank you, ${f.name}. We will write to ${f.email} within two working days.</p></div>`
      : html`<div><h2>Send us a message</h2>
<label>Name</label><input value=${f.name} onChange=${(e) => set('name', e.target.value)}/>${er.name && html`<div className="err">${er.name}</div>`}
<label>Email</label><input value=${f.email} onChange=${(e) => set('email', e.target.value)}/>${er.email && html`<div className="err">${er.email}</div>`}
<label>Phone (optional)</label><input value=${f.phone} onChange=${(e) => set('phone', e.target.value)}/>
<label>Service</label><select value=${f.service} onChange=${(e) => set('service', e.target.value)}>${['Custom Tattoo', 'Piercing', 'Consultation', 'Both'].map((x) => html`<option key=${x}>${x}</option>`)}</select>
<label>Preferred artist</label><select value=${f.artist} onChange=${(e) => set('artist', e.target.value)}>${['No preference', 'Lucien', 'Raven', 'Silas'].map((x) => html`<option key=${x}>${x}</option>`)}</select>
<label>Preferred contact method</label><select value=${f.method} onChange=${(e) => set('method', e.target.value)}>${['Email', 'Phone', 'Text message'].map((x) => html`<option key=${x}>${x}</option>`)}</select>
<label>Idea, placement and size</label><textarea rows="4" value=${f.idea} onChange=${(e) => set('idea', e.target.value)}/>${er.idea && html`<div className="err">${er.idea}</div>`}
<label><input type="checkbox" checked=${f.ok} onChange=${(e) => set('ok', e.target.checked)}/>I agree to vespera storing my details to reply to this enquiry.</label>${er.ok && html`<div className="err">${er.ok}</div>`}
<div style=${{ textAlign: 'center' }}><button className="btn" onClick=${sub}>Send your enquiry</button></div></div>`
  }<//></div>
<h2 style=${{ marginTop: '3rem', textAlign: 'center' }}>Choose who to write to</h2><div className="grid">${ARTISTS.map(
    (a) =>
      html`<${Card} key=${a.id} style=${{ textAlign: 'center' }}><h3>${a.id}</h3><div className="tag">${a.role}</div><p>${a.tags.join(' ✦ ')}</p><button className="btn alt" onClick=${() => {
        set('artist', a.id);
        scrollTo({ top: 300, behavior: 'smooth' });
      }}>Select ${a.id}</button><//>`,
  )}</div><h2 style=${{ marginTop: '3rem', textAlign: 'center' }}>What happens next</h2><div className="grid">${[
    ['We reply', 'Within two working days, from a real person, with questions and a rough quote.'],
    [
      'We draw or plan',
      'Your artist sketches the idea, or we confirm your piercing placement and jewelry.',
    ],
    ['You book', 'Pay the £50 deposit, pick a date, and the chair is yours.'],
  ].map(
    (s, i) => html`<${Card} key=${s[0]}><h3>${i + 1}. ${s[0]}</h3><p>${s[1]}</p><//>`,
  )}</div><${Card} style=${{ padding: 0, marginTop: '3rem' }} cls="two"><${Scene} pos="55% 45%" size="300%" style=${{ minHeight: 240 }}/><div style=${{ padding: '2rem' }}><h2>A little note before you visit</h2><p>Come with reference images and an open mind. Eat first, wear loose clothes, and leave the cologne at home. Candles are lit, so please mind your sleeves.</p></div><//>
<h2 style=${{ marginTop: '3rem', textAlign: 'center' }}>Find us in the city</h2><div className="two"><${Card} style=${{ padding: 0 }}><svg viewBox="0 0 400 260" style=${{ width: '100%', display: 'block', background: '#241b17' }} role="img" aria-label="Map of the studio"><g stroke="#4a3a28" strokeWidth="6" fill="none"><path d="M0 70L400 120M0 190L400 150M120 0L160 260M300 0L260 260"/></g><g stroke="#3a2d22" strokeWidth="2"><path d="M0 130H400M210 0V260"/></g><g transform="translate(205,110)"><path d="M0 0q-18-26 0-44a18 18 0 0 1 0 44z" fill="#651E2C" stroke="#A88A55" strokeWidth="2"/><path d="M3-30a8 8 0 1 0 0 14a6 6 0 1 1 0-14z" fill="#E8D9C9"/><text x="14" y="-18" fill="#E8D9C9" fontFamily="UnifrakturMaguntia" fontSize="20">vespera</text></g></svg><//>
<div><h3>Address</h3><p>314 Blackwood Alley, London EC1R 3BL</p><p><b>Nearest Tube:</b> Farringdon / Angel<br/><b>Parking:</b> St. John’s Courtyard</p><a className="btn" href="https://www.google.com/maps/search/?api=1&query=314+Blackwood+Alley+London+EC1R+3BL" target="_blank" rel="noreferrer">Get directions</a></div></div></div></div>`;
}
