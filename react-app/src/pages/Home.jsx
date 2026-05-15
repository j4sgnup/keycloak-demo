import keycloak from '../keycloak.js'
import TokenViewer from '../components/TokenViewer.jsx'

export default function Home() {
  const username = keycloak.tokenParsed?.preferred_username
  const roles = keycloak.tokenParsed?.realm_access?.roles ?? []
  const hasDashboardRole = keycloak.hasRealmRole('dashboard-user')

  return (
    <div className="page">
      <div className="card">
        <h1>Welcome, {username}</h1>
        <p>You are authenticated via Keycloak.</p>
        <div className="role-badges">
          {roles
            .filter((r) => !r.startsWith('default-roles') && r !== 'offline_access' && r !== 'uma_authorization')
            .map((role) => (
              <span key={role} className={`badge ${role === 'dashboard-user' ? 'badge-green' : 'badge-blue'}`}>
                {role}
              </span>
            ))}
        </div>
        {!hasDashboardRole && (
          <p className="hint">
            You don't have the <code>dashboard-user</code> role. Try navigating to Dashboard to see access denied.
          </p>
        )}
      </div>
      <TokenViewer />
    </div>
  )
}
