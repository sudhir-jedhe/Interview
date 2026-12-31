# 6. Isolate Framework Internals

Problem:

```text
React Synthetic Events
Angular Events
Vue Events
DOM Events
```

may coexist.

Architecture rule:

```text
Framework Events Stay Internal
```

Only expose:

```text
Custom Events
Event Bus Messages
Public Contracts
```

to other MFEs.

---

