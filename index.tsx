import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import AcademyPage from './components/AcademyPage';
import ResearchPage from './components/ResearchPage';
import ProductPage from './components/ProductPage';
import ClientsPage from './components/ClientsPage';
import './index.css';

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error("Could not find root element to mount to");
}

const root = createRoot(rootElement);
root.render(
  <React.StrictMode>
    {(() => {
      const path = window.location.pathname.replace(/\/+$/, '');
      if (path === '/academy') return <AcademyPage />;
      if (path === '/research') return <ResearchPage />;
      if (path === '/product') return <ProductPage />;
      if (path === '/who') return <ClientsPage />;
      return <App />;
    })()}
  </React.StrictMode>
);

requestAnimationFrame(() => {
  document.documentElement.classList.add('app-ready');
  window.setTimeout(() => {
    document.getElementById('initial-loader')?.remove();
  }, 250);
});
