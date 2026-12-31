# 2. Contract Testing Between MFEs

## Problem

Cart Team deploys:

### Old Contract

```json
{
  "cartCount": 5
}
```

Checkout expects:

```json
{
  "cartCount": 5
}
```

---

Cart Team changes:

```json
{
  "items": 5
}
```

Checkout breaks.

No compile error.

No build failure.

Only production outage.

Internal MFE guidance emphasises clear interfaces, predictable communication, and avoiding runtime integration failures through strong contracts between modules.

---

## Contract-First Design

Create a shared definition.

```typescript
export interface CartUpdatedEvent {
  cartCount: number;

  amount: number;
}
```

---

## Consumer Contract Tests

Checkout defines:

```typescript
describe("Cart Contract", () => {
  expect(event).toHaveProperty("cartCount");

  expect(event).toHaveProperty("amount");
});
```

CI validates every deployment.

---

## Event Versioning

Avoid:

```text
cart:updated
```

Use:

```text
cart:updated:v1

cart:updated:v2
```

Example:

```javascript
window.dispatchEvent(new CustomEvent("cart:updated:v2"));
```

---

## Backward Compatibility

Instead of:

```json
{
  "items": 5
}
```

support:

```json
{
  "cartCount": 5,
  "items": 5
}
```

during migration.

---

## CI/CD Validation Pipeline

```text
Build
↓
Unit Tests
↓
Contract Tests
↓
Integration Tests
↓
Deploy
```

Recommended for:

```text
API Contracts
Events
Shared Interfaces
Module Federation Contracts
```

---

