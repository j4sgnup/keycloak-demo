import keycloak from '../keycloak.js'

export default function Dashboard() {
  const username = keycloak.tokenParsed?.preferred_username

  return (
    <div className="page">
      <div className="card">
        <h1>Dashboard</h1>
        <p>
          This page is only visible to users with the <code>dashboard-user</code> realm role.
        </p>
        <p>
          Logged in as <strong>{username}</strong>.
        </p>
        <div className="info-box">
          <h3>How access is checked</h3>
          <p>
            The <code>ProtectedRoute</code> component calls{' '}
            <code>keycloak.hasRealmRole('dashboard-user')</code> before rendering this page.
            The role is read directly from the decoded JWT — no extra network call required.
          </p>
        </div>
      </div>
    </div>
  )
}
