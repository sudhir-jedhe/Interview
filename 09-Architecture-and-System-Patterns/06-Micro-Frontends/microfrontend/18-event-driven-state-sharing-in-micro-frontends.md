# Event-Driven State Sharing in Micro Frontends

Event-driven communication is ideal when MFEs need to share state without directly depending on each other. Internal micro-frontend guidance and examples describe using event buses and custom events for communication and state coordination between independently deployed modules.

---

## Architecture

```text
Cart MFE
    │
    ▼
Publish Event
    │
    ▼
 Event Bus
 ┌──┼───────┐
 ▼  ▼       ▼
Header   Checkout   Analytics
 MFE      MFE         MFE
```

Benefits:

```text
Loose Coupling
Cross Framework Communication
Independent Deployment
Scalability
```

---

