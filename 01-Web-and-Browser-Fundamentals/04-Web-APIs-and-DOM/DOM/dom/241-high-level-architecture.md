# High-Level Architecture

```text
            Event Bus

        ▲       ▲       ▲
        │       │       │

      React   Angular   Vue
          ▲      ▲      ▲
          │      │      │

        Web Components
```

Use:

```text
Properties/Attributes
↓
Custom Events
↓
Shared Event Bus
```

as the communication contract.

---

