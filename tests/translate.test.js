const assert = require("node:assert/strict");
const { test } = require("node:test");
const handler = require("../api/translate");

function makeResponse() {
  return {
    headers: {},
    setHeader(name, value) {
      this.headers[name] = value;
    },
    status(code) {
      this.statusCode = code;
      return this;
    },
    json(body) {
      this.body = body;
      return this;
    }
  };
}

test("translates English terms and preserves text already in the target language", async () => {
  const originalFetch = global.fetch;
  const requestedPairs = [];
  global.fetch = async url => {
    const parsed = new URL(url);
    requestedPairs.push(parsed.searchParams.get("langpair"));
    return {
      ok: true,
      async json() {
        return { responseStatus: 200, responseData: { translatedText: "आम" } };
      }
    };
  };

  try {
    const response = makeResponse();
    await handler({ method: "POST", body: { target: "hi", texts: ["Mango", "आम"] } }, response);
    assert.equal(response.statusCode, 200);
    assert.deepEqual(response.body.translations, ["आम", "आम"]);
    assert.deepEqual(requestedPairs, ["en|hi"]);
  } finally {
    global.fetch = originalFetch;
  }
});

test("rejects unsupported language and oversized batches", async () => {
  const unsupported = makeResponse();
  await handler({ method: "POST", body: { target: "fr", texts: ["Mango"] } }, unsupported);
  assert.equal(unsupported.statusCode, 400);

  const oversized = makeResponse();
  await handler({ method: "POST", body: { target: "bn", texts: Array(6).fill("Mango") } }, oversized);
  assert.equal(oversized.statusCode, 400);
});

test("returns translations for several target languages in one request", async () => {
  const originalFetch = global.fetch;
  const pairs = [];
  global.fetch = async url => {
    const parsed = new URL(url);
    const pair = parsed.searchParams.get("langpair");
    pairs.push(pair);
    return {
      ok: true,
      async json() {
        return { responseStatus: 200, responseData: { translatedText: `${pair}-Mango` } };
      }
    };
  };
  try {
    const response = makeResponse();
    await handler({ method: "POST", body: { targets: ["en", "ar", "bn", "hi"], texts: ["Mango"] } }, response);
    assert.equal(response.statusCode, 200);
    assert.deepEqual(response.body.translationsByTarget, {
      en: ["Mango"],
      ar: ["en|ar-Mango"],
      bn: ["en|bn-Mango"],
      hi: ["en|hi-Mango"]
    });
    assert.deepEqual(pairs.sort(), ["en|ar", "en|bn", "en|hi"]);
  } finally {
    global.fetch = originalFetch;
  }
});

test("reports provider outages instead of returning untranslated success", async () => {
  const originalFetch = global.fetch;
  const originalError = console.error;
  global.fetch = async () => ({ ok: false, status: 503 });
  console.error = () => {};
  try {
    const response = makeResponse();
    await handler({ method: "POST", body: { target: "ar", texts: ["Mango"] } }, response);
    assert.equal(response.statusCode, 502);
    assert.match(response.body.error, /unavailable or rate-limited/);
  } finally {
    global.fetch = originalFetch;
    console.error = originalError;
  }
});
