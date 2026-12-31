# Request Queue With Concurrency Limit

Assume:

```text
50 API requests
```

Don't fire all at once.

Create concurrency control.

```ts
class FetchQueue {
  constructor(limit = 5) {
    this.limit = limit;
  }
}
```

Execution:

```text
Run 5 requests
↓
When one finishes
↓
Start next
```

Benefits:

* Prevents browser congestion
* Protects backend
* Better UX

***

