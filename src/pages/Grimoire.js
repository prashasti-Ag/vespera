import { useState, useRef } from 'react';
import { html } from '../html.js';
import { Hero } from '../components/Scene';

const CHAPTERS = [
  {
    id: 'story',
    num: 'I',
    tab: 'The Story',
    leftTitle: 'The story & the year-round October',
    leftDrop: 'v',
    leftBody: [
      'espera opened in 2019 in a former apothecary on Blackwood Alley. We kept the shelves, the glass bottles and the creaking boards, and filled them with candles and flash.',
      'We believe in being shabby on the walls and surgical on the skin. The room stays October every day because a tattoo should feel like an occasion, not an appointment at a dentist.',
    ],
    rightTitle: 'From the front desk',
    rightBody: [
      'Every floorboard remembers the footsteps of people who walked in nervous and walked out changed. The brass scales behind the counter still hold dried lavender and spare coil springs.',
      'When you push the heavy door open, leave the bright world outside. Here, the light is low, the needles are sterile, and time moves slowly on purpose.',
    ],
    whisperLeft: 'Look closely between the bottles on the third shelf...',
    whisperRight: 'est. 2019 · blackwood alley · no haste, no daylight',
  },
  {
    id: 'artists',
    num: 'II',
    tab: 'The Coven',
    leftTitle: 'Meet the artists',
    leftDrop: 'L',
    leftBody: [
      'ucien met Raven at a bookbinding class and Silas at an after-hours piercing seminar. They opened vespera together with one rule: one person, one chair, no rushing.',
      'Each artist’s own skin and styling reflects what they offer, from Lucien’s sigil linework to Raven’s botanical sleeves and Silas’s blackwork and brass tunnels.',
    ],
    rightTitle: 'Three chairs, three hands',
    rightBody: [
      'Lucien works in silence with a brass lamp pulled low—fine sigils, occult geometry, and sharp black lines that age like ink on vellum.',
      'Raven keeps pressed ferns beside her stencil tray. Silas treats piercing like lockwork: exact anatomy, calm hands, and antique-finish hardware.',
    ],
    whisperLeft: 'Ask Lucien about the moth he hid in the rafters.',
    whisperRight: 'one person · one chair · never rushed',
  },
  {
    id: 'hygiene',
    num: 'III',
    tab: 'Hygiene Oath',
    leftTitle: 'The space & hygiene oath',
    leftDrop: 'S',
    leftBody: [
      'ingle-use sterile needles, opened in front of you. Hospital-grade autoclave sterilization for all reusable tools, every day. Implant-grade titanium and solid gold jewelry only for fresh piercings.',
      'Surfaces are cleaned and barrier-wrapped between every client. The candles are real, but nothing else is left to chance.',
    ],
    rightTitle: 'Shabby walls, surgical steel',
    rightBody: [
      'Every station is broken down completely before you even sit down. Spore-test logs are kept behind the front desk and open to anyone who wants to read them.',
      'The smoke and shadows are theatre. The sterilization protocol is strict medical standard.',
    ],
    whisperLeft: 'Autoclave cycle verified every dawn before opening.',
    whisperRight: 'implant-grade only · zero shortcuts',
  },
  {
    id: 'policies',
    num: 'IV',
    tab: 'Policies',
    leftTitle: 'Studio policies',
    leftDrop: 'A',
    leftBody: [
      'll clients must be 18 or over with valid photo ID. Deposits of £50 hold your date and are non-refundable inside 72 hours. Rescheduling needs 72 hours’ notice.',
      'Parlour etiquette: arrive sober, arrive on time, switch your phone to silent, and bring one guest at most.',
    ],
    rightTitle: 'Parlour etiquette',
    rightBody: [
      'Eat a proper meal before your session and bring water. If you feel faint or need a pause at any point, say the word—the kettle is always on.',
      'By stepping past the curtain, you agree to respect the quiet of the room and the focus of the artists at work.',
    ],
    whisperLeft: 'Late beyond 20 minutes forfeits the chair and deposit.',
    whisperRight: '18+ valid photo ID · £50 deposit · 72h notice',
  },
];

const RUNES = ['✦', '☽', 'v', 'e', 's', 'p', 'e', 'r', 'a', '✧', 'ᚦ', 'ᚱ', 'ᚷ', 'ᛉ', 'ᛟ', '☾'];

export function Grimoire({ go }) {
  const [idx, setIdx] = useState(0);
  const [flipping, setFlipping] = useState(false);
  const stageRef = useRef(null);

  const ch = CHAPTERS[idx];

  const turnTo = (nextIdx) => {
    if (nextIdx === idx || nextIdx < 0 || nextIdx >= CHAPTERS.length) return;
    setFlipping(true);
    setTimeout(() => {
      setIdx(nextIdx);
      setFlipping(false);
    }, 260);
  };

  const onMove = (e) => {
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    el.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  return html`
    <div>
      <${Hero}
        sm
        title="the grimoire"
        text="The studio’s own reference book, left open on the front desk."
      />

      <div className="wrap grimoire-stage" ref=${stageRef} onMouseMove=${onMove}>
        <!-- Candlelight glow following cursor -->
        <div className="candle-glow" aria-hidden="true"></div>

        <!-- Orbiting runes framing the open tome -->
        <div className="rune-ring" aria-hidden="true">
          ${RUNES.map((r, i) => {
            const angle = (i / RUNES.length) * 360;
            return html`
              <span
                key=${i}
                className="rune-char"
                style=${{ '--ang': `${angle}deg`, '--i': i }}
              >
                ${r}
              </span>
            `;
          })}
        </div>

        <!-- Floating margin spirits / symbols that awaken on hover -->
        <div className="peeker peeker-left" aria-hidden="true">👁</div>
        <div className="peeker peeker-right" aria-hidden="true">☽</div>

        <!-- Silk bookmark chapter tabs -->
        <nav className="grim-tabs" aria-label="Grimoire chapters">
          ${CHAPTERS.map(
            (c, i) => html`
              <button
                key=${c.id}
                className=${'grim-tab' + (i === idx ? ' on' : '')}
                onClick=${() => turnTo(i)}
              >
                <span className="tab-num">${c.num}.</span> ${c.tab}
              </button>
            `,
          )}
        </nav>

        <!-- Open Two-Page Book Spread -->
        <div className=${'grimoire-book' + (flipping ? ' is-flipping' : '')}>
          <!-- Antique brass corners -->
          <span className="book-corner tl" aria-hidden="true"></span>
          <span className="book-corner tr" aria-hidden="true"></span>
          <span className="book-corner bl" aria-hidden="true"></span>
          <span className="book-corner br" aria-hidden="true"></span>

          <!-- Left Page -->
          <article className="grim-page grim-left">
            <div className="page-meta">folio ${ch.num} · recto</div>
            <h2>${ch.leftTitle}</h2>
            <p>
              <span className="dropcap">${ch.leftDrop}</span>${ch.leftBody[0]}
            </p>
            <p>${ch.leftBody[1]}</p>
            <p className="whisper">${ch.whisperLeft}</p>
            <div className="page-num">${idx * 2 + 1}</div>
          </article>

          <!-- Center Spine Shadow & Crease -->
          <div className="grim-spine" aria-hidden="true"></div>

          <!-- Right Page -->
          <article className="grim-page grim-right">
            <div className="page-meta">folio ${ch.num} · verso</div>
            <h3>${ch.rightTitle}</h3>
            ${ch.rightBody.map((line, i) => html`<p key=${i}>${line}</p>`)}
            <p className="whisper">${ch.whisperRight}</p>

            <div className="grim-controls">
              <button
                className="grim-nav-btn"
                disabled=${idx === 0}
                onClick=${() => turnTo(idx - 1)}
              >
                ← Prev
              </button>

              ${idx === CHAPTERS.length - 1
                ? html`
                    <button
                      className="wax-seal"
                      onClick=${() => (go ? go('contact') : null)}
                    >
                      Seal & Book
                    </button>
                  `
                : html`
                    <button className="btn" onClick=${() => turnTo(idx + 1)}>
                      Turn Page
                    </button>
                  `}
            </div>
            <div className="page-num">${idx * 2 + 2}</div>
          </article>
        </div>

        <!-- Hanging Burgundy Ribbon -->
        <div className="grim-ribbon" aria-hidden="true"></div>
      </div>
    </div>
  `;
}
