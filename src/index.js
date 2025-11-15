import React from 'react';
import { createRoot } from 'react-dom/client';
import './App.css';
import App from './App';
import * as serviceWorkerRegistration from './serviceWorkerRegistration';

const root = createRoot(document.getElementById('root'));
root.render(<App />);

// register service worker for PWA
serviceWorkerRegistration.register();
