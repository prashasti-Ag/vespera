import { html } from '../html.js';

export function Art({ s, k = 0, img, alt = '' }) {
  if (img) {
    return html`<img
      className="art"
      src=${img}
      alt=${alt}
      style=${{ aspectRatio: '1 / 1', objectFit: 'cover' }}
    />`;
  }
  const n = (s + k) % 4,
    c = '#E8D9C9';
  return html`<svg className="art" viewBox="0 0 200 200" fill="none" stroke=${c} strokeWidth="1.3"><rect width="200" height="200" fill=${['#241c1e', '#1d1719', '#27201e', '#1a1517'][s % 4]} stroke="none"/><circle cx="100" cy="100" r="78" stroke="#A88A55" opacity=".6"/>
${n == 0 ? html`<g><path d="M100 50a40 40 0 1 0 28 68a32 32 0 1 1-28-68z"/><path d="M100 120l-40-28 40 6 40-6z"/><circle cx="100" cy="100" r="4"/></g>` : n == 1 ? html`<g>${[0, 60, 120, 180, 240, 300].map((a) => html`<ellipse key=${a} cx="100" cy="68" rx="14" ry="30" transform=${'rotate(' + a + ' 100 100)'}/>`)}<circle cx="100" cy="100" r="8" fill="#651E2C"/></g>` : n == 2 ? html`<g><path d="M100 36l56 40v48l-56 40-56-40V76z"/><path d="M100 60l34 24v32l-34 24-34-24V84z"/><path d="M44 76l112 48M156 76L44 124M100 36v128"/></g>` : html`<g><path d="M30 100q70-60 140 0q-70 60-140 0z"/><circle cx="100" cy="100" r="20"/><circle cx="100" cy="100" r="7" fill="#651E2C"/><path d="M100 40v-14M60 54l-8-10M140 54l8-10"/></g>`}</svg>`;
}
