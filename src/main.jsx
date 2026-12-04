import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import './index.css';

// Each HTML entry sets <body data-page="…"> — App renders the matching page.
const page = document.body.dataset.page || 'home';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App page={page} />
  </StrictMode>
);
