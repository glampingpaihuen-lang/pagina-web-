import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { App } from './App';
import { store } from './data/store';
import { ContentProvider } from './context/ContentContext';
import './styles/base.css';
import './styles/site.css';
import './styles/motion.css';

store.init().finally(() => {
  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <BrowserRouter>
        <ContentProvider>
          <App />
        </ContentProvider>
      </BrowserRouter>
    </StrictMode>,
  );
});
