# Goal

Load data according to priority:

```text
Priority 1
├─ User Profile
├─ Permissions

Priority 2
├─ Notifications

Priority 3
├─ Dashboard Widgets

Priority 4
├─ Recommendations
├─ Analytics
```

Result:

```text
Critical UI renders first
↓
Secondary features load later
↓
Background data loads last
```

***

