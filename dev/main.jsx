import React from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { App } from './src/App.jsx';
import './src/App.css';

const el = document.getElementById('root');
const app = (
  <React.StrictMode>
    <App url={window.location.pathname} />
  </React.StrictMode>
);

if (el.dataset.prerender === '1') {
  hydrateRoot(el, app);
} else {
  createRoot(el).render(app);
}
