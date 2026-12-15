import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

// Fonts shared by both versions (installed from npm, no Google Fonts needed)
import '@fontsource/cormorant-garamond/latin-500.css'
import '@fontsource/cormorant-garamond/latin-600.css'
import '@fontsource/cormorant-garamond/latin-500-italic.css'
import '@fontsource/dm-sans/latin-400.css'
import '@fontsource/dm-sans/latin-500.css'
import '@fontsource/caveat/latin-500.css'
import '@fontsource/courier-prime/latin-400.css'

import Root from './Root.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Root />
  </StrictMode>,
)
