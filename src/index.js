import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { HashRouter as Router } from 'react-router-dom';

// Set background image as CSS variable — keeps the asset out of webpack's pipeline
document.documentElement.style.setProperty(
  '--side-bg',
  `url(${process.env.PUBLIC_URL}/assets/background.png)`
);

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <Router> {/* Wrap App with HashRouter */}
      <App />
    </Router>
  </React.StrictMode>
);
