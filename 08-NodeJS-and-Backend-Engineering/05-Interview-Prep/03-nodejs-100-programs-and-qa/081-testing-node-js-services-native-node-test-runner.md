# Testing Node.js Services: Native node:test Runner & In-Process HTTP Injection

### 81. Testing Node.js Services: Native `node:test` Runner & In-Process HTTP Injection

**Deep Dive:**
Modern Node (v20+/v22+) includes a built-in test runner (`node:test`) and strict assertion library (`node:assert/strict`) with native mocking (`mock.method`, `mock.fn`) and code coverage (`node --test --experimental-test-coverage`), eliminating heavy test runner startup overhead.

* **In-Process HTTP Testing:** Using `fastify.inject()` or `light-my-request` simulates full HTTP request/response lifecycles (headers, serialization, hooks, validation) directly in memory without binding an ephemeral OS TCP port.

```javascript
// service.test.mjs
import { describe, it, mock, beforeEach } from "node:test";
import assert from "node:assert/strict";

describe("TopicService", () => {
  let repo;

  beforeEach(() => {
    repo = {
      findBySlug: mock.fn(async (slug) =>
        slug === "nodejs" ? { id: 1, slug: "nodejs", title: "Node.js" } : null
      ),
    };
  });

  it("returns topic metadata when slug exists", async () => {
    const topic = await repo.findBySlug("nodejs");
    assert.equal(topic?.title, "Node.js");
    assert.equal(repo.findBySlug.mock.callCount(), 1);
  });

  it("returns null for unknown slugs", async () => {
    const topic = await repo.findBySlug("unknown");
    assert.equal(topic, null);
  });
});

```

---

