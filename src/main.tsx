// Lets the Prompify builder show a picture of this app in the project list; inert elsewhere.
import './prompify-preview';
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import '@fontsource-variable/inter'
import './globals.css'
import './theme.css'

import App from './App'
import { ThemeProvider } from './components/theme-provider'
import { SITE } from './config/site'

document.title = SITE.title

createRoot(document.getElementById('root')!).render(
    <StrictMode>
        <ThemeProvider>
            <App />
        </ThemeProvider>
    </StrictMode>
)
