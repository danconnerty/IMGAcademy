import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import AcademyPage from './components/AcademyPage';
import './index.css';

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error("Could not find root element to mount to");
}

const root = createRoot(rootElement);
root.render(
  <React.StrictMode>
    {window.location.pathname.replace(/\/+$/, '') === '/academy' ? <AcademyPage /> : <App />}
  </React.StrictMode>
);

requestAnimationFrame(() => {
  document.documentElement.classList.add('app-ready');
  window.setTimeout(() => {
    document.getElementById('initial-loader')?.remove();
  }, 250);
});
