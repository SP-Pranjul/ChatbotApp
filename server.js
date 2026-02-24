const express = require('express');
const app = express();
app.use(express.json());

// Default target is your Fabric GraphQL endpoint. You can also set GRAPHQL_ENDPOINT env var.
const TARGET = process.env.GRAPHQL_ENDPOINT || 'https://99b3a51d60534ef3bbb1d178e84d73d4.z99.graphql.fabric.microsoft.com/v1/workspaces/99b3a51d-6053-4ef3-bbb1-d178e84d73d4/graphqlapis/bc81089e-cf68-4f17-aff2-99f6119f8072/graphql';
const PORT = process.env.PROXY_PORT || 3001;

app.post('/api/graphql', async (req, res) => {
  try {
    const fetchFn = globalThis.fetch || (await import('node-fetch')).then(m => m.default);

    const headers = { 'Content-Type': 'application/json' };
    if (process.env.API_BEARER) headers['Authorization'] = `Bearer ${process.env.API_BEARER}`;
    if (process.env.API_KEY) headers['x-api-key'] = process.env.API_KEY;

    const r = await fetchFn(process.env.GRAPHQL_ENDPOINT || TARGET, {
      method: 'POST',
      headers,
      body: JSON.stringify(req.body),
    });

    const text = await r.text();
    res.status(r.status).send(text);
  } catch (err) {
    console.error(err);
    res.status(500).send({ error: err.message });
  }
});

app.listen(PORT, () => console.log(`Proxy listening on http://localhost:${PORT}`));
