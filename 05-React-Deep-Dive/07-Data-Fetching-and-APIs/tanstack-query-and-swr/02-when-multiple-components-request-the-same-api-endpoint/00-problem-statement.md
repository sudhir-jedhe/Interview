# Key Architectural Concepts

When **multiple components request the same API endpoint simultaneously or repeatedly**, making duplicate network calls degrades application performance and overloads the server.

To avoid duplicate network requests and achieve **Caching**, **Background Updates**, and **Request Deduplication**, you can use the following battle-tested solutions:

---

### Key Architectural Concepts

```text
┌────────────────────────────────────────────────────────┐
│ MULTIPLE COMPONENTS CALLING SAME API                   │
│ Component A ──┐                                        │
│ Component B ──┼──► [ Request Deduplication Layer ]     │
│ Component C ──┘              │                         │
└──────────────────────────────┼─────────────────────────┘
                               │
               ┌───────────────┴───────────────┐
               ▼                               ▼
       [ Read from Cache ]           [ Single Network Fetch ]
     (Instant UI Response)           (Fires only 1 request)

```

---

