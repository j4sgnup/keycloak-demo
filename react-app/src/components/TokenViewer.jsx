import keycloak from '../keycloak.js'

export default function TokenViewer() {
  const token = keycloak.tokenParsed

  if (!token) return null

  const claims = {
    sub: token.sub,
    preferred_username: token.preferred_username,
    email: token.email,
    roles: token.realm_access?.roles ?? [],
    expires: new Date(token.exp * 1000).toLocaleTimeString(),
    issued_at: new Date(token.iat * 1000).toLocaleTimeString(),
    issuer: token.iss,
  }

  return (
    <div className="token-viewer">
      <h3>Decoded JWT Claims</h3>
      <table>
        <tbody>
          {Object.entries(claims).map(([key, value]) => (
            <tr key={key}>
              <td className="claim-key">{key}</td>
              <td className="claim-value">
                {Array.isArray(value) ? (
                  <span>{value.join(', ') || 'none'}</span>
                ) : (
                  <span>{String(value)}</span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
