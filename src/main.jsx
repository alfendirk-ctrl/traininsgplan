import '@fontsource-variable/archivo';
import React from 'react'
import ReactDOM from 'react-dom/client'
import './index.css'
import App, { ErrorBoundary } from './App.jsx'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ErrorBoundary>
      <App />
    </ErrorBoundary>
  </React.StrictMode>
)
