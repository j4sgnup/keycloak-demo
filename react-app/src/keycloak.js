import Keycloak from 'keycloak-js'

// Initialised outside the React tree to avoid StrictMode double-invoke issues
const keycloak = new Keycloak({
  url: 'http://localhost:8080',
  realm: 'demo-realm',
  clientId: 'demo-app',
})

export default keycloak
