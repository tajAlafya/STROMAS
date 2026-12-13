import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { HelmetProvider } from 'react-helmet-async'
import { SitePreferencesProvider } from './context/SitePreferences'
import './index.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <HelmetProvider>
      <BrowserRouter basename={import.meta.env.BASE_URL}>
        <SitePreferencesProvider>
          <App />
        </SitePreferencesProvider>
      </BrowserRouter>
    </HelmetProvider>
  </StrictMode>,
)
