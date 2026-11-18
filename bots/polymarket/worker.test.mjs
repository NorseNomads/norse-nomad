import test from "node:test";
import assert from "node:assert/strict";
import worker from "./worker.mjs";

test("reads only public data and handles inactive markets and missing quotes", async t => {
  t.mock.method(globalThis, "fetch", async (url, options) => {
    assert.equal(new URL(url).origin, "https://gateway.polymarket.us");
    assert.equal(options.method ?? "GET", "GET");
    assert.equal(options.headers.Authorization, undefined);
    return Response.json({markets:[
      {active:true,closed:false,title:"Example",marketSides:[
        {description:"Yes",price:"0.42"},{description:"No",price:null}]},
      {active:true,closed:true,title:"Closed market"},
      {active:false,closed:false,title:"Inactive market"}
    ]});
  });
  const response = await worker.fetch(new Request("https://bot.test"));
  const text = await response.text();
  assert.equal(response.status, 200);
  assert.match(text, /Yes: 42.0 cents/);
  assert.match(text, /No: unavailable/);
  assert.doesNotMatch(text, /Closed market|Inactive market/);
  assert.equal(response.headers.get("Cache-Control"), "no-store");
});

test("refuses POST without contacting an exchange", async t => {
  t.mock.method(globalThis, "fetch", () => { throw new Error("Unexpected request"); });
  assert.equal((await worker.fetch(new Request("https://bot.test",{method:"POST"}))).status, 405);
});

test("upstream failures are errors, not successful empty scans", async t => {
  t.mock.method(globalThis, "fetch", async () => new Response("", {status:429}));
  const response = await worker.fetch(new Request("https://bot.test"));
  assert.equal(response.status, 502);
  assert.match(await response.text(), /HTTP 429/);
});

test("rejects unexpected upstream schema", async t => {
  t.mock.method(globalThis, "fetch", async () => Response.json({unexpected:[]}));
  const response = await worker.fetch(new Request("https://bot.test"));
  assert.equal(response.status, 502);
  assert.match(await response.text(), /Unexpected market data/);
});

test("scheduled scans log results and propagate failures", async t => {
  const log = t.mock.method(console, "log", () => {});
  t.mock.method(globalThis, "fetch", async () => Response.json({markets:[]}));
  await worker.scheduled();
  assert.match(log.mock.calls[0].arguments[0], /No active markets/);
  globalThis.fetch = async () => new Response("", {status:503});
  await assert.rejects(worker.scheduled(), /HTTP 503/);
});
