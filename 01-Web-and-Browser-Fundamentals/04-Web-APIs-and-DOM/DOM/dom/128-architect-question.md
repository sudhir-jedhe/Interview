# Architect Question

## If a page has nested micro-frontends developed by different teams, how would you prevent event collisions and propagation issues?

This is a **Staff/Principal Frontend Architect** question.

The challenge is not DOM events themselves.

The challenge is:

```text
Team A → React
Team B → Angular
Team C → Vue
Team D → Vanilla JS

All running on the same page
```

Without governance, you'll see:

❌ Event collisions

❌ Duplicate listeners

❌ stopPropagation() breaking other MFEs

❌ Global event pollution

❌ Memory leaks

❌ Unexpected side effects

Micro-frontend guidance in your enterprise content recommends loose coupling and communication through events or event buses rather than tight dependencies. 28 MM Micro-Frontends Communication 15 Nov.docx discusses event buses and custom events, while Cross-interactivity using events - AWS Prescriptive Guidance recommends an event-bus pattern orchestrated by the shell. [1](https://persistentsystems.sharepoint.com/sites/EIS-SE-UserExperience/_layouts/15/Doc.aspx?sourcedoc=%7BD0615EB2-EDC6-455C-9C16-7BF5AB558081%7D&file=28%20MM%20Micro-Frontends%20Communication%2015%20Nov.docx&action=default&mobileredirect=true&DefaultItemOpen=1)[2](https://docs.aws.amazon.com/prescriptive-guidance/latest/micro-frontends-aws/cross-interactivity.html)

---

