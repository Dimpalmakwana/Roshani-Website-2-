import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './styles/bootstrap.min.css';
import './styles/styles.css';
import './styles/extra.css';
import './styles/consultancy.css';
import './styles/software.css';
import './styles/leadership.css';
import './styles/auth.css';
import './styles/specular-button.css';
import './styles/overrides.css';
import App from './App.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
);
