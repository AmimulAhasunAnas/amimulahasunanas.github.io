import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import {initRum} from './rum.ts';
/* Self-hosted fonts via Fontsource: latin subsets only, only the
   weights in use, zero third-party requests. */
import '@fontsource/inter/latin-400.css';
import '@fontsource/inter/latin-500.css';
import '@fontsource/inter/latin-600.css';
import '@fontsource/oswald/latin-500.css';
import '@fontsource/jetbrains-mono/latin-400.css';
import '@fontsource/jetbrains-mono/latin-500.css';
import './index.css';

/* Hidden-at-rest motion states apply only when JS runs (Hallmark gate 62).
   Added before render; the skeleton covers first paint, so no flash. */
document.documentElement.classList.add('js');

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);

/* Real-user speed tracking (local only, no third-party requests). */
initRum();

/* Browser caching: register the service worker after load so it never
   competes with first paint. Production only. */
if (import.meta.env.PROD && 'serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').catch(() => {
      /* caching is an enhancement, never a requirement */
    });
  });
}
