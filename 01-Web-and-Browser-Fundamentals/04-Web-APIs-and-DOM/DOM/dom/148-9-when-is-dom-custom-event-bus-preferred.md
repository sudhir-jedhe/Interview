# 9. When is DOM Custom Event Bus Preferred?

## Prefer Event Bus when

```text
Micro-frontends are loosely coupled
Different teams own different modules
Different frameworks are used
Events are transient
No shared global state is required
Communication is cross-boundary
```

Examples:

```text
cart:item-added
notification:show
modal:open
analytics:track-click
auth:user-logged-out
```

External guidance describes CustomEvent as useful when you want zero dependencies and DOM-native semantics for in-page communication, while BroadcastChannel is more suitable when communication must cross browser tabs. [3](https://micro-frontend-architecture.com/cross-app-state-context-sharing/event-bus-patterns-for-decoupled-apps/broadcastchannel-vs-rxjs-vs-customevent-for-event-bus/)

---

