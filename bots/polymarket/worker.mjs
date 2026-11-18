// Step 1: public market reader. Cannot place orders.
async function scan() {
  const url = "https://gateway.polymarket.us/v1/markets?closed=false&limit=10";
  const response = await fetch(url, {
    signal: AbortSignal.timeout(10000),
    headers: { Accept: "application/json" }
  });
  if (!response.ok) throw new Error("Polymarket returned HTTP " + response.status);
  const data = await response.json();
  if (!Array.isArray(data.markets)) throw new Error("Unexpected market data");
  const markets = data.markets.filter(m => m.active && !m.closed);
  const lines = [
    "POLYMARKET BOT — CONNECTION TEST",
    "Build: GitHub connection verified — reader-v2",
    "Checked: " + new Date().toISOString(),
    "Mode: read-only. No trades.",
    "Prices are displayed quotes, not guaranteed fills.",
    ""
  ];
  for (const market of markets) {
    lines.push(market.title || market.question || market.slug);
    for (const side of market.marketSides || []) {
      const raw = side.quote?.value ?? side.price;
      const price = raw == null || raw === "" ? NaN : Number(raw);
      lines.push("  " + side.description + ": " +
        (Number.isFinite(price) ? (price * 100).toFixed(1) + " cents" : "unavailable"));
    }
    lines.push("");
  }
  if (!markets.length) lines.push("No active markets in this response.");
  return lines.join("\n");
}

export default {
  async fetch(request) {
    if (!["GET", "HEAD"].includes(request.method)) {
      return new Response("Use GET", { status: 405 });
    }
    try {
      return new Response(await scan(), {
        headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" }
      });
    } catch (error) {
      return new Response("Market check failed: " + error.message, {
        status: 502,
        headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" }
      });
    }
  },
  async scheduled() {
    console.log(await scan());
  }
};
