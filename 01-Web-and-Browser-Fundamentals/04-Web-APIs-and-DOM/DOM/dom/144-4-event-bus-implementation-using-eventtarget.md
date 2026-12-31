# 4. Event Bus Implementation using `EventTarget`

```ts
type EventCallback<T> = (payload: T) => void;

class DOMEventBus<Events extends Record<string, any>> {
  private target: EventTarget;

  constructor() {
    this.target = new EventTarget();
  }

  publish<K extends keyof Events>(eventName: K, payload: Events[K]): void {
    const event = new CustomEvent(String(eventName), {
      detail: payload,
    });

    this.target.dispatchEvent(event);
  }

  subscribe<K extends keyof Events>(
    eventName: K,
    callback: EventCallback<Events[K]>,
  ): () => void {
    const handler = (event: Event) => {
      const customEvent = event as CustomEvent<Events[K]>;
      callback(customEvent.detail);
    };

    this.target.addEventListener(String(eventName), handler);

    return () => {
      this.target.removeEventListener(String(eventName), handler);
    };
  }
}

export const eventBus = new DOMEventBus<AppEvents>();
```

The browser `PerformanceObserver` source is not related here, but the DOM event approach itself is supported by browser-native event APIs; `CustomEvent` is commonly used as a zero-dependency event bus pattern in micro-frontend communication guidance. [3](https://micro-frontend-architecture.com/cross-app-state-context-sharing/event-bus-patterns-for-decoupled-apps/broadcastchannel-vs-rxjs-vs-customevent-for-event-bus/)[4](https://docs.bswen.com/blog/2026-04-30-customevent-state-management/)

---

# 5. Publishing an Event

Example: Cart micro-frontend publishes an event.

```ts
eventBus.publish("cart:item-added", {
  productId: "P101",
  quantity: 2,
});
```

---

