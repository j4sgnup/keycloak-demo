import { Link } from 'react-router-dom'
import keycloak from '../keycloak.js'

export default function Nav() {
  const username = keycloak.tokenParsed?.preferred_username

  return (
    <nav className="nav">
      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/dashboard">Dashboard</Link>
        <Link to="/request-access">Request Access</Link>
      </div>
      <div className="nav-user">
        <span>{username}</span>
        <button
          onClick={() =>
            keycloak.logout({ redirectUri: window.location.origin })
          }
        >
          Logout
        </button>
      </div>
    </nav>
  )
}
