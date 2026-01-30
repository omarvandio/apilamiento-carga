// Archivo principal - punto de entrada de la aplicación

import React from 'react'
import ReactDOM from 'react-dom/client'
import './utils/logger' // Inicializar logger primero para capturar todos los console.log
import App from './components/App'
import './styles/app.css'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
