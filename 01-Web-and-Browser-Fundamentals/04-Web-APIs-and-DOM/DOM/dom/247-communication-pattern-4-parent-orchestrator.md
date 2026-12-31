# Communication Pattern 4: Parent Orchestrator

For large systems:

```text
React
Angular
Vue
Web Components
```

introduce a shell application.

```text
Shell
 ├─ React MFE
 ├─ Angular MFE
 ├─ Vue MFE
 └─ Web Components
```

The shell becomes:

```text
Event Router
State Coordinator
```

This aligns with recommendations that parent applications mediate interactions instead of tightly coupling sibling components. [7](https://stackoverflow.com/questions/55001211/how-to-communicate-between-web-components-native-ui)

---

