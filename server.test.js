const { test, after } = require("node:test");
const assert = require("node:assert");
const server = require("./server.js");

after(() => server.close());

test("the home page loads", async () => {
  const response = await fetch("http://localhost:3000");
  const page = await response.text();

  assert.strictEqual(response.status, 200);
  assert.match(page, /<h1>/);
});
