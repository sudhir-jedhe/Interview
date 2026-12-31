# 7. Introduce Event Contracts

Treat events like APIs.

Create documentation:

```typescript
interface CartItemAdded {
  event: "cart:item-added";

  productId: string;

  quantity: number;
}
```

Only event contracts are shared.

Not implementation details.

This aligns with event definitions acting as communication contracts between producers and consumers. [3](https://docs.aws.amazon.com/prescriptive-guidance/latest/micro-frontends-aws/routing-communication.html)[2](https://docs.aws.amazon.com/prescriptive-guidance/latest/micro-frontends-aws/cross-interactivity.html)

---

