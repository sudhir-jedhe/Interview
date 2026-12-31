# 3. Monitoring & Tracing Cross-MFE User Flows

One of the hardest MFE problems:

```text
User clicks Checkout
↓
Header MFE
↓
Cart MFE
↓
Checkout MFE
↓
Payment MFE
↓
Backend
```

Which component is slow?

Which component failed?

Observability guidance for micro-frontends recommends distributed tracing, module attribution, performance monitoring and tracing across independently deployed modules.

---

# Correlation IDs

Generate once:

```javascript
const traceId = crypto.randomUUID();
```

Attach everywhere:

```javascript
{
  traceId: traceId;
}
```

---

