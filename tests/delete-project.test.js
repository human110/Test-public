const assert = require("node:assert/strict");
const { test } = require("node:test");
const handler = require("../api/delete-project");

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

test("allows only POST requests", async () => {
  const response = makeResponse();
  await handler({ method: "GET" }, response);
  assert.equal(response.statusCode, 405);
  assert.equal(response.headers.Allow, "POST");
});

test("rejects malformed JSON and invalid project ids", async () => {
  const malformed = makeResponse();
  await handler({ method: "POST", body: "{" }, malformed);
  assert.equal(malformed.statusCode, 400);

  const mainProject = makeResponse();
  await handler({ method: "POST", body: { projectId: "main" } }, mainProject);
  assert.equal(mainProject.statusCode, 400);
});

test("requires a Firebase ID token before project deletion", async () => {
  const response = makeResponse();
  await handler({ method: "POST", body: { projectId: "project_123" } }, response);
  assert.equal(response.statusCode, 401);
});
