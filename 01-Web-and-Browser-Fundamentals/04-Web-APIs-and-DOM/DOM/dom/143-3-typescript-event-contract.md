# 3. TypeScript Event Contract

First define event contracts.

```ts
type AppEvents = {
  "cart:item-added": {
    productId: string;
    quantity: number;
  };

  "auth:user-logged-in": {
    userId: string;
    name: string;
  };

  "notification:show": {
    message: string;
    type: "success" | "error" | "info";
  };
};
```

This avoids random event names such as:

```ts
"open";
"update";
"change";
```

and encourages namespaced event names.

---

