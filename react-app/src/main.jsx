import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import keycloak from './keycloak.js'
import './index.css'

keycloak
  .init({
    onLoad: 'login-required',   // redirects to Keycloak login if not authenticated
    checkLoginIframe: false,    // avoids iframe issues in dev
  })
  .then((authenticated) => {
    if (!authenticated) {
      // keycloak.init with login-required handles the redirect automatically
      // this branch is a safeguard
      window.location.reload()
      return
    }

    ReactDOM.createRoot(document.getElementById('root')).render(
      // StrictMode intentionally omitted — keycloak-js init must run exactly once
      <App />
    )
  })
  .catch((err) => {
    console.error('Keycloak init failed:', err)
    document.getElementById('root').innerHTML =
      '<p style="color:red;padding:2rem">Failed to connect to Keycloak. Is it running on port 8080?</p>'
  })
