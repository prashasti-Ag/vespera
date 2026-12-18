import ReactDOM from 'react-dom/client';
import { html } from './html.js';
import { App } from './App.js';
import './styles/global.css';
import { playSfx } from './sfx.js';


ReactDOM.createRoot(document.getElementById('root')).render(html`<${App} />`);

document.addEventListener('click', (e) => {
  const el = e.target.closest('button, a, .pill, summary');
  if (!el) return;
  if (el.classList.contains('btn')) playSfx('seal');
  else if (el.classList.contains('pill')) playSfx('page');
  else playSfx('click');
});
