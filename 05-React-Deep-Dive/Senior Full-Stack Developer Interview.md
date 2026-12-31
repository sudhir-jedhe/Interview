# **Senior Full-Stack Developer Interview Guide**

This question set covers REST API design, DSA, system design, advanced React, production debugging, accessibility, TypeScript, Node.js and frontend architecture.

I'll focus on the approach interviewers expect: **problem → design → implementation → complexity/trade-offs → production considerations.**

# **Part 1. 🌐 API Design & Production Debugging**

## **1️⃣3️⃣ What factors do you consider while designing a REST API?**

I consider these areas:

| Area            | Design consideration                         |
| --------------- | -------------------------------------------- |
| Resource naming | Use nouns: `/users`, `/orders`               |
| HTTP methods    | GET, POST, PUT, PATCH, DELETE                |
| Status codes    | Return meaningful HTTP status codes          |
| Validation      | Validate request body, query and params      |
| Security        | Authentication, authorization, rate limiting |
| Pagination      | Limit large responses                        |
| Filtering       | Support filters and sorting                  |
| Error handling  | Consistent error response structure          |
| Versioning      | Maintain backward compatibility              |
| Idempotency     | Prevent duplicate business operations        |
| Performance     | Caching, indexes, compression                |
| Observability   | Logs, metrics, distributed tracing           |
| Documentation   | OpenAPI / Swagger                            |

### **Example REST API**

For an e-commerce application:

```http
GET    /api/v1/products
GET    /api/v1/products/101
POST   /api/v1/orders
GET    /api/v1/orders/5001
PATCH  /api/v1/orders/5001
DELETE /api/v1/cart/items/101
```

### **Standard response structure**

Success:

```json
{
  "success": true,
  "data": {
    "id": 101,
    "name": "Mobile Phone"
  }
}
```

Error:

```json
{
  "success": false,
  "error": {
    "code": "PRODUCT_NOT_FOUND",
    "message": "Product not found"
  }
}
```

For paginated results:

```json
{
  "data": [],
  "pagination": {
    "nextCursor": "abc123",
    "hasMore": true
  }
}
```

**Senior-level considerations:**

- Use cursor pagination for large or frequently changing datasets where appropriate.
- Never expose internal database errors to clients.
- Use idempotency keys for operations such as order creation.
- Validate authorization at the resource level, not only at the endpoint level.
- Avoid breaking existing API consumers when adding new fields or changing behavior.

## **1️⃣4️⃣ Which HTTP status codes should the frontend handle?**

The frontend should handle status codes according to the application's business behavior.

| Status    | Meaning               | Frontend behavior                       |
| --------- | --------------------- | --------------------------------------- |
| 200       | OK                    | Display response                        |
| 201       | Created               | Show creation success                   |
| 202       | Accepted              | Show processing/pending state           |
| 204       | No Content            | Update UI without expecting a body      |
| 301 / 302 | Redirect              | Follow browser/server redirect behavior |
| 304       | Not Modified          | Use cached representation               |
| 400       | Bad Request           | Show validation/general request error   |
| 401       | Unauthorized          | Re-authentication flow                  |
| 403       | Forbidden             | Show permission error                   |
| 404       | Not Found             | Show not-found state                    |
| 409       | Conflict              | Handle duplicate/conflicting state      |
| 422       | Unprocessable Content | Show field validation errors            |
| 429       | Too Many Requests     | Respect `Retry-After`                   |
| 500       | Internal Server Error | Show generic server error               |
| 502       | Bad Gateway           | Temporary service failure               |
| 503       | Service Unavailable   | Retry later if appropriate              |
| 504       | Gateway Timeout       | Show timeout/retry option               |

### **Example API client**

```javascript
async function apiRequest(url, options = {}) {
  const response = await fetch(url, options);

  if (response.status === 204) {
    return null;
  }

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    const error = new Error(data?.error?.message || "Request failed");

    error.status = response.status;
    error.data = data;

    throw error;
  }

  return data;
}
```

**Important:** `fetch()` does not reject automatically for HTTP errors such as 404 or 500. You must check `response.ok`.

A 401 should not automatically cause an endless refresh-and-retry loop. Use a controlled refresh flow and redirect to login when the session cannot be recovered.

## **1️⃣5️⃣ How should the UI behave when an API returns an empty response?**

First, distinguish between:

1. Successful response with an empty collection.
2. Successful response with no body.
3. Missing resource.
4. Failed request.

These are different conditions.

### **Example**

```json
{
  "data": []
}
```

This means the request succeeded, but there are no records.

### **React implementation**

```javascript
function ProductList() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchProducts() {
      try {
        setLoading(true);
        setError(null);

        const response = await fetch("/api/products", {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error("Unable to load products");
        }

        const data = await response.json();

        setProducts(data.data ?? []);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchProducts();

    return () => controller.abort();
  }, []);

  if (loading) return <p>Loading...</p>;

  if (error) return <p>{error}</p>;

  if (products.length === 0) {
    return <p>No products found.</p>;
  }

  return products.map((product) => <div key={product.id}>{product.name}</div>);
}
```

### **Recommended UI states**

- Loading: skeleton or spinner.
- Empty: meaningful empty-state message and optional action.
- Error: clear error message and retry.
- Success: render data.
- Partial success: render available results and identify unavailable sections.

**Interview answer:** I distinguish empty data from API failure. An empty response is not automatically an error; the UI should display a meaningful empty state rather than a blank screen.

# **Part 2. 🔹 DSA – Coding & Problem Solving**

For senior interviews, explain the algorithm, data structure, complexity and edge cases before writing code.

## **1️⃣ LRU and LFU Cache**

### **LRU — Least Recently Used**

Evicts the item that has not been accessed for the longest time.

**Data structures:**

- Hash Map: O(1) lookup.
- Doubly Linked List: O(1) insertion and removal.

**LRU example — capacity 3**

Least recent

A

B

C

Most recent

Access A → order becomes B, C, A. Insert D → evict B.

```javascript
class LRUCache {
  constructor(capacity) {
    this.capacity = capacity;
    this.map = new Map();
  }

  get(key) {
    if (!this.map.has(key)) return -1;

    const value = this.map.get(key);

    this.map.delete(key);
    this.map.set(key, value);

    return value;
  }

  put(key, value) {
    if (this.map.has(key)) {
      this.map.delete(key);
    }

    this.map.set(key, value);

    if (this.map.size > this.capacity) {
      const oldestKey = this.map.keys().next().value;
      this.map.delete(oldestKey);
    }
  }
}
```

JavaScript `Map` preserves insertion order, so this implementation achieves average O(1) operations.

### **LFU — Least Frequently Used**

Evicts the item with the lowest access frequency.

If multiple items have the same frequency, a common tie-breaker is least recently used.

**Required structures:**

- `key → node` map.
- `frequency → doubly linked list` map.
- `minFrequency` tracker.

Complexity: O(1) average for `get` and `put` with a carefully implemented frequency-bucket design.

## **2️⃣ Median from a Data Stream**

Use two heaps:

- Max heap: lower half.
- Min heap: upper half.

Keep their sizes balanced.

**Example: 5, 2, 8, 1**

**Max heap**

# **2, 1**

Lower half

**Min heap**

# **5, 8**

Upper half

# **Median = 3.5**

- Insert: O(log n).
- Find median: O(1).

For even-sized streams, average the two heap roots. For odd-sized streams, return the root of the larger heap.

## **3️⃣ Word Ladder**

Given a start word and target word, transform one word into another by changing one character at a time. Every intermediate word must exist in the dictionary.

Example:

```plaintext
hit → hot → dot → dog → cog
```

**Algorithm:** Breadth-First Search (BFS).

Why BFS? Every transformation has equal cost, so BFS finds the shortest path.

Approach:

1. Build a dictionary set.
2. Start BFS from the begin word.
3. Generate one-character variations.
4. Visit valid, unvisited dictionary words.
5. Stop when the target is found.

Complexity with direct character replacement: approximately O(N × L × 26 × L), where N is the dictionary size and L is word length, including string construction costs.

For large dictionaries, wildcard pattern buckets can improve neighbor lookup.

## **4️⃣ Merge K Sorted Linked Lists**

**Best approach:** Min heap.

1. Insert the first node of every list into the heap.
2. Remove the smallest node.
3. Attach it to the result.
4. Insert its next node if available.
5. Repeat until empty.

Complexity:

- Time: O(N log K).
- Space: O(K).

Where N is the total number of nodes and K is the number of lists.

Alternative: Divide-and-conquer pairwise merging.

## **5️⃣ Detect a Cycle in a Directed Graph**

Use DFS with three states:

- 0: Unvisited.
- 1: Currently visiting.
- 2: Fully processed.

A back edge to a currently visiting node means a cycle exists.

```javascript
function hasCycle(graph) {
  const state = Array(graph.length).fill(0);

  function dfs(node) {
    state[node] = 1;

    for (const neighbor of graph[node]) {
      if (state[neighbor] === 1) return true;

      if (state[neighbor] === 0 && dfs(neighbor)) {
        return true;
      }
    }

    state[node] = 2;
    return false;
  }

  for (let i = 0; i < graph.length; i++) {
    if (state[i] === 0 && dfs(i)) {
      return true;
    }
  }

  return false;
}
```

Time: O(V + E). Space: O(V).

For very deep graphs, iterative DFS avoids JavaScript call-stack overflow.

## **6️⃣ Maximum Subarray Sum — Kadane's Algorithm**

```javascript
function maxSubArray(nums) {
  let current = nums[0];
  let maximum = nums[0];

  for (let i = 1; i < nums.length; i++) {
    current = Math.max(nums[i], current + nums[i]);

    maximum = Math.max(maximum, current);
  }

  return maximum;
}

console.log(maxSubArray([-2, 1, -3, 4, -1, 2, 1, -5, 4]));
// 6
```

Time: O(n). Space: O(1).

## **7️⃣ Kth Largest Element in a Stream**

Maintain a min heap of size K.

For every incoming number:

- Insert it if the heap has fewer than K elements.
- Otherwise replace the root if the new number is larger.
- The root is the Kth largest element.

Complexity:

- Insert: O(log K).
- Query: O(1).

## **8️⃣ Task Scheduler with Priority Handling**

Use a priority queue (heap).

Each task has:

```javascript
{
  id: "task-1",
  priority: 5,
  createdAt: 123456,
  status: "pending"
}
```

Ordering:

1. Higher priority first.
2. Older tasks first when priorities are equal.

For production, add:

- Retry count.
- Dead-letter queue.
- Task timeout.
- Concurrency limit.
- Persistent storage.
- Fairness or aging to prevent starvation.

A plain priority heap is O(log n) for insert and removal.

## **9️⃣ Two Sum and Variations**

### **Hash Map approach**

```javascript
function twoSum(nums, target) {
  const map = new Map();

  for (let i = 0; i < nums.length; i++) {
    const complement = target - nums[i];

    if (map.has(complement)) {
      return [map.get(complement), i];
    }

    map.set(nums[i], i);
  }

  return [];
}
```

Time: O(n). Space: O(n).

### **Variations**

| Problem                 | Approach                   |
| ----------------------- | -------------------------- |
| Two Sum                 | Hash Map                   |
| Two Sum in sorted array | Two pointers               |
| Three Sum               | Sort + two pointers        |
| Four Sum                | Sort + nested two pointers |
| Pair count              | Hash frequency map         |
| All unique pairs        | Sorting + two pointers     |

## **🔟 Binary Search on Answer**

Use when:

- The answer lies in a monotonic search space.
- You can check whether a candidate answer is feasible.

Example: Find the minimum capacity needed to ship packages within D days.

Approach:

1. Lower bound = maximum package weight.
2. Upper bound = sum of all weights.
3. Binary search capacity.
4. Check how many days are required for each capacity.
5. Keep the smallest feasible capacity.

Complexity: O(n log S), where S is the answer range.

## **1️⃣1️⃣ Longest Increasing Subsequence**

Use DP or binary search.

For the optimized approach, maintain a `tails` array:

```javascript
function lengthOfLIS(nums) {
  const tails = [];

  for (const num of nums) {
    let left = 0;
    let right = tails.length;

    while (left < right) {
      const mid = Math.floor((left + right) / 2);

      if (tails[mid] < num) {
        left = mid + 1;
      } else {
        right = mid;
      }
    }

    tails[left] = num;
  }

  return tails.length;
}
```

Time: O(n log n). Space: O(n).

Note: `tails` helps calculate the length; it is not necessarily the actual subsequence. Reconstruction requires tracking predecessor indices.

## **1️⃣2️⃣ Clone a Graph**

Use DFS or BFS and a visited map.

```javascript
function cloneGraph(node) {
  if (!node) return null;

  const visited = new Map();

  function dfs(current) {
    if (visited.has(current)) {
      return visited.get(current);
    }

    const copy = {
      val: current.val,
      neighbors: [],
    };

    visited.set(current, copy);

    for (const neighbor of current.neighbors) {
      copy.neighbors.push(dfs(neighbor));
    }

    return copy;
  }

  return dfs(node);
}
```

Time: O(V + E). Space: O(V).

## **1️⃣3️⃣ Serialize and Deserialize a Binary Tree**

Use preorder traversal with null markers.

```javascript
function serialize(root) {
  const result = [];

  function dfs(node) {
    if (!node) {
      result.push("#");
      return;
    }

    result.push(String(node.val));
    dfs(node.left);
    dfs(node.right);
  }

  dfs(root);

  return result.join(",");
}
```

Deserialize by consuming tokens in preorder:

```javascript
function deserialize(data) {
  const values = data.split(",");
  let index = 0;

  function dfs() {
    const value = values[index++];

    if (value === "#") return null;

    const node = {
      val: Number(value),
      left: null,
      right: null,
    };

    node.left = dfs();
    node.right = dfs();

    return node;
  }

  return dfs();
}
```

Time: O(n). Space: O(n).

## **1️⃣4️⃣ Trapping Rain Water**

### **Two pointers**

```javascript
function trap(height) {
  let left = 0;
  let right = height.length - 1;

  let leftMax = 0;
  let rightMax = 0;
  let water = 0;

  while (left < right) {
    if (height[left] < height[right]) {
      leftMax = Math.max(leftMax, height[left]);
      water += leftMax - height[left];
      left++;
    } else {
      rightMax = Math.max(rightMax, height[right]);
      water += rightMax - height[right];
      right--;
    }
  }

  return water;
}
```

Time: O(n). Space: O(1).

Alternative: Monotonic stack, O(n) time and O(n) space.

## **1️⃣5️⃣ Top K Frequent Elements**

Approach 1: Hash Map + Min Heap.

- Count frequencies.
- Keep only K elements in a min heap.
- Heap root is the least frequent among the selected K.

Time: O(n log K).

Approach 2: Bucket Sort.

- Build frequency buckets.
- Traverse buckets from highest frequency down.
- Stop after K elements.

Time: O(n), with O(n) auxiliary space.

## **1️⃣6️⃣ Word Break**

Given a string and dictionary, determine whether the string can be segmented into dictionary words.

```javascript
function wordBreak(str, wordDict) {
  const words = new Set(wordDict);

  const dp = Array(str.length + 1).fill(false);
  dp[0] = true;

  for (let i = 1; i <= str.length; i++) {
    for (let j = 0; j < i; j++) {
      if (dp[j] && words.has(str.slice(j, i))) {
        dp[i] = true;
        break;
      }
    }
  }

  return dp[str.length];
}
```

Time: O(n²) dictionary checks, excluding substring construction and hashing costs. Space: O(n) DP space plus dictionary storage.

# **Part 3. 🏗️ System Design – Architecture & Scalability**

For system design interviews, follow this sequence:

1. Clarify functional and non-functional requirements.
2. Estimate traffic, storage and bandwidth.
3. Define APIs and data models.
4. Draw high-level architecture.
5. Explain database and caching choices.
6. Discuss scaling, consistency and failure handling.
7. Cover security, monitoring and trade-offs.

## **1️⃣7️⃣ Design a scalable Chat Application like WhatsApp or Slack**

[System Design Series Part 11: Real-World Case Studies - Wasil Zafar](https://images.openai.com/static-rsc-4/j-G1AtYFBKlPWEzOX-4gvfZgXfwCEpJJka5N2LiR2sEnkhRoL-cYUj18hqUzruytPQgmusWHgfARToaC1cKPe-3eojYfjQ1CeUSkpSzIVa42L9rRb_UiNW7T7tzEj7x9LUULul05E6U7rf83hwM7wQWUafZyi9GObhxYFXTuOks?purpose=inline)

[wasilzafar.com](https://www.wasilzafar.com/pages/series/system-design/system-design-real-world-case-studies.html?utm_source=chatgpt.com)

**Requirements**

- One-to-one and group messaging.
- Message delivery and read receipts.
- Online/offline presence.
- Message history.
- Media sharing.
- Push notifications.

**Architecture**

```plaintext
Mobile / Web Clients
        |
 Load Balancer
        |
 WebSocket Gateway
        |
 Messaging Service
   |       |       |
 Redis   Kafka   Message DB
          |
    Notification Service
```

**Technology choices:**

- WebSockets for real-time communication.
- Redis for presence and connection routing.
- Kafka for asynchronous message processing.
- Cassandra or partitioned relational storage for message history.
- Object storage for media.
- Push notification providers for offline users.

**Important challenges:**

- Message ordering per conversation.
- Duplicate delivery and idempotency.
- Reconnection and message synchronization.
- Group fan-out.
- Offline delivery.
- End-to-end encryption where required.

Messages are generally delivered using at-least-once mechanisms with deduplication, rather than assuming exactly-once delivery.

## **1️⃣8️⃣ Build a URL Shortening Service**

[Design URL Shortener | System Design Interview Question](https://images.openai.com/static-rsc-4/llei4w_Dv1EUwyUsIcn6lYAQm8jVklLGFYZ_DB-qtCT4hiKehCNUGpysthb86a4AfDMqhw9sgnFR7xaisoc1vgwdUKs9-Z7sf_I0Tw6Yh6rY3aCLEqZGimQASVF4ZwPymVcgJLGYENL1wmxNSUd85fmaZPoAonb2HcvL054-Qrk?purpose=inline)

[systemdesignschool.io](https://systemdesignschool.io/problems/url-shortener/solution?utm_source=chatgpt.com)

**APIs**

```http
POST /api/shorten
GET  /:shortCode
GET  /api/analytics/:shortCode
```

**Architecture**

```plaintext
Client
  |
API Gateway
  |
URL Service
  |       |
Redis   Database
  |
Redirect
```

**Database:**

```plaintext
URL
---
id
short_code
original_url
created_at
expires_at
user_id
```

**Short-code generation:**

- Generate unique numeric IDs.
- Encode IDs using Base62.
- Alternatively use random codes with collision checking.

**Scaling:**

- Redis cache for popular redirects.
- Database indexes on short code.
- Asynchronous analytics events.
- CDN caching where redirect semantics permit.
- Abuse prevention and malicious URL detection.

## **1️⃣9️⃣ Distributed Notification System**

[Design a Notification System - System Design Interview | CodeJeet](https://images.openai.com/static-rsc-4/Qexrdr1Ik0HK4wM6wkeP2N2ZaaGIzVl1nt7oBMMeog2nXnMYP60MCERR38gbzP3_CxAX_NKprR7IPEyIEYnUi4jroOssRyQdpl0UQVCn_dJAbptyp2mtSN24uwG-kkCoA36qNekbWztADGUHcEZ7etOTx-gNP6JMrGysMgO7nnE?purpose=inline)

[codejeet.com](https://codejeet.com/system-design/design-a-notification-system?utm_source=chatgpt.com)

**Architecture**

```plaintext
Business Services
       |
Transactional Outbox
       |
Message Broker
       |
Notification Workers
   |       |       |
 Email    SMS    Push
```

**Important considerations:**

- User notification preferences.
- Templates and localization.
- Retry with exponential backoff.
- Dead-letter queues.
- Idempotency.
- Rate limits per provider.
- Delivery status tracking.
- Priority queues for urgent notifications.

## **2️⃣0️⃣ Scalable Video Streaming Platform**

[System Design Series Part 11: Real-World Case Studies - Wasil Zafar](https://images.openai.com/static-rsc-4/Us4L0qtYHbwjaEgKXbd3LHv-jLsgzo7644sPW1EQub25xy7Qdhq2vy6tdDE5j9YcIqlAJEfy-gP1Fd1hgtVlApP29tNoaRKB64zVgJZeCx9FkFPnGsfJswTHnbXqhtnEPk7a_ef0Djbq1DUvdHx_cZkxpn3rwPB9vjMwoRt0r-I?purpose=inline)

[wasilzafar.com](https://www.wasilzafar.com/pages/series/system-design/system-design-real-world-case-studies.html?utm_source=chatgpt.com)

**Architecture**

```plaintext
Upload Service
     |
Object Storage
     |
Transcoding Queue
     |
Transcoding Workers
     |
HLS / DASH Segments
     |
Origin Storage
     |
CDN
     |
Video Player
```

**Key technologies:**

- Object storage for source videos and segments.
- FFmpeg for transcoding.
- HLS or MPEG-DASH for adaptive streaming.
- CDN for global delivery.
- DRM where required.
- Analytics for playback quality.

**Important:** Video transcoding is CPU-intensive and should run in background workers, not inside the main API request.

## **2️⃣1️⃣ Secure Payment Processing System**

[Designing a Payment System - by Gergely Orosz](https://images.openai.com/static-rsc-4/g7M7cpPzewNbJjQRQ9gX62YyPHHmtcZuZjgJ2tP__xLSmNu5tK0YIDXOVevWF9sMXK6l1CQknofiMyYi8_A6VM_1KntNv2-6vBoGLMbIRuQ9kj7SZ1DlOS9WSpwzYzqUa-2vzRICqbGm9NkNVwiQcQ7VFDizMeuFK6qQw9Gulg4?purpose=inline)

[newsletter.pragmaticengineer.com](https://newsletter.pragmaticengineer.com/p/designing-a-payment-system?utm_source=chatgpt.com)

**Architecture**

```plaintext
Frontend
   |
Checkout API
   |
Order Service
   |
Payment Service
   |
Payment Provider
   |
Webhook Handler
   |
Payment Ledger / Order DB
```

**Critical requirements:**

- Never trust the frontend payment amount.
- Use idempotency keys.
- Verify payment-provider webhook signatures.
- Maintain durable payment state.
- Use a ledger for financial transactions.
- Reconcile uncertain payment outcomes.
- Protect sensitive payment data.
- Apply appropriate PCI DSS controls.

**Important scenario:** The payment provider processes a payment, but the response times out.

Do not assume payment failed. Query the provider or reconcile using the payment reference before attempting another charge.

## **2️⃣2️⃣ Build an API Rate Limiter**

Common algorithms:

| Algorithm              | Characteristics               |
| ---------------------- | ----------------------------- |
| Fixed Window           | Simple, but boundary bursts   |
| Sliding Window Log     | Accurate, higher storage cost |
| Sliding Window Counter | Approximate and efficient     |
| Token Bucket           | Allows controlled bursts      |
| Leaky Bucket           | Smooths outgoing traffic      |

**Distributed architecture:**

```plaintext
API Gateway
    |
Rate Limiter
    |
Redis
    |
Backend Services
```

Redis Lua scripts can atomically check and update counters.

Example policy:

```plaintext
100 requests / minute / user
```

For distributed systems, define behavior during Redis failure: fail-open or fail-closed depending on the risk of the endpoint.

## **2️⃣3️⃣ E-commerce Checkout System**

```plaintext
Cart
 |
Checkout API
 |
Inventory Reservation
 |
Pricing / Offer Validation
 |
Payment Authorization
 |
Order Creation
 |
Order Confirmation
```

Use:

- Inventory reservation with expiration.
- Idempotency keys.
- Transactional outbox.
- Saga orchestration for cross-service operations.
- Payment reconciliation.
- Compensating actions.
- Order state machine.

Avoid a naive sequence where every service updates independently without durable workflow state.

## **2️⃣4️⃣ Ride-Hailing Application like Uber**

[Uber System Design (Real-Time Matching at Scale)](https://images.openai.com/static-rsc-4/7ax63J1TI7gjU-3k4aw20a3lAAdKDoIZ5vw0BSKYuMnXR6SzrC1J2U0krAVWcP5EwR5xnl-UiYvF2ABV8ie8h1rMXif8qgEZul9muR28MBxyT5BzmaoLaovIJN_i0YYD46-JLzlSRgMu2UVydRJH5yW7W5httmUFXgWFLIQB8nY?purpose=inline)

[interviewcrafted.com](https://interviewcrafted.com/practice-system-design/design-uber?utm_source=chatgpt.com)

**Main components:**

- Rider service.
- Driver service.
- Location service.
- Matching service.
- Trip service.
- Pricing service.
- Payment service.
- Notification service.

**Core challenge:** Find available nearby drivers efficiently.

Use geospatial indexing, geohashes or H3 cells.

Location updates can be sent through WebSockets or streaming infrastructure. Matching should account for availability, distance, ETA and driver acceptance.

## **2️⃣5️⃣ Search Autocomplete System**

```plaintext
Client
  |
Debounced Search API
  |
Autocomplete Service
  |
Redis / Search Index
  |
Ranking Engine
```

**Techniques:**

- Debounce input.
- Prefix search.
- Trie or search-engine prefix index.
- Redis caching for popular prefixes.
- Ranking by popularity and relevance.
- Minimum query length.
- Request cancellation and stale-response protection.

Do not make the browser request the backend on every keystroke without a deliberate strategy.

## **2️⃣6️⃣ Build a Distributed Cache like Redis**

Core components:

- Key-value storage.
- Memory management.
- Expiration policies.
- Eviction policies.
- Replication.
- Persistence.
- Sharding.
- Network protocol.

**Eviction policies:**

- LRU.
- LFU.
- Random.
- TTL-based expiration.

**Distributed architecture:**

```plaintext
Application
    |
Cache Client
    |
Consistent Hashing
   /   |   \
Node1 Node2 Node3
```

Discuss replication, failover, hot keys, cache stampedes and consistency.

## **2️⃣7️⃣ Content Delivery Network (CDN)**

[Cloud Networking & CDN Guide - Wasil Zafar](https://images.openai.com/static-rsc-4/VDih2gukcEsRmL--Lh_wyu4I6KJlgnVqnMxuNSqmD6AjShgHJU1N7sAj4St09XzzkaN4XDi7ywhI0RBiROacWkg7awqcbOEaJB3fDPrfGvYI3yf7GfkoA4TUKByFe-xaZ-waqEIcTVE-5M2wfxeOkwkQvh91g2lqYxxrlJqGpq4?purpose=inline)

[wasilzafar.com](https://www.wasilzafar.com/pages/series/cloud-computing/cloud-networking-cdn-guide.html?utm_source=chatgpt.com)

A CDN caches content at geographically distributed edge locations.

```plaintext
User
 |
Nearest Edge
 |
Cache Hit? ---- Yes → Return Content
 |
 No
 |
Origin Server
 |
Cache Response at Edge
```

Benefits:

- Reduced latency.
- Lower origin traffic.
- Better availability.
- Improved global delivery.

Important concepts: cache-control, cache keys, TTL, invalidation, origin shielding, TLS and DDoS protection.

## **2️⃣8️⃣ Collaborative Editor like Google Docs**

[Design a Collaborative Document Editor like Google Docs | Google PM Interview](https://images.openai.com/static-rsc-4/xdwBx22asjKWDvDazIoxNm1DXSHVKKGTIJP6RAELPxk9DpVbghUafZcBUvFNevYiO_nKo4uFjsZi6URdlbiVd40VjgKJY3tzR3v0Cepn3jv2RKo4Jx5I8xoW8T_8rdWOjkRN7j77ar2qq67iN2Gcrj0YeEIHslPl_lFdDczBMxY?purpose=inline)

[crackpminterview.com](https://www.crackpminterview.com/p/technical-questions-design-collaborative-document-editor-google-docs?utm_source=chatgpt.com)

**Challenges:**

- Concurrent edits.
- Conflict resolution.
- Cursor presence.
- Document persistence.
- Offline editing.
- Reconnection.

Two common approaches:

**Operational Transformation (OT):** Transforms operations to maintain consistency across concurrent edits.

**CRDT:** Uses data structures and merge rules designed to converge across replicas.

Use WebSockets for real-time updates, durable operation logs for recovery and periodic snapshots for efficient loading.

## **2️⃣9️⃣ Distributed Job Scheduler**

```plaintext
API
 |
Job Database
 |
Scheduler
 |
Message Queue
 |
Worker Pool
 |
Result / Job Status
```

Requirements:

- Scheduled and recurring jobs.
- Priority.
- Retries.
- Job locking or leases.
- Duplicate prevention.
- Dead-letter handling.
- Worker heartbeats.
- Crash recovery.

Use durable job records. A worker should not permanently own a job if it crashes; leases should expire so another worker can recover it.

## **3️⃣0️⃣ Social Media News Feed**

**Architecture:**

```plaintext
Post Service
     |
Event Broker
     |
Feed Generation
     |
Feed Store / Cache
     |
Feed API
     |
Client
```

Two strategies:

- Fan-out on write: distribute a post to followers' feeds when created.
- Fan-out on read: assemble a feed when the user requests it.

A hybrid approach is often best for large systems, especially for accounts with very large follower counts.

Use ranking, pagination, caching, deduplication and visibility checks.

## **3️⃣1️⃣ Distributed File Storage System**

```plaintext
Client
  |
Upload API
  |
Metadata Service
  |
Object Storage
  |
Replication / Erasure Coding
```

Key concerns:

- Chunked uploads.
- Resumable uploads.
- Object metadata.
- Checksums.
- Replication or erasure coding.
- Access control.
- Versioning.
- Lifecycle management.
- Encryption.

Use object storage for file contents and a database for metadata.

## **3️⃣2️⃣ Distributed Unique ID Generator**

Requirements:

- Globally unique.
- High throughput.
- Low latency.
- Sortable if required.
- Minimal coordination.

Options:

- UUID.
- Database sequence.
- Snowflake-style ID.
- ULID.

A Snowflake-style ID combines timestamp, worker identifier and sequence bits.

Important challenges:

- Clock moving backward.
- Worker ID collisions.
- Sequence overflow.
- Timestamp limits.
- Coordination of worker identifiers.

# **Part 4. ⚛️ Advanced React – Hooks and Rendering**

## **1️⃣ Store a component's previous prop without triggering renders**

Use `useRef`.

```javascript
function User({ name }) {
  const previousName = useRef();

  useEffect(() => {
    previousName.current = name;
  }, [name]);

  return (
    <>
      <p>Current: {name}</p>
      <p>Previous: {previousName.current}</p>
    </>
  );
}
```

The ref persists between renders but updating `.current` does not schedule a render.

For a previous value needed during rendering, remember that the example above displays the previous value on the next render after the prop changes. It does not independently cause that render.

## **2️⃣ When should you use&#x20;**`useMemo`**? How can excessive memoization hurt?**

`useMemo` caches a calculated value between renders while its dependencies remain unchanged.

```javascript
const filteredProducts = useMemo(() => {
  return products.filter((product) =>
    product.name.toLowerCase().includes(search.toLowerCase()),
  );
}, [products, search]);
```

Use it when:

- Calculation is genuinely expensive.
- Stable object or array identity helps a memoized child.
- Profiling shows repeated calculations are costly.

Avoid it for:

- Cheap calculations.
- Every primitive expression.
- Values that change on every render anyway.

Excessive memoization introduces:

- Dependency-management complexity.
- More code and maintenance.
- Memory overhead.
- Comparisons that may cost more than the calculation.

**Rule:** Profile first; memoize when there is a measurable benefit.

## **3️⃣ Why can Context updates cause multiple components to re-render?**

When the provider value changes, consumers reading that Context are scheduled to update.

Example:

```javascript
<AuthContext.Provider value={{ user, logout }}>{children}</AuthContext.Provider>
```

A new object is created each time the provider renders.

Improvement:

```javascript
const value = useMemo(() => ({ user, logout }), [user, logout]);
```

Other improvements:

- Split Contexts by responsibility.
- Separate frequently updated state from stable state.
- Keep state close to its consumers.
- Use selector-based state management when necessary.

## **4️⃣ Where should server-side data live? Why might duplicating API data in Redux create problems?**

Server state should normally be managed by a server-state library such as TanStack Query or RTK Query.

Examples:

- Products.
- Transactions.
- User profiles.
- Orders.
- Portfolio summaries.

Client state includes:

- Modal visibility.
- Selected tabs.
- Temporary form input.
- UI preferences.

Why duplicating server data in Redux can cause problems:

1. Two copies may become inconsistent.
2. Cache invalidation becomes harder.
3. Loading and error states become duplicated.
4. Stale responses may overwrite newer data.
5. More synchronization code is required.

If Redux is already used, RTK Query can manage API data within the Redux ecosystem.

## **5️⃣ Context API vs Redux: How do you choose?**

| Requirement         | Context                             | Redux Toolkit                |
| ------------------- | ----------------------------------- | ---------------------------- |
| Theme and locale    | Excellent                           | Usually unnecessary          |
| Simple shared state | Good                                | Possible                     |
| Complex workflows   | Can become difficult                | Strong fit                   |
| Frequent updates    | Requires careful design             | Selector-based subscriptions |
| Middleware          | No built-in middleware architecture | Supported                    |
| DevTools            | Basic React inspection              | Redux DevTools               |
| Async server data   | Limited by itself                   | RTK Query available          |

Choose based on state complexity and update patterns, not simply application size.

## **6️⃣ Optimistic UI updates and rollback**

An optimistic update immediately changes the UI before the API responds.

Example using TanStack Query:

```javascript
const mutation = useMutation({
  mutationFn: updateTodo,

  onMutate: async (updatedTodo) => {
    await queryClient.cancelQueries({
      queryKey: ["todos"],
    });

    const previousTodos = queryClient.getQueryData(["todos"]);

    queryClient.setQueryData(["todos"], (old) =>
      old.map((todo) =>
        todo.id === updatedTodo.id ? { ...todo, ...updatedTodo } : todo,
      ),
    );

    return { previousTodos };
  },

  onError: (error, variables, context) => {
    queryClient.setQueryData(["todos"], context?.previousTodos);
  },

  onSettled: () => {
    queryClient.invalidateQueries({
      queryKey: ["todos"],
    });
  },
});
```

Important considerations:

- Snapshot the previous state.
- Roll back only the affected data.
- Reconcile with the server response.
- Handle concurrent optimistic updates carefully.
- Use idempotency for non-repeatable business actions.

# **Part 5. 🚀 React Performance Optimization**

## **7️⃣ React list with 10,000 rows becomes slow while typing**

Investigate before optimizing.

**Step 1: Profile**

- React DevTools Profiler.
- Chrome Performance panel.
- Browser memory and CPU.

**Step 2: Find the bottleneck**

- Expensive filtering?
- Every row rendering on each keystroke?
- Unstable props?
- Large DOM?
- Expensive formatting?

**Step 3: Optimize**

```javascript
const filteredRows = useMemo(() => {
  return rows.filter((row) =>
    row.name.toLowerCase().includes(search.toLowerCase()),
  );
}, [rows, search]);
```

Use virtualization with a library such as `react-window` or TanStack Virtual.

Virtualization renders only the visible rows rather than all 10,000.

Other techniques:

- Debounce search if it triggers API requests.
- `useDeferredValue` for interruptible rendering of a costly filtered view.
- Memoize expensive row components when justified.
- Move heavy data processing to a Web Worker.
- Server-side search for very large datasets.

## **8️⃣ Debounce vs&#x20;**`useDeferredValue`

| Debounce                          | useDeferredValue                     |
| --------------------------------- | ------------------------------------ |
| Delays function execution         | Defers a UI value update             |
| Usually implemented with a timer  | Managed by React                     |
| Useful for API requests           | Useful for expensive rendering       |
| Controls when a function executes | Lets urgent UI updates take priority |

**Debounce example:**

```javascript
useEffect(() => {
  const timer = setTimeout(() => {
    searchAPI(query);
  }, 300);

  return () => clearTimeout(timer);
}, [query]);
```

**useDeferredValue example:**

```javascript
const deferredSearch = useDeferredValue(search);

const filtered = useMemo(() => {
  return products.filter((product) => product.name.includes(deferredSearch));
}, [products, deferredSearch]);
```

`useDeferredValue` does not reduce the number of API requests by itself.

## **9️⃣ How do you measure whether an optimization improved UX?**

Measure before and after.

| Metric                | What it measures           |
| --------------------- | -------------------------- |
| LCP                   | Main content loading       |
| INP                   | Interaction responsiveness |
| CLS                   | Layout stability           |
| TTFB                  | Initial server response    |
| Long tasks            | Main-thread blocking       |
| React commit duration | Component update cost      |
| Bundle size           | Download and parsing cost  |

Tools:

- Chrome DevTools.
- Lighthouse.
- React Profiler.
- Web Vitals.
- Real User Monitoring (RUM).

Do not rely only on local development measurements. Validate with production-like builds and real user data.

# **Part 6. 🌐 APIs & Production Debugging**

## **🔟 Handle empty API responses, timeouts and network failures**

Use explicit UI states:

```plaintext
Loading
   |
   +---- Success with data → Render
   |
   +---- Success empty → Empty state
   |
   +---- Timeout → Retry option
   |
   +---- Network failure → Connection error
   |
   +---- HTTP failure → Appropriate error state
```

Use `AbortController` to implement request timeouts and cleanup.

```javascript
async function fetchWithTimeout(url, timeout = 5000) {
  const controller = new AbortController();

  const timer = setTimeout(() => controller.abort(), timeout);

  try {
    const response = await fetch(url, {
      signal: controller.signal,
    });

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    return await response.json();
  } finally {
    clearTimeout(timer);
  }
}
```

A timeout is not proof that the server did not process the operation. Be particularly careful when retrying POST requests.

## **1️⃣1️⃣ Production error not visible in browser console**

Investigate the full request and rendering path.

1. Check browser Network tab.
2. Inspect failed API responses.
3. Check server logs.
4. Check APM traces.
5. Check CDN and gateway logs.
6. Review source maps for minified stack traces.
7. Check error monitoring tools.
8. Correlate frontend and backend request IDs.

A backend failure may not appear as a JavaScript exception. The API can return HTTP 500 while the frontend handles it silently or displays a generic error.

## **1️⃣2️⃣ Execute multiple independent API requests efficiently**

Use `Promise.all` when all results are required.

```javascript
const [users, products, orders] = await Promise.all([
  fetchUsers(),
  fetchProducts(),
  fetchOrders(),
]);
```

Use `Promise.allSettled` when independent results can be partially displayed.

```javascript
const results = await Promise.allSettled([
  fetchUsers(),
  fetchProducts(),
  fetchOrders(),
]);
```

For a large number of requests, use a concurrency limiter rather than starting everything simultaneously.

Avoid a request waterfall:

```plaintext
Request A → Request B → Request C
```

Prefer:

```plaintext
Request A ─┐
Request B ─┼── Parallel
Request C ─┘
```

If B depends on A, however, sequential execution is necessary.

# **Part 7. ♿ Accessibility & TypeScript**

## **1️⃣3️⃣ What makes an autocomplete accessible beyond keyboard navigation?**

An accessible autocomplete should follow the WAI-ARIA combobox pattern.

Important requirements:

1. Use an appropriate input and combobox role.
2. Connect the input to the suggestion list using `aria-controls`.
3. Set `aria-expanded` according to whether suggestions are visible.
4. Use `aria-activedescendant` to identify the active suggestion.
5. Support Arrow Up/Down, Enter and Escape.
6. Announce result counts and loading states using an appropriate live region.
7. Preserve visible focus indicators.
8. Support screen readers and touch users.
9. Communicate when no results are available.
10. Avoid moving keyboard focus unexpectedly.

Example:

```javascript
<input
  role="combobox"
  aria-autocomplete="list"
  aria-expanded={isOpen}
  aria-controls="suggestions"
  aria-activedescendant={
    activeIndex >= 0
      ? `option-${activeIndex}`
      : undefined
  }
  value={query}
  onChange={e => setQuery(e.target.value)}
/>

<ul id="suggestions" role="listbox">
  {suggestions.map((item, index) => (
    <li
      id={`option-${index}`}
      role="option"
      aria-selected={index === activeIndex}
      key={item.id}
    >
      {item.name}
    </li>
  ))}
</ul>

<div role="status" aria-live="polite">
  {suggestions.length} suggestions available
</div>
```

The complete implementation must also manage active-option changes, focus, selection, and the relationship between the input and listbox.

## **1️⃣4️⃣ How would you define TypeScript API response types?**

Define types that describe the actual API contract, including nullable and optional fields.

```typescript
interface User {
  id: number;
  name: string;
  email: string;
  phone?: string;
  address: Address | null;
}

interface Address {
  city: string;
  country: string;
}

interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
}

type UsersResponse = ApiResponse<User[]>;
```

### **Handle unexpected fields**

TypeScript types are compile-time checks. They do not validate JSON received from an API at runtime.

Use Zod or another runtime schema validator:

```typescript
import { z } from "zod";

const UserSchema = z.object({
  id: z.number(),
  name: z.string(),
  email: z.string().email(),
  phone: z.string().optional(),
  address: z
    .object({
      city: z.string(),
      country: z.string(),
    })
    .nullable(),
});

const response = await fetch("/api/users");
const json: unknown = await response.json();

const result = UserSchema.safeParse(json);

if (!result.success) {
  console.error(result.error);
} else {
  const user = result.data;
}
```

**Important distinctions:**

- `phone?: string` means the field may be absent.
- `phone: string | null` means the field is present but can be null.
- `unknown` is safer than `any` for unvalidated API data.
- Schema validation catches unexpected runtime data.

# **Part 8. 🌐 Production Debugging and Node.js & Express**

## **1️⃣6️⃣ How would you investigate production runtime errors that aren't visible in the browser console?**

Use observability across the entire system.

| Layer               | What to inspect                            |
| ------------------- | ------------------------------------------ |
| Browser             | Network requests and performance           |
| Frontend monitoring | Runtime exceptions and failed interactions |
| CDN                 | Cache and origin errors                    |
| API Gateway         | Request failures and latency               |
| Node.js             | Application logs and exceptions            |
| Database            | Slow queries and connection failures       |
| Infrastructure      | CPU, memory, restarts                      |

Recommended tools:

- Sentry for frontend/backend error monitoring.
- OpenTelemetry for distributed tracing.
- Datadog, New Relic or similar APM platforms.
- CloudWatch for AWS logs and metrics.

Use a correlation ID to connect the browser request to backend logs.

```javascript
const requestId = crypto.randomUUID();

fetch("/api/orders", {
  headers: {
    "X-Request-ID": requestId,
  },
});
```

The backend should propagate or validate this identifier and include it in structured logs. Avoid trusting arbitrary client-supplied identifiers as authentication or authorization evidence.

## **1️⃣7️⃣ What is Express middleware, and where is it useful?**

Middleware is a function that executes during the request-response lifecycle.

It receives:

- `req`: request.
- `res`: response.
- `next`: passes control to the next middleware.

### **Example**

```javascript
function logger(req, res, next) {
  console.log(req.method, req.url);

  next();
}

app.use(logger);
```

### **Common middleware use cases**

| Middleware     | Purpose                       |
| -------------- | ----------------------------- |
| Logger         | Request logging               |
| Authentication | Verify user identity          |
| Authorization  | Check permissions             |
| Validation     | Validate request data         |
| CORS           | Configure cross-origin access |
| Helmet         | Security-related HTTP headers |
| Rate limiter   | Limit request frequency       |
| Error handler  | Centralized error handling    |

### **Middleware execution order**

```javascript
app.use(requestLogger);

app.use(express.json());

app.use(authMiddleware);

app.use("/api/orders", orderRoutes);

app.use(errorHandler);
```

Order matters. For example, JSON parsing should run before route handlers that read `req.body`.

## **1️⃣8️⃣ Can middleware execute asynchronous operations?**

Yes.

Middleware can perform asynchronous operations such as:

- Database queries.
- JWT verification.
- External API calls.
- Permission checks.
- Cache lookups.

```javascript
async function authMiddleware(req, res, next) {
  try {
    const user = await findUser(req.headers.authorization);

    if (!user) {
      return res.status(401).json({
        message: "Unauthorized",
      });
    }

    req.user = user;
    next();
  } catch (error) {
    next(error);
  }
}
```

## **1️⃣9️⃣ How do you handle errors in asynchronous middleware?**

Use centralized error handling.

For Express 5, rejected promises returned by route handlers and middleware are forwarded to error handling middleware.

For Express 4, explicitly catch errors and call `next(error)` or use a wrapper.

### **Error middleware**

```javascript
function errorHandler(err, req, res, next) {
  console.error(err);

  if (res.headersSent) {
    return next(err);
  }

  res.status(err.status || 500).json({
    success: false,
    message:
      err.status && err.status < 500 ? err.message : "Internal server error",
  });
}

app.use(errorHandler);
```

**Important:** Error middleware must have four parameters. It should be registered after routes. Never send stack traces or sensitive internal information to production clients.

## **2️⃣0️⃣ How would you execute multiple independent API calls efficiently?**

Use `Promise.all` or `Promise.allSettled`.

```javascript
async function loadDashboard() {
  const [users, orders, products] = await Promise.all([
    fetchUsers(),
    fetchOrders(),
    fetchProducts(),
  ]);

  return { users, orders, products };
}
```

For partial results:

```javascript
async function loadDashboard() {
  const results = await Promise.allSettled([
    fetchUsers(),
    fetchOrders(),
    fetchProducts(),
  ]);

  return {
    users: results[0],
    orders: results[1],
    products: results[2],
  };
}
```

For large batches, apply concurrency limits. Also consider:

- Request timeouts.
- Cancellation.
- Caching.
- Retry policies.
- Duplicate request elimination.
- Partial UI rendering.

# **Part 9. 🔍 Frontend Performance Debugging**

## **The interaction takes two seconds before the API request starts. Which DevTools panel would you inspect first?**

First choice: Performance panel

Why? The button click has already been detected, but the request has not started. This suggests the delay may occur during JavaScript execution before `fetch()` is called.

### **Investigation sequence**

**Button click detected**

**Chrome Performance panel**

Inspect Main thread, event handler and long tasks

**Find expensive JavaScript**

Synchronous calculation, blocking work, event handler delay

**Network panel**

Inspect request start, waiting time and response duration

Use React DevTools Profiler if the delay is associated with component rendering.

A useful distinction:

| Observation                          | First investigation            |
| ------------------------------------ | ------------------------------ |
| Click to request-start delay         | Performance panel              |
| Request starts but response is slow  | Network and backend tracing    |
| Response arrives but UI updates late | Performance and React Profiler |
| Browser becomes unresponsive         | Performance panel, long tasks  |
| Memory grows over time               | Memory panel                   |

# **Part 10. 🏗️ Advanced Frontend Architecture & Problem Solving**

## **1️⃣ 100K+ records: Optimize UI without compromising UX**

Do not render 100,000 DOM elements simultaneously.

Use a combination of:

1. Server-side pagination.
2. Server-side filtering and sorting.
3. Virtual scrolling.
4. Memoized calculations where beneficial.
5. Web Workers for CPU-heavy transformations.
6. Incremental rendering.
7. Efficient data structures.

[Supercharge the Way You Render Large Lists in React](https://images.openai.com/static-rsc-4/Og-Bt_DRS0UyMWM3lkHxHLQD9Ph5HwGq08VHxMhud-iPtrGsTpAt5TZ_FEYkT9ZQvbd_Wyn7bxOi8PDOrw2qVIxnpIIM7MjBvXHoJ-QbN7DjM1JD-nMGxVhzsSTAEvMBU4yfdvijIsbc9TwNTX0qkHimSH-o0EgPmBwjMvSiCxU?purpose=inline)

[uber.com](https://www.uber.com/au/en/blog/supercharge-the-way-you-render-large-lists-in-react/?utm_source=chatgpt.com)

**Important distinction:**

- Pagination reduces the amount of data transferred.
- Virtualization reduces the amount of DOM rendered.
- Web Workers move CPU-heavy JavaScript off the main thread.

For a financial transactions dashboard, fetch only the required page, render visible rows, and perform expensive exports or aggregations outside the main UI thread.

## **2️⃣ Improve global performance for users across countries**

Use a geographically distributed delivery architecture.

```plaintext
Global Users
     |
Nearest CDN Edge
     |
Cached Static Assets
     |
Regional API Gateway
     |
Backend Services
     |
Regional Database / Replicas
```

Techniques:

- CDN for static assets.
- Image optimization and modern formats.
- Compression using Brotli or gzip.
- HTTP/2 or HTTP/3 where supported.
- Regional API deployments.
- Database read replicas where appropriate.
- Cache popular data.
- Reduce JavaScript bundle size.
- Measure performance by region.

Do not blindly replicate all databases globally; consistency and data residency requirements matter.

## **3️⃣ Production SPA memory leak investigation**

Use Chrome DevTools Memory panel.

Steps:

1. Record baseline memory.
2. Perform repeated user interactions.
3. Take another heap snapshot.
4. Compare snapshots.
5. Inspect retaining paths.
6. Find objects that should have been released.
7. Fix and repeat the test.

Common causes:

- Unremoved event listeners.
- Unclosed WebSockets.
- Unreleased timers.
- Unbounded caches.
- Detached DOM nodes.
- Subscriptions that are never cleaned up.

React example:

```javascript
useEffect(() => {
  const handler = () => {
    console.log("Resize");
  };

  window.addEventListener("resize", handler);

  return () => {
    window.removeEventListener("resize", handler);
  };
}, []);
```

## **4️⃣ Third-party library breaks after upgrade**

Follow a controlled upgrade process:

1. Read the release notes and migration guide.
2. Check peer dependencies.
3. Inspect breaking changes.
4. Reproduce in a small isolated example.
5. Check TypeScript compatibility.
6. Review bundle-size and runtime changes.
7. Pin versions during investigation.
8. Add regression tests.
9. Test in staging before production.
10. Maintain a rollback path.

Use lockfiles and automated dependency scanning. Avoid upgrading every dependency simultaneously.

## **5️⃣ React DevTools and browser profiling**

**React DevTools Profiler:**

- Find frequently rendered components.
- Inspect render duration.
- Review why a component rendered.
- Compare commits.
- Find expensive subtrees.

**Chrome Performance:**

- Main-thread activity.
- JavaScript execution.
- Layout and paint.
- Long tasks.
- Network timing.

Use both because React Profiler explains React rendering, while Chrome Performance covers the complete browser execution pipeline.

## **6️⃣ Modernize a legacy frontend without disrupting functionality**

Use incremental migration rather than a complete rewrite by default.

Approach:

1. Audit existing architecture.
2. Identify business-critical workflows.
3. Add automated regression tests.
4. Establish shared API contracts.
5. Modernize tooling and build pipeline.
6. Migrate one feature at a time.
7. Use feature flags.
8. Monitor old and new implementations.
9. Remove legacy code only after validation.

A strangler-style migration can gradually replace legacy modules while the old application continues operating.

## **7️⃣ Protect sensitive information in frontend applications**

Key practices:

- Never put secrets in frontend bundles.
- Validate and authorize on the backend.
- Use HTTPS.
- Prevent XSS through safe rendering and appropriate CSP.
- Use secure cookie attributes for session credentials.
- Protect cookie-authenticated state-changing operations against CSRF.
- Avoid sensitive information in logs and analytics.
- Restrict third-party scripts.
- Apply dependency security updates.
- Avoid exposing internal API details.

Frontend validation improves UX but does not replace backend validation.

## **8️⃣ UI behaves differently across browsers and devices**

Debug systematically:

1. Reproduce the issue on affected browsers.
2. Compare viewport and device characteristics.
3. Inspect computed CSS.
4. Check browser compatibility.
5. Check feature support.
6. Inspect console and network errors.
7. Test keyboard and touch behavior.
8. Check font loading and layout shifts.

Use feature detection rather than user-agent assumptions wherever possible.

## **9️⃣ Critical feature fails during peak traffic**

Immediate response:

1. Confirm customer impact.
2. Check error rate, latency and throughput.
3. Identify the failing dependency.
4. Roll back or disable the affected feature using a feature flag if safe.
5. Reduce unnecessary load.
6. Protect critical dependencies with rate limiting and bulkheads.
7. Scale only if capacity is the actual issue.
8. Communicate incident status.
9. Preserve logs and traces.
10. Perform root-cause analysis after recovery.

Do not make an untested production change just to appear responsive.

## **🔟 Structure state management in complex React applications**

Use separate ownership boundaries.

| State                   | Recommended location           |
| ----------------------- | ------------------------------ |
| Input value             | Local state                    |
| Modal visibility        | Local state                    |
| Search/filter in URL    | URL state                      |
| Theme and locale        | Context                        |
| Complex shared workflow | Redux Toolkit or another store |
| API data                | TanStack Query / RTK Query     |
| Form state              | React Hook Form or local state |

Avoid placing every state variable in a global store.

# **Part 11. 🚀 Advanced Frontend Engineering**

## **1️⃣1️⃣ Build frontend monitoring for errors, performance and user-impacting issues**

Build an observability system around three categories:

**Errors**

Exceptions, failed requests

**Performance**

LCP, INP, CLS

**User impact**

Affected sessions, journeys

### **Implementation approach**

**Error monitoring**

```javascript
window.addEventListener("error", (event) => {
  reportError({
    message: event.message,
    filename: event.filename,
  });
});

window.addEventListener("unhandledrejection", (event) => {
  reportError({
    message: String(event.reason),
  });
});
```

**Performance monitoring**

Use the `web-vitals` library to capture:

- LCP.
- INP.
- CLS.

**Backend monitoring**

- API latency.
- HTTP error rates.
- Database query time.
- Queue depth.
- CPU and memory.

**Production tools:** Sentry, OpenTelemetry, Datadog, New Relic, CloudWatch.

Never collect passwords, access tokens, payment details or unnecessary personal information in telemetry.

## **1️⃣2️⃣ Process and display huge datasets without freezing the browser**

Use a layered approach:

| Problem                  | Solution                          |
| ------------------------ | --------------------------------- |
| Too much data downloaded | Server pagination                 |
| Too many DOM nodes       | Virtualization                    |
| Heavy calculations       | Web Workers                       |
| Expensive filtering      | Indexing and memoization          |
| Large rendering updates  | Incremental rendering             |
| Large exports            | Background processing             |
| Repeated API calls       | Caching and request deduplication |

Example Web Worker:

**main.js**

```javascript
const worker = new Worker(new URL("./dataWorker.js", import.meta.url), {
  type: "module",
});

worker.postMessage(largeDataset);

worker.onmessage = (event) => {
  console.log("Processed:", event.data);
};
```

**dataWorker.js**

```javascript
self.onmessage = (event) => {
  const data = event.data;

  const result = data.filter((item) => item.active);

  self.postMessage(result);
};
```

For very large datasets, avoid copying huge objects unnecessarily between the main thread and worker. Consider transferable buffers or shared memory where appropriate.

## **1️⃣3️⃣ Implement A/B testing safely**

A/B testing compares two or more variations of a feature.

Example:

- Variant A: Existing checkout button.
- Variant B: New checkout button.

### **Architecture**

```plaintext
Frontend
   |
Experiment SDK
   |
Feature Flag Service
   |
Variant Assignment
   |
User Experience
   |
Analytics Events
   |
Experiment Analysis
```

### **Important requirements**

1. Deterministic user assignment.
2. Consistent variant across sessions when appropriate.
3. Feature flag kill switch.
4. Gradual rollout.
5. Exposure tracking.
6. Conversion tracking.
7. Experiment versioning.
8. Avoid experiment contamination.
9. Respect consent and privacy requirements.
10. Define success and guardrail metrics before launching.

Example:

```javascript
function getVariant(userId, experimentId) {
  const key = `${experimentId}:${userId}`;

  let hash = 0;

  for (const char of key) {
    hash = (hash * 31 + char.charCodeAt(0)) >>> 0;
  }

  return hash % 100 < 50 ? "A" : "B";
}
```

This is an illustrative deterministic assignment method. A production experiment platform also needs controlled allocation, versioning, exposure logging, and statistical analysis.

## **1️⃣4️⃣ CSS animation performs poorly on mobile**

### **Step 1: Profile**

Use Chrome Performance:

- Inspect animation frames.
- Check layout and paint events.
- Look for dropped frames.
- Identify expensive selectors and effects.

### **Step 2: Prefer compositor-friendly properties**

Prefer:

```css
.card {
  transition: transform 200ms ease;
}

.card:hover {
  transform: translateY(-5px);
}
```

Avoid frequently animating properties that trigger layout, such as:

```css
/* Potentially expensive */
.card {
  transition:
    width 200ms,
    height 200ms;
}
```

### **Step 3: Additional improvements**

- Prefer `transform` and `opacity`.
- Avoid excessive shadows and filters.
- Reduce the number of simultaneous animations.
- Avoid layout thrashing.
- Use `will-change` selectively, not everywhere.
- Respect `prefers-reduced-motion`.
- Test on real mobile hardware.

## **1️⃣5️⃣ Architect real-time UI updates using WebSockets or Server-Sent Events**

Choose based on communication requirements.

| Feature               | WebSocket                      | SSE                                   |
| --------------------- | ------------------------------ | ------------------------------------- |
| Communication         | Bidirectional                  | Server to client                      |
| Client sends messages | Yes                            | Uses separate HTTP requests           |
| Server pushes updates | Yes                            | Yes                                   |
| Reconnection          | Application-managed or library | Built-in browser reconnection support |
| Use case              | Chat, collaboration, games     | Notifications, live dashboards        |

### **WebSocket architecture**

```plaintext
React Client
     |
WebSocket Gateway
     |
Authentication
     |
Message / Event Service
     |
Redis Pub/Sub or Broker
     |
Other Connected Clients
```

### **React example**

```javascript
function LiveUpdates() {
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    const socket = new WebSocket("wss://example.com/updates");

    socket.onmessage = (event) => {
      const message = JSON.parse(event.data);

      setMessages((prev) => [...prev, message]);
    };

    return () => {
      socket.close();
    };
  }, []);

  return (
    <ul>
      {messages.map((message) => (
        <li key={message.id}>{message.text}</li>
      ))}
    </ul>
  );
}
```

### **Production considerations**

- Authentication and authorization.
- Reconnection with exponential backoff and jitter.
- Heartbeats.
- Message sequence numbers.
- Duplicate detection.
- Backpressure.
- Connection limits.
- Horizontal scaling.
- Subscription management.
- Cleanup on unmount.
- Recovery of missed messages after reconnect.

For a dashboard, SSE can be simpler if updates only travel from server to client. For chat or collaborative editing, WebSockets are generally a better fit.

# **Part 12. Important Senior-Level Revision Questions**

These are the concepts I would prioritize for a senior React + Node.js interview.

| Area            | Must-know concepts                                  |
| --------------- | --------------------------------------------------- |
| REST API        | HTTP methods, status codes, idempotency, pagination |
| DSA             | LRU/LFU, heaps, BFS, DFS, DP, binary search         |
| System design   | Caching, queues, sharding, replication, consistency |
| React           | Hooks, Context, Redux, rendering, Suspense          |
| Performance     | Virtualization, Web Workers, Web Vitals             |
| API integration | Cancellation, retries, race conditions              |
| Accessibility   | ARIA, keyboard navigation, screen readers           |
| TypeScript      | Generics, unions, runtime validation                |
| Node.js         | Event loop, libuv, Worker Threads                   |
| Express         | Middleware, error handling, authentication          |
| Production      | Monitoring, tracing, rollback, incident response    |
| Architecture    | Microservices, outbox, Saga, CQRS                   |

## **A practical interview priority order**

**Priority 1 — Must be strong**

Highest

- React rendering, Hooks and state management.
- JavaScript closures, promises and event loop.
- API integration and production debugging.
- Node.js concurrency and error handling.
- DSA: Hash Maps, linked lists, trees, graphs and heaps.

  **Priority 2 — Senior-level differentiators**

- Large-scale frontend performance.
- System design and distributed systems.
- Authentication and security.
- CI/CD and deployment strategies.
- Observability and incident management.

  **Priority 3 — Architecture depth**

- Event sourcing and CQRS.
- Distributed caches.
- Real-time architectures.
- Worker pools and job schedulers.
- Microfrontend trade-offs.

**My recommendation:** Practice each topic in three stages: explain the concept in two minutes, implement a working example, and then answer three production-level follow-up scenarios. That combination demonstrates much more senior-level ability than memorizing definitions.
