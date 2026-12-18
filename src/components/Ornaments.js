import { html } from '../html.js';

export function Corners() {
  return ['c1', 'c2', 'c3', 'c4'].map(
    (c) =>
      html`<span key=${c} className=${'cn ' + c}><svg viewBox="0 0 40 40"><path d="M2 38V10Q2 2 10 2h28M8 38V16Q8 8 16 8h22M14 14q6 0 6 6"/><circle cx="12" cy="12" r="2"/></svg></span>`,
  );
}
export const Card = ({ children, cls = '', ...r }) =>
  html`<div className=${'card ' + cls} ...${r}><${Corners}/>${children}</div>`;
export const Div = () => html`<div className="div">✦</div>`;
