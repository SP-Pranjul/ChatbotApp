# ChatbotApp

A minimal static Chatbot UI that sends a GraphQL request to the provided endpoint.

## What this contains

- `index.html` - main UI
- `styles.css` - styling to match the provided design
- `app.js` - small client script that posts questions to the GraphQL endpoint and displays the returned JSON or extracted response
- `package.json` - tiny helper script to run a static server via `npx http-server`

## Run locally

1. In a terminal, open this folder:

```powershell
cd c:\Users\v-pranjulk\Projects\ChatbotApp
```

2. Serve the folder:

```powershell
npm run start
```

3. Open http://localhost:3000 in your browser.

## Run proxy (for endpoints that require auth or to avoid CORS)

1. Set environment variables for the proxy. Example (PowerShell):

```powershell
$env:API_BEARER = 'YOUR_BEARER_TOKEN'
# or
$env:API_KEY = 'YOUR_API_KEY'
# optionally override endpoint or port:
$env:GRAPHQL_ENDPOINT = 'https://<your-fabric-endpoint>'
$env:PROXY_PORT = '3001'
```

2. Start the proxy in the project folder:

```powershell
npm run proxy
```

3. In a separate terminal, start the static site:

```powershell
npm run start
```

4. Open http://localhost:3000. The client is already configured to POST to `/api/graphql`, which the proxy forwards to the Fabric endpoint with your auth header.

## Notes

- The app performs a POST to the GraphQL endpoint at:

```
https://99b3a51d60534ef3bbb1d178e84d73d4.z99.graphql.fabric.microsoft.com/v1/workspaces/99b3a51d-6053-4ef3-bbb1-d178e84d73d4/graphqlapis/87e92ce8-1f9b-49e6-9f4d-4164e1fb331b/graphql
```

- If the endpoint requires authentication (API key or bearer token), add the appropriate headers in `app.js`.
- The frontend attempts a common mutation shape; depending on your GraphQL schema you may need to adjust the `gql` string in `app.js` to match the actual operation name and return fields.

- If you want I can:
- Add an Express proxy that injects required auth headers (safer for secrets) — already added; run `npm run proxy` and set `API_BEARER` or `API_KEY`.
- Try different GraphQL operation shapes automatically and present the best result
- Integrate with your MSSQL data if you want server-side logging of questions
