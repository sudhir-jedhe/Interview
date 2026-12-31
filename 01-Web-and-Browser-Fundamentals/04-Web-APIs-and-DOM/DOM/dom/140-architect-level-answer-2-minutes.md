# Architect-Level Answer (2 Minutes)

> For nested micro-frontends developed by multiple teams, I would avoid relying on native DOM propagation as the primary communication mechanism. Instead, I would establish clear ownership boundaries and use an event-bus or well-defined CustomEvent contracts orchestrated by the shell application. All shared events would be namespaced, versioned, and documented to prevent collisions. Each micro-frontend would handle delegated events only within its root container and expose business-level events such as `cart:item-added` rather than raw DOM interactions. I would avoid using `stopPropagation()` except for local UI concerns because it creates hidden coupling across teams. Framework-specific events remain internal, while cross-MFE communication happens through an event bus, ensuring loose coupling, easier testing, predictable behaviour, and independent deployments. [1](https://persistentsystems.sharepoint.com/sites/EIS-SE-UserExperience/_layouts/15/Doc.aspx?sourcedoc=%7BD0615EB2-EDC6-455C-9C16-7BF5AB558081%7D&file=28%20MM%20Micro-Frontends%20Communication%2015%20Nov.docx&action=default&mobileredirect=true&DefaultItemOpen=1)[2](https://docs.aws.amazon.com/prescriptive-guidance/latest/micro-frontends-aws/cross-interactivity.html)[3](https://docs.aws.amazon.com/prescriptive-guidance/latest/micro-frontends-aws/routing-communication.html)

---

### 9

