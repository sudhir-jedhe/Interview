# Simple Priority Fetcher

```ts
class PriorityFetcher {
  async execute(tasks: FetchTask[]) {
    const sortedTasks = [...tasks].sort(
      (a, b) => b.priority - a.priority
    );

    const results = [];

    for (const task of sortedTasks) {
      const result = await task.request();

      results.push(result);
    }

    return results;
  }
}
```

Usage:

```ts
const fetcher = new PriorityFetcher();

await fetcher.execute([
  {
    id: "analytics",
    priority: 10,
    request: fetchAnalytics,
  },
  {
    id: "profile",
    priority: 100,
    request: fetchProfile,
  },
]);
```

Execution order:

```text
1. Profile
2. Analytics
```

***

