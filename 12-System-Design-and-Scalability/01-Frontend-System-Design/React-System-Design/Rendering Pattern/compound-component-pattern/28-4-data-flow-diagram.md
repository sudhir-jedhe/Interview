# 4. Data Flow Diagram

## Compound + URL Sync

```txt
User Clicks Tab
        │
        ▼
onChange updates URL
        │
        ▼
Router state updated
        │
        ▼
activeTab prop changes
        │
        ▼
Compound Tabs updates UI
        │
        ▼
Consistent state everywhere
```

---

## Hooks + Compound Combined

```txt
Hook manages state
        │
        ▼
Compound uses Context
        │
        ▼
Children read Context
        │
        ▼
UI is composed declaratively
        │
        ▼
Design system consistency
```

---

