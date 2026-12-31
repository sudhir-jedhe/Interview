# Data Model

```ts
interface FetchTask {
  id: string;

  priority: number;

  request: () => Promise<any>;
}
```

Example:

```ts
{
  id: "user-profile",
  priority: 100,
  request: fetchUserProfile
}
```

***

