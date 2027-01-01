**API versioning** is the practice of managing changes to your application programming interface so that updates, refactoring, or breaking changes do not disrupt existing client applications (such as mobile apps, web frontends, or partner integrations).

---

## 1. Common API Versioning Strategies

### A. URI Path Versioning (Most Popular & Recommended)

The major version number is embedded directly into the URL path prefix.

- **Format:** `[https://api.example.com/v1/users](https://api.example.com/v1/users)` vs `[https://api.example.com/v2/users](https://api.example.com/v2/users)`
- **Pros:**
- Extremely clear, transparent, and easy to test directly in a browser or terminal.
- Trivial to route at the API Gateway or reverse proxy level (e.g., routing `/v1/*` to legacy servers and `/v2/*` to modern microservices).

- **Cons:**
- REST purists argue that URLs should identify resources (`/users`), not the representation version.

### B. Request Header Versioning

The version is passed inside a custom HTTP header rather than the URL.

- **Format:**
- Request: `GET /api/users` with header `X-API-Version: 2`

- **Pros:**
- Keeps URLs clean and focused purely on resource identification.

- **Cons:**
- Harder to test quickly without API clients like Postman or custom browser headers.
- Complicates caching at the CDN/proxy layer if headers are excluded from cache keys.

### C. Query Parameter Versioning

The version is passed as a query string parameter.

- **Format:** `[https://api.example.com/users?version=2](https://api.example.com/users?version=2)`
- **Pros:**
- Easy to implement and test.

- **Cons:**
- Makes CDN caching inefficient because query string variations create duplicate cache entries.

### D. Content Negotiation / Accept Header Versioning (Media Type Versioning)

The version is specified inside the standard `Accept` header using a custom media type.

- **Format:** `Accept: application/vnd.example.v2+json`
- **Pros:**
- The most RESTful approach according to strict HTTP specifications.

- **Cons:**
- Complex to implement, debug, and test. Offers poor developer experience (DX).

---

## 2. Breaking Changes vs. Non-Breaking Changes

Knowing _when_ you actually need to bump your API version saves you from unnecessary maintenance overhead:

- **Non-Breaking (Additive) Changes — _No version bump needed_:**
- Adding new optional request or response fields.
- Adding new optional query parameters.
- Adding a brand-new endpoint (`/api/v1/posts`).
- Changing the order of JSON object keys.

- **Breaking Changes — _Requires a new API version_:**
- Renaming or deleting an existing response field.
- Changing a field's data type (e.g., changing `id` from an integer to a UUID string).
- Making an optional request field mandatory.
- Removing an endpoint or changing HTTP methods.

---

## 3. Best Practices for API Versioning

1. **Prioritize Developer Experience (DX):** URI path versioning (`/v1/`) remains the industry standard because it is immediately visible in code, logs, and documentation.
2. **Consider Date-Based Versioning:** Instead of numeric versioning (`v1`, `v2`), major platforms (like Stripe and GitHub) use date-based versioning (e.g., `2026-06-06`). This allows clients to opt into updates incrementally rather than facing massive all-at-once migrations.
3. **Enforce a Sunset Policy:** Never maintain legacy versions indefinitely. Provide a clear deprecation schedule (e.g., 6 to 12 months notice), document migrations in your changelog, and emit deprecation warnings in response headers:

```http
Warning: 299 - "API v1 is deprecated. Please migrate to v2 by December 31, 2026."

```

A **breaking change** in an API is any modification to the API contract that causes existing client applications (such as mobile apps, frontend web pages, or third-party integrations) to fail, crash, or return errors without code updates on the client side.

When you introduce a breaking change, you break the "backward compatibility" of your system. This is the primary reason why APIs increment their major version numbers (e.g., moving from `/v1/` to `/v2/`).

---

## Common Examples of Breaking Changes

Here are the most frequent ways developers accidentally introduce breaking changes:

### 1. Renaming or Deleting Existing Fields

If a client relies on a specific property name in a JSON response, changing or removing it will cause the client's code to evaluate it as `undefined`.

- **Before (v1):** `{"userId": 101, "firstName": "Sudhir"}`
- **Breaking Change (v2):** `{"userId": 101, "fullName": "Sudhir"}` _(Renaming `firstName` to `fullName` breaks any frontend code looking for `user.firstName`)._
- **Breaking Change:** Removing `firstName` entirely.

### 2. Changing Data Types

If an API changes the expected data type of a field, client-side math, string operations, or parsing logic will break.

- **Before (v1):** `"id": 12345` (Integer)
- **Breaking Change:** `"id": "12345"` (String) — _Client code doing strict comparisons (`id === 12345`) or mathematical operations will fail._

### 3. Making an Optional Field Mandatory

If a request payload previously treated a field as optional, making it required in an update will cause all older client versions that don't send that field to receive `400 Bad Request` errors.

- **Before (v1):** `POST /posts` with just `{"title": "Hello"}` succeeds.
- **Breaking Change:** Making `category` mandatory (`{"title": "Hello", "category": "tech"}`), causing older clients omitting `category` to fail.

### 4. Removing or Relocating an Endpoint

- **Before (v1):** `GET /api/v1/users`
- **Breaking Change:** Deleting `/users` or moving it to `/api/v1/accounts/users` without keeping a redirect or legacy route.

### 5. Changing Error Codes or Structure

If an API shifts from returning errors as a string message (`{"error": "Invalid password"}`) to a nested array (`{"errors": [{"code": "INVALID_PASSWORD"}]}`), client error-handling blocks will break.

---

## What is NOT a Breaking Change? (Additive Changes)

Changes that **do not** break existing clients are called **non-breaking** or **additive changes**. You can deploy these to a live API without bumping the version number:

- Adding a brand-new endpoint (`POST /api/v1/comments`).
- Adding a new optional field to a JSON response (`{"id": 1, "name": "Sudhir", "middleName": "Arvind"}`).
- Adding a new optional query parameter (`?includeProfile=true`).

Your notes cover the important parts of **API versioning and breaking changes**. For a senior React / Node.js interview, I would add a few important technical details and practical implementation patterns.

# **1. API versioning strategies — comparison**

| Strategy        | Example                                   | Best consideration                            |
| --------------- | ----------------------------------------- | --------------------------------------------- |
| URI path        | `/api/v1/users`                           | Simple routing, debugging and documentation   |
| Custom header   | `X-API-Version: 2`                        | Keeps resource URLs unchanged                 |
| Query parameter | `/users?version=2`                        | Easy to test, but cache configuration matters |
| Accept header   | `Accept: application/vnd.example.v2+json` | Uses HTTP content negotiation                 |

**Interview recommendation:** URI path versioning is usually the simplest default for a public REST API. However, there is no universally correct strategy. Choose based on client needs, gateway architecture, caching and operational complexity.

One important clarification: query parameters do not automatically make CDN caching inefficient. The actual behavior depends on the CDN cache-key configuration.

# **2. Breaking vs non-breaking changes**

A useful distinction is whether the change breaks an existing consumer's assumptions.

| Change                                | Usually breaking? |
| ------------------------------------- | ----------------- |
| Add optional response field           | No                |
| Add new endpoint                      | No                |
| Add optional query parameter          | No                |
| Remove response field                 | Yes               |
| Rename response field                 | Yes               |
| Change field type                     | Yes               |
| Make optional request field mandatory | Yes               |
| Change response object into an array  | Yes               |
| Change error response structure       | Yes               |
| Change default sorting behavior       | Potentially       |
| Add a new enum value                  | Potentially       |
| Change authentication requirements    | Yes               |
| Change pagination semantics           | Potentially       |

**Important senior-level nuance:** Adding a response field is generally backward-compatible, but not guaranteed to be safe.

For example, an older client might use exhaustive enum validation, strict JSON schema validation, or assumptions about the exact response shape.

Likewise, adding a new enum value can break clients that assume only a fixed set of values exists.

# **3. Node.js implementation: support v1 and v2**

Suppose your existing API returns:

**Version 1**

```json
{
  "userId": 101,
  "firstName": "Sudhir",
  "lastName": "Jedhe"
}
```

**Version 2**

```json
{
  "id": "101",
  "fullName": "Sudhir Jedhe"
}
```

You can maintain a shared business-logic layer and use different response serializers.

```javascript
const express = require("express");

const app = express();

// Shared business logic
async function getUserById(id) {
  return {
    id: 101,
    firstName: "Sudhir",
    lastName: "Jedhe",
  };
}

// Version-specific serializers
function serializeUserV1(user) {
  return {
    userId: user.id,
    firstName: user.firstName,
    lastName: user.lastName,
  };
}

function serializeUserV2(user) {
  return {
    id: String(user.id),
    fullName: `${user.firstName} ${user.lastName}`,
  };
}

app.get("/api/v1/users/:id", async (req, res, next) => {
  try {
    const user = await getUserById(req.params.id);
    res.json(serializeUserV1(user));
  } catch (error) {
    next(error);
  }
});

app.get("/api/v2/users/:id", async (req, res, next) => {
  try {
    const user = await getUserById(req.params.id);
    res.json(serializeUserV2(user));
  } catch (error) {
    next(error);
  }
});

app.listen(3000);
```

The key architecture principle:

- Business logic should be shared where behavior is genuinely the same.
- Version-specific request validation and response serialization should be isolated.
- Avoid duplicating the entire backend for every API version.

# **4. How to migrate from v1 to v2 safely**

Consider a React application that currently uses:

```javascript
const response = await fetch("/api/v1/users/101");
const user = await response.json();

console.log(user.firstName);
```

You want to migrate to v2.

Use an expand–migrate–contract strategy.

1. **Step 1 — Expand**

   Deploy v2 while keeping v1 operational. Both versions are supported.

2. **Step 2 — Migrate**

   Update React applications and partner integrations to use v2. Test their contracts.

3. **Step 3 — Monitor**

   Track v1 traffic, consumer identities, errors and remaining active clients.

4. **Step 4 — Deprecate**

   Announce the retirement date and provide migration documentation.

5. **Step 5 — Contract**

   Retire v1 only after the agreed migration period and consumer readiness checks.

This approach avoids forcing every client to upgrade simultaneously.

# **5. Deprecation headers**

Your notes mention the `Warning: 299` header. That is worth recognizing, but it is an older HTTP warning mechanism.

For a modern deprecation strategy, consider:

```http
Deprecation: @1798675200
Sunset: Fri, 31 Dec 2027 23:59:59 GMT
Link: <https://api.example.com/docs/migrations/v1-to-v2>; rel="deprecation"
```

- `Deprecation` communicates that an API is deprecated.
- `Sunset` communicates the planned retirement date.
- `Link` can point to migration documentation.

The date values above are illustrative. Deprecation and sunset are different: a deprecated API can continue operating until its sunset date.

# **6. React frontend: avoid scattering API versions**

A useful frontend architecture is to centralize API calls.

```typescript
const API_BASE_URL = "/api/v2";

export async function getUser(userId: string) {
  const response = await fetch(`${API_BASE_URL}/users/${userId}`);

  if (!response.ok) {
    throw new Error(`HTTP error: ${response.status}`);
  }

  return response.json();
}
```

Components use the API service rather than hardcoding URLs:

```typescript
const user = await getUser("101");
```

Benefits:

- Easier migration from v1 to v2.
- Centralized authentication and error handling.
- Easier testing and mocking.
- Consistent request and response behavior.

For applications consuming multiple API versions, create separate version-specific clients rather than relying on one global version string.

# **7. Senior-level interview scenarios**

These are particularly useful to practise.

**Q1.** You have three React applications consuming `/api/v1/users`. You need to introduce v2. How do you migrate without breaking existing applications?

Expected points: parallel version support, contract tests, consumer tracking, migration plan and deprecation.

**Q2.** You add an optional field to a response, but an older React application crashes. Is this still a non-breaking change?

Expected points: strict schema validation, exhaustive assumptions, consumer-driven contract tests and compatibility testing.

**Q3.** Your API v1 and v2 use different response formats but share the same database. How do you structure the Node.js backend?

Expected points: shared domain/service layer, version-specific DTOs, serializers and validators.

**Q4.** A mobile application cannot be updated immediately. How do you safely retire v1?

Expected points: usage telemetry, supported migration window, consumer communication, staged retirement and exception handling.

**Q5.** You add a new enum value to an existing response. Could this break existing clients?

Expected points: exhaustive switches, strict schema validation, unknown-value fallback and tolerant client parsing.

**Q6.** How do you prevent developers from accidentally introducing breaking API changes?

Expected points:

- OpenAPI specifications.
- Schema compatibility checks in CI/CD.
- Consumer-driven contract testing.
- Integration tests.
- Deprecation policies.
- Versioned API documentation.

## **8. Quick interview revision**

| Concept                 | Remember                                       |
| ----------------------- | ---------------------------------------------- |
| API versioning          | Manage incompatible API contract changes       |
| Backward compatibility  | Existing consumers continue working            |
| URI versioning          | `/api/v1/users`                                |
| Additive change         | Add optional fields or endpoints               |
| Breaking change         | Remove, rename or change existing contract     |
| DTO                     | Version-specific data transfer object          |
| Serializer              | Converts domain data into API response         |
| Deprecation             | Announces planned retirement                   |
| Sunset                  | Communicates retirement date                   |
| Contract testing        | Checks compatibility between API and consumers |
| Expand–migrate–contract | Safely introduces breaking changes             |

**The strongest senior-level answer:** API versioning is not simply creating `/v2`. It is a compatibility strategy involving contract design, consumer tracking, version-specific serialization, automated testing, observability and controlled migration.
