# realm-export.json

This file will contain your exported Keycloak realm configuration.

## How to generate it

1. Start Keycloak without the import flag first:
   ```
   docker compose up -d
   ```

2. Go to http://localhost:8080 and log in with admin/admin

3. Create the realm and configuration as described in README.md

4. Export: Realm Settings → Action (top right) → Export
   - Enable "Export clients"
   - Enable "Export groups and roles"
   - Save the file here as `realm-export.json`

5. Restart with import enabled:
   ```
   docker compose down
   docker compose up -d
   ```
