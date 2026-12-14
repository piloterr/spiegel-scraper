// Der Spiegel Article API – Node.js example (Node 18+, native fetch, ES module)
// Usage: PILOTERR_API_KEY=your-key node article.mjs

const params = new URLSearchParams({
  "query": "https://www.spiegel.de/ausland/polen-drei-jahrzehnte-dauerboom-frueher-osten-heute-westen-a-704b1cd4-fa78-40e1-bab5-e1d8acd855c7",
});

const response = await fetch(`https://api.piloterr.com/v2/spiegel/article?${params}`, {
  headers: { "x-api-key": process.env.PILOTERR_API_KEY },
  signal: AbortSignal.timeout(120_000),
});

if (!response.ok) {
  console.error(`Piloterr error ${response.status}: ${await response.text()}`);
  process.exit(1);
}

console.log(JSON.stringify(await response.json(), null, 2));
