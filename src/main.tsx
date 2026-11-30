import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import { WinUIProvider } from '@/components/WinUIProvider'
import App from './App.tsx'
import './index.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <WinUIProvider>
        <App />
      </WinUIProvider>
    </BrowserRouter>
  </StrictMode>,
)
