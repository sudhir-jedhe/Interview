# What is GraphQL, and how does it compare to a traditional REST API for handling incoming r

### 53. What is GraphQL, and how does it compare to a traditional REST API for handling incoming requests?

* **REST:** Resource-centric architecture where endpoints return fixed payloads (often causing over-fetching or under-fetching across multiple requests).
* **GraphQL:** Query language for APIs where clients declare exact field requirements in a single POST request.

```graphql
# GraphQL client query request
query {
  user(id: "123") {
    name
    email
    orders(limit: 2) {
      total
    }
  }
}

```

---

