import { useState, useEffect, useRef } from 'react';
import { html } from './html.js';
import { ROUTES } from './data/routes';
import { Corners } from './components/Ornaments';
import { Home } from './pages/Home';
import { Artists } from './pages/Artists';
import { Tattoos } from './pages/Tattoos';
import { Piercing } from './pages/Piercing';
import { Experience } from './pages/Experience';
import { Find } from './pages/FindYourInk';
import { Grimoire } from './pages/Grimoire';
import { Contact } from './pages/Contact';

export function App() {
  const [route, setRoute] = useState(location.hash.slice(1) || 'home');
  const [sc, setSc] = useState(false);
  const [open, setOpen] = useState(false);
  const [pre, setPre] = useState({});
  const [snd, setSnd] = useState(false);
  const au = useRef();
  useEffect(() => {
    const h = () => {
      setRoute(location.hash.slice(1) || 'home');
      setOpen(false);
      scrollTo(0, 0);
    };
    const s = () => setSc(scrollY > 30);
    addEventListener('hashchange', h);
    addEventListener('scroll', s);
    return () => {
      removeEventListener('hashchange', h);
      removeEventListener('scroll', s);
    };
  }, []);
  const go = (r) => {
    location.hash = r === 'home' ? '' : r;
    if (r === 'home') setRoute('home');
  };
  const toggle = () => {
    try {
      if (!au.current) {
        const c = new (window.AudioContext || window.webkitAudioContext)(),
          g = c.createGain();
        g.gain.value = 0;
        g.connect(c.destination);
        [55, 82.4, 110.2].forEach((fr, i) => {
          const o = c.createOscillator();
          o.type = 'sawtooth';
          o.frequency.value = fr;
          const l = c.createBiquadFilter();
          l.type = 'lowpass';
          l.frequency.value = 220;
          o.connect(l);
          l.connect(g);
          o.start();
        });
        au.current = { c, g };
      }
      const { c, g } = au.current;
      if (!snd) {
        c.resume();
        g.gain.setTargetAtTime(0.04, c.currentTime, 0.5);
      } else g.gain.setTargetAtTime(0, c.currentTime, 0.3);
      setSnd(!snd);
    } catch (e) {}
  };
  const P =
    {
      home: Home,
      artists: Artists,
      tattoos: Tattoos,
      piercing: Piercing,
      experience: Experience,
      'find-your-ink': Find,
      'the-grimoire': Grimoire,
      contact: Contact,
    }[route] || Home;
  const links = ROUTES.map((r, i) => [
    html`<a key=${r[0]} className=${route == r[0] ? 'on' : ''} onClick=${() => go(r[0])} href=${'#' + r[0]}>${r[1]}</a>`,
    i < 6 && html`<span key=${'s' + i} className="st">✦</span>`,
  ]);
  return html`<div><header className=${sc ? 'sc' : ''}><button className="wm" onClick=${() => go('home')} aria-label="vespera home"><i>✦</i>vespera</button><nav className=${open ? 'open' : ''}>${links}</nav><span className="moon" title="vespera">☾</span><button className="burger" onClick=${() => setOpen(!open)} aria-label="Menu">${open ? '✕' : '☰'}</button></header>
<main><${P} go=${go} setPre=${setPre} pre=${pre}/></main>
<footer><${Corners}/><div className="wm" style=${{ cursor: 'default' }}><i>✦</i>vespera</div><p style=${{ fontStyle: 'italic' }}>Ink your alter ego.</p><div className="fl">${ROUTES.map((r, i) => [html`<a key=${r[0]} onClick=${() => go(r[0])}>${r[1]}</a>`, i < 6 && html`<span key=${'f' + i} style=${{ color: 'var(--br)' }}>✦</span>`])}</div>
<small>appointments@vesperatattoo.com ✦ +44 (0) 20 7946 0192 ✦ 314 Blackwood Alley, London</small><small style=${{ margin: '.5rem 0' }}>Instagram ✦ Pinterest ✦ YouTube</small><small>© 2026 vespera. All rights reserved.</small></footer>
<button className="aud" onClick=${toggle} aria-pressed=${snd}>${snd ? '♪ ambience on' : '♪ ambience off'}</button></div>`;
}
