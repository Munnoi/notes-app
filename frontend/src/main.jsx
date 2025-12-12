/**
 * Main Entry Point for React Application
 * This file bootstraps the React app and renders it to the DOM
 */

// Import React library
import React from 'react'

// Import ReactDOM for rendering React components to the browser DOM
import ReactDOM from 'react-dom/client'

// Import the root App component
import App from './App.jsx'

// Import global styles
import './index.css'

// Create a root for the React application
// This uses the new React 18 createRoot API for concurrent features
// document.getElementById('root') finds the div in index.html
ReactDOM.createRoot(document.getElementById('root')).render(
  // StrictMode is a development tool that:
  // - Identifies unsafe lifecycles
  // - Warns about deprecated API usage
  // - Detects unexpected side effects
  // It doesn't affect the production build
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
