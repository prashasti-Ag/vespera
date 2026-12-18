import { html } from '../html.js';

export const Scene = ({ pos = '50% 50%', size = 'cover', cls = '', style = {}, children }) =>
  html`<div className=${'scene ' + cls} style=${{ backgroundPosition: pos, backgroundSize: size, ...style }}>${children}</div>`;
export const Hero = ({ sm, title, kicker, text, children, pos }) =>
  html`<${Scene} cls=${'hero' + (sm ? ' sm' : '')} pos=${pos}><div className="div" style=${{ maxWidth: 260 }}>${kicker || '✦'}</div><h1>${title}</h1>${text && html`<p>${text}</p>`}${children}<//>`;
