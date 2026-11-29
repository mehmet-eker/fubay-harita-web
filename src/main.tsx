import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import { LenisProvider } from './lib/lenis'
import './styles/index.css'

// Tarayıcının (özellikle mobilde) eski kaydırma konumunu geri yüklemesini engelle;
// sayfa geçişlerinde konumu biz yönetiyoruz.
if ('scrollRestoration' in history) history.scrollRestoration = 'manual'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <LenisProvider>
        <App />
      </LenisProvider>
    </BrowserRouter>
  </StrictMode>,
)
