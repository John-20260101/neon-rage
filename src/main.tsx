import { createRoot } from 'react-dom/client';
import App from './App';
import './index.css';

// StrictMode is intentionally omitted: the canvas engine owns a single imperative rAF loop.
createRoot(document.getElementById('root')!).render(<App />);
