import test from "node:test";
import assert from "node:assert/strict";
import worker from "./worker.js";
const sample = {
  name: "A",
  email: "test@example.com",
  budget: "Flexible",
  timeline: "June",
  service: "Design",
  brief: "Test requirements",
};
for (const [name, data, origin, expected] of [
  ["valid", sample, "https://test.com", 201],
  ["invalid email", { ...sample, email: "bad" }, "https://test.com", 400],
  ["missing", {}, "https://test.com", 400],
  ["foreign origin", sample, "https://other.com", 403],
  [
    "oversized",
    { ...sample, brief: "a".repeat(17000) },
    "https://test.com",
    413,
  ],
]) {
  test(name, async () => {
    let saved = false;
    const body = JSON.stringify(data);
    const response = await worker.fetch(
      new Request("https://test.com/api/inquiries", {
        method: "POST",
        headers: {
          origin,
          "content-type": "application/json",
          "content-length": String(body.length),
        },
        body,
      }),
      {
        INBOX: {
          put: async (key, value) => {
            assert.deepEqual(JSON.parse(value), sample);
            saved = true;
          },
        },
      },
    );
    assert.equal(response.status, expected);
    assert.equal(saved, expected === 201);
  });
}
