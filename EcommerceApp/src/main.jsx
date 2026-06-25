import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './App.css'
import App from './App.jsx'
import Home from './Home.jsx'
import About from './about.jsx'
import Products from './products.jsx'
createRoot(document.getElementById('root')).render(
  <>
  <StrictMode>
    <App />
  </StrictMode>
  </>
)
