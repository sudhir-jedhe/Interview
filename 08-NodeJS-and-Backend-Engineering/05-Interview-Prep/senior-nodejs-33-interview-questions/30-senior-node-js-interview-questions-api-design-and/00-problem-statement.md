# **Senior Node.js Interview Questions – API Design and Production Engineering**

These seven questions focus on production-ready Express.js and REST API architecture. I'll use banking and payment scenarios to explain the concepts, with Node.js code, design trade-offs and senior-level interview answers.

## **1. How do you approach API versioning (URI vs Header vs Content Negotiation)?**

<details><summary>Show Answer</summary>


API versioning allows us to introduce changes to an API without breaking existing consumers.

For example, suppose a banking application has a mobile app using an existing account API.

Initially, the API returns:

```json
{
  "accountId": 101,
  "balance": 50000
}
```

Later, the business requests additional information and a changed response structure:

```json
{
  "account": {
    "id": 101,
    "availableBalance": 50000,
    "currency": "INR"
  }
}
```

If we change the existing response directly, older mobile app versions may break.

API versioning helps us support both consumers.


</details>

### **Three approaches to API versioning**

**A. URI versioning**

The version is included in the endpoint URL.

```http
GET /api/v1/accounts/101
GET /api/v2/accounts/101
```

Express implementation:

```javascript
const express = require("express");

const app = express();

app.get("/api/v1/accounts/:id", (req, res) => {
  res.json({
    accountId: req.params.id,
    balance: 50000
  });
});

app.get("/api/v2/accounts/:id", (req, res) => {
  res.json({
    account: {
      id: req.params.id,
      availableBalance: 50000,
      currency: "INR"
    }
  });
});

app.listen(3000);
```

Advantages:

- Easy to understand.
- Easy to test using Postman or a browser.
- Easy to configure in API gateways.
- Clear separation between versions.

Disadvantage:

\- Version information appears in the URL.

**B. Header versioning**

The client specifies the API version using a custom HTTP header.

```http
GET /api/accounts/101
API-Version: 2
```

Express implementation:

```javascript
app.get("/api/accounts/:id", (req, res) => {
  const version = req.get("API-Version") || "1";

  if (version === "1") {
    return res.json({
      accountId: req.params.id,
      balance: 50000
    });
  }

  if (version === "2") {
    return res.json({
      account: {
        id: req.params.id,
        availableBalance: 50000,
        currency: "INR"
      }
    });
  }

  return res.status(400).json({
    message: "Unsupported API version"
  });
});
```

Advantages:

- URL remains unchanged.
- Version is separated from the resource identifier.

Disadvantages:

- Less visible when debugging.
- API documentation and caching configuration need to account for the header.
- Responses may need `Vary: API-Version` for correct HTTP caching.

**C. Content negotiation**

The client uses the HTTP `Accept` header to specify the desired representation.

```http
GET /api/accounts/101
Accept: application/vnd.bank.account-v2+json
```

Express implementation:

```javascript
app.get("/api/accounts/:id", (req, res) => {
  const accept = req.get("Accept") || "";

  if (accept.includes("application/vnd.bank.account-v2+json")) {
    return res.json({
      account: {
        id: req.params.id,
        availableBalance: 50000,
        currency: "INR"
      }
    });
  }

  if (accept.includes("application/json")) {
    return res.json({
      accountId: req.params.id,
      balance: 50000
    });
  }

  return res.status(406).json({
    message: "Unsupported response format"
  });
});
```

In production, use proper media-type parsing and define how unsupported or ambiguous media types are handled.

### **Comparison**

| Approach            | Version location   | Best use                                              |
| ------------------- | ------------------ | ----------------------------------------------------- |
| URI                 | `/api/v1/accounts` | Simple, explicit public APIs                          |
| Header              | `API-Version: 2`   | APIs where version metadata should stay out of URLs   |
| Content negotiation | `Accept` header    | APIs supporting different representations/media types |

### **Which approach would I choose?**

For a typical banking REST API, I would generally choose URI versioning because it is explicit, easy to understand, and straightforward to manage through gateways and API documentation.

However, the choice depends on existing consumers and organizational standards.

### **Senior-level considerations**

- Maintain backward compatibility wherever possible.
- Avoid introducing a new version for every small additive change.
- Maintain a deprecation and sunset policy.
- Document breaking changes.
- Track usage of older versions.
- Test contracts against existing consumers.
- Communicate migration timelines.

**Interview-ready answer:**

I use API versioning to introduce breaking changes without affecting existing consumers. URI versioning is my usual choice for public REST APIs because it is explicit and easy to manage. Header versioning and content negotiation are also valid approaches. I maintain backward compatibility, publish deprecation timelines, monitor older-version usage and ensure consumers have enough time to migrate.

## **2. How do you prevent blocking the event loop when doing heavy work in an Express route?**

<details><summary>Show Answer</summary>


Node.js executes JavaScript on the main event-loop thread for each process.

If an Express route performs CPU-intensive synchronous operations, the event loop gets blocked.

While blocked, that process cannot execute other JavaScript callbacks and handle other incoming requests promptly.


</details>

### **Example: Blocking Express route**

```javascript
app.get("/generate-report", (req, res) => {
  let result = 0;

  // CPU-intensive synchronous work
  for (let i = 0; i < 10000000000; i++) {
    result += i;
  }

  res.json({ result });
});
```

**Problem:**

While this loop executes, other requests handled by the same process can be delayed.

[Node Js’s Hidden Killer: Most of Issues Missed Without GC Insight | by Kamalendu Garai | Tech Pulse (Collatz Inc) | Medium](https://images.openai.com/static-rsc-4/OXzvhgQoUVrH7fQ17wDf_bfDv-ZAwcIAxTWam3ISIlRKHO7bHjaFZtYNaeuOz_xBK49jVvg9Nk6j1eh6JaCDdUf51SC3lCLbxJ6paXnkOkywpk0unknT_F3Lr4tKpg0xaLNG1LfkiCi4W9wAawcf9U73rzX6UPbexCnaL59IHhY?purpose=inline)

[medium.com](https://medium.com/tech-pulse-by-collatzinc/node-jss-hidden-killer-most-of-issues-missed-without-gc-insight-4d8ef9d28a16?utm_source=chatgpt.com)

