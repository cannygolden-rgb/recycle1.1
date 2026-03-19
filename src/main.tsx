import React from 'react';
import ReactDOM from 'react-dom/client';
import Index from './pages/Index';
import SmoothScroll from './components/SmoothScroll';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <SmoothScroll>
      <Index />
    </SmoothScroll>
  </React.StrictMode>
);
