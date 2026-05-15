import { useState } from 'react'
import keycloak from '../keycloak.js'

export default function RequestAccess() {
  const username = keycloak.tokenParsed?.preferred_username
  const hasDashboardRole = keycloak.hasRealmRole('dashboard-user')
  const [submitted, setSubmitted] = useState(false)

  if (hasDashboardRole) {
    return (
      <div className="page">
        <div className="card">
          <h1>Request Access</h1>
          <p>
            You already have the <code>dashboard-user</code> role. No access request needed.
          </p>
        </div>
      </div>
    )
  }

  if (submitted) {
    return (
      <div className="page">
        <div className="card">
          <h1>Request Submitted</h1>
          <p>
            Your request for dashboard access has been submitted, <strong>{username}</strong>.
          </p>
          <p className="hint">
            In a real implementation this would call a backend endpoint, authenticated with your
            bearer token, to create an access request in the system.
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="page">
      <div className="card">
        <h1>Request Access</h1>
        <p>
          This page is accessible to all authenticated users regardless of role.
        </p>
        <p>
          Logged in as <strong>{username}</strong>. You do not currently have dashboard access.
        </p>
        <div className="info-box">
          <h3>Your current roles</h3>
          <code>
            {keycloak.tokenParsed?.realm_access?.roles
              ?.filter((r) => !r.startsWith('default-roles') && r !== 'offline_access' && r !== 'uma_authorization')
              .join(', ') || 'none'}
          </code>
        </div>
        <button className="btn-primary" onClick={() => setSubmitted(true)}>
          Request Dashboard Access
        </button>
      </div>
    </div>
  )
}
