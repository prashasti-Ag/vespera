import { useEffect } from 'react';
import { html } from '../html.js';
import { Card } from './Ornaments';

export function Modal({ onClose, children }) {
  useEffect(() => {
    const f = (e) => e.key == 'Escape' && onClose();
    addEventListener('keydown', f);
    return () => removeEventListener('keydown', f);
  }, []);
  return html`<div className="mod" onClick=${onClose}><${Card} onClick=${(e) => e.stopPropagation()} style=${{ marginTop: '2vh' }}><button className="x-close" onClick=${onClose} aria-label="Close">✕</button>${children}<//></div>`;
}
