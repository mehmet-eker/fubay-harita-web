import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import { LenisProvider } from './lib/lenis'
import { isSafari } from './lib/device'
import './styles/index.css'

// Tarayıcının (özellikle mobilde) eski kaydırma konumunu geri yüklemesini engelle;
// sayfa geçişlerinde konumu biz yönetiyoruz.
// Safari'ye özel CSS hafifletmeleri için (index.css → html.safari)
if (isSafari) document.documentElement.classList.add('safari')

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
