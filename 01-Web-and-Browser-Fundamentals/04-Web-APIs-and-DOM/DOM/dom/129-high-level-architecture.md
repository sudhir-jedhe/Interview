# High-Level Architecture

```text
                 Shell
                   │
          ┌────────┼────────┐
          │        │        │
          ▼        ▼        ▼
        MFE-A    MFE-B    MFE-C
           \       |      /
            \      |     /
             ▼     ▼    ▼
              Event Bus
```

Rule:

```text
Micro Frontends
Should NOT Talk Directly
```

Instead:

```text
Publish Event
      ↓
Event Bus
      ↓
Subscribers React
```

This preserves loose coupling. [2](https://docs.aws.amazon.com/prescriptive-guidance/latest/micro-frontends-aws/cross-interactivity.html)[3](https://docs.aws.amazon.com/prescriptive-guidance/latest/micro-frontends-aws/routing-communication.html)[1](https://persistentsystems.sharepoint.com/sites/EIS-SE-UserExperience/_layouts/15/Doc.aspx?sourcedoc=%7BD0615EB2-EDC6-455C-9C16-7BF5AB558081%7D&file=28%20MM%20Micro-Frontends%20Communication%2015%20Nov.docx&action=default&mobileredirect=true&DefaultItemOpen=1)

---

