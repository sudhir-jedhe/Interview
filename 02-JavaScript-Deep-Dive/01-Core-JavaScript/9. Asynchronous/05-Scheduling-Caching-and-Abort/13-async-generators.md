# Cursor-Based Pagination (REST & GraphQL)

Async generators (`async function*`) combined with `for await...of` decouple pagination mechanics (cursors, page numbers, rate limits, and `Error.cause` handling) from your business logic. Instead of buffering thousands of records into memory before processing, consumers pull items lazily one page at a time and can `break` early to stop fetching unnecessary pages.

### 1. Cursor-Based Pagination (REST & GraphQL)

Cursor-based pagination is the standard for modern APIs (Stripe, GitHub, GraphQL Relay). Notice how `yield*` delegates iteration to each page's item array so the caller receives individual items rather than page envelopes.

```javascript
async function* paginateCursorApi(baseUrl, { signal, pageSize = 50 } = {}) {
  let cursor = null;

  do {
    const url = new URL(baseUrl);
    url.searchParams.set('limit', String(pageSize));
    if (cursor) {
      url.searchParams.set('cursor', cursor);
    }

    const response = await fetch(url, { signal });
    if (!response.ok) {
      throw new Error(`Pagination request failed (${response.status})`, {
        cause: { url: url.toString(), status: response.status },
      });
    }

    const { data, nextCursor } = await response.json();

    // Yield each item individually to the consumer
    yield* data;

    cursor = nextCursor;
  } while (cursor);
}

```

**Consuming with automatic early exit:**

```javascript
const controller = new AbortController();

// Stops fetching further pages automatically as soon as 150 matching users are found!
const activeAdmins = [];
for await (const user of paginateCursorApi('https://api.example.com/users', { signal: controller.signal })) {
  if (user.role === 'admin' && user.isActive) {
    activeAdmins.push(user);
    if (activeAdmins.length === 150) {
      break; // Exits the generator cleanly via its finally block
    }
  }
}

```

---

### 2. GraphQL Relay-Style Pagination

GraphQL APIs typically nest items under `edges[].node` and expose `pageInfo { hasNextPage endCursor }`. Wrapping the GraphQL POST request inside an async generator hides the boilerplate completely:

```javascript
async function* paginateGraphQL(endpoint, query, variables = {}, extractConnection) {
  let after = null;
  let hasNextPage = true;

  while (hasNextPage) {
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        query,
        variables: { ...variables, after },
      }),
    });

    const json = await res.json();
    if (json.errors?.length) {
      throw new Error('GraphQL pagination error', { cause: json.errors });
    }

    const connection = extractConnection(json.data);
    for (const edge of connection.edges) {
      yield edge.node;
    }

    hasNextPage = connection.pageInfo.hasNextPage;
    after = connection.pageInfo.endCursor;
  }
}

// Usage:
const repos = paginateGraphQL(
  'https://api.github.com/graphql',
  GET_ORG_REPOS_QUERY,
  { org: 'nodejs' },
  (data) => data.organization.repositories
);

for await (const repo of repos) {
  console.log(repo.name);
}

```

---

### 3. Link-Header Pagination (`rel="next"`)

Many REST APIs (like GitHub REST or Shopify) return the next page URL inside the HTTP `Link` header rather than the JSON body:

```javascript
function parseNextLink(linkHeader) {
  if (!linkHeader) return null;
  const match = linkHeader.match(/<([^>]+)>;\s*rel="next"/);
  return match ? match[1] : null;
}

async function* paginateLinkHeader(initialUrl, headers = {}) {
  let nextUrl = initialUrl;

  while (nextUrl) {
    const res = await fetch(nextUrl, { headers });
    if (!res.ok) {
      throw new Error(`HTTP ${res.status} fetching ${nextUrl}`);
    }

    const items = await res.json();
    yield* items;

    nextUrl = parseNextLink(res.headers.get('Link'));
  }
}

```

---

### 4. Production Enhancements: Rate Limiting, Prefetching, and Cleanup

#### A. Respecting Rate Limits Between Pages

Add a lightweight delay or read `Retry-After` headers inside the generator loop so consumers don't need to manage throttling:

```javascript
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function* paginateWithThrottle(fetchPage, delayMs = 200) {
  let page = 1;
  while (true) {
    const { items, hasMore } = await fetchPage(page++);
    yield* items;
    if (!hasMore) break;
    await sleep(delayMs);
  }
}

```

#### B. Prefetching the Next Page While Processing the Current Page

By default, `async function*` pauses network requests while the `for await...of` body processes items. You can overlap network I/O with processing by kicking off the next page fetch *before* yielding the current page's items:

```javascript
async function* paginateWithPrefetch(fetchPage) {
  let nextPromise = fetchPage(null);

  while (nextPromise) {
    const { items, nextCursor } = await nextPromise;
    // Start fetching page N+1 immediately while consumer processes page N
    nextPromise = nextCursor ? fetchPage(nextCursor) : null;
    yield* items;
  }
}

```

#### C. Cleanup on Early `break` or `throw`

If a consumer exits a `for await...of` loop early (`break` or `return`), JavaScript automatically invokes the generator's `finally` block—making it ideal for releasing locks, closing cursors, or logging metrics:

```javascript
async function* trackedPaginator(url) {
  let pagesFetched = 0;
  try {
    let cursor = null;
    do {
      const page = await fetchPage(url, cursor);
      pagesFetched++;
      yield* page.items;
      cursor = page.nextCursor;
    } while (cursor);
  } finally {
    // Always runs, even if the consumer breaks out on item #3!
    console.debug(`Pagination finished after ${pagesFetched} page(s).`);
  }
}

```
