# Communication Pattern 3: Cross-Framework Messaging

Problem:

```text
React App
Angular App
Vue App

Need Shared Events
```

Do NOT let them call each other directly.

Use:

```text
Event Bus
```

instead.

Multiple sources describe CustomEvent/Event Bus approaches as the preferred way to decouple independently developed applications and web components. [5](https://dev.to/ujja/web-components-in-angular-integrating-react-components-across-framework-boundaries-29l5)[6](https://docs.bswen.com/blog/2026-04-30-customevent-state-management/)[7](https://stackoverflow.com/questions/55001211/how-to-communicate-between-web-components-native-ui)

---

## Shared Event Bus

```javascript
class EventBus {
  publish(eventName, payload) {
    window.dispatchEvent(
      new CustomEvent(eventName, {
        detail: payload,
      }),
    );
  }

  subscribe(eventName, handler) {
    window.addEventListener(eventName, handler);
  }
}
```

---

