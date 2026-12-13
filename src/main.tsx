import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { AppProvider } from './hooks/AppProvider.tsx'


// main.tsx only starts React. It finds #root and renders <App /> into it.
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {/*Any component inside App can read state or dispatch actions directly 
    without props or importing a global store */}
    <AppProvider>
      <App />
    </AppProvider>
  </StrictMode>,
)
