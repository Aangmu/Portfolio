// main.jsx – the entry point. Vite runs this file first.
// It loads our styles and puts the <App /> component into the page.

import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

// Fonts, installed with npm and bundled with the site (no Google Fonts request).
// Only the weights we use are imported, to keep the site light.
import '@fontsource/cormorant-garamond/400-italic.css'
import '@fontsource/cormorant-garamond/500.css'
import '@fontsource/cormorant-garamond/500-italic.css'
import '@fontsource/inter/400.css'
import '@fontsource/inter/500.css'

// Order matters: variables first, so the other files can use them.
import './styles/variables.css'
import './styles/global.css'
import './styles/book.css'
import './styles/pages.css'
import './styles/animations.css'

import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
