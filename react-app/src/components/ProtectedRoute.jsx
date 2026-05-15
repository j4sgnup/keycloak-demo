import keycloak from '../keycloak.js'

export default function ProtectedRoute({ requiredRole, children }) {
  const hasRole = keycloak.hasRealmRole(requiredRole)

  if (!hasRole) {
    return (
      <div className="page">
        <div className="card error-card">
          <h2>Access Denied</h2>
          <p>
            You need the <code>{requiredRole}</code> role to view this page.
          </p>
          <p className="hint">
            Logged in as <strong>{keycloak.tokenParsed?.preferred_username}</strong> with
            roles: <code>{keycloak.tokenParsed?.realm_access?.roles?.join(', ') || 'none'}</code>
          </p>
        </div>
      </div>
    )
  }

  return children
}
