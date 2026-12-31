# 13. Security and Governance

For enterprise micro-frontends, do not allow uncontrolled event names and payloads.

## Recommended Rules

```text
1. Namespace event names
2. Define TypeScript contracts
3. Validate payloads at boundaries
4. Avoid sensitive data in events
5. Do not use query strings for sensitive data
6. Always unsubscribe on unmount
7. Keep events business-oriented, not DOM-oriented
```

Internal material specifically warns that query strings should be used carefully and are not the most secure way to pass sensitive data such as passwords and user IDs. [1](https://persistentsystems.sharepoint.com/sites/EIS-SE-UserExperience/_layouts/15/Doc.aspx?sourcedoc=%7BD0615EB2-EDC6-455C-9C16-7BF5AB558081%7D&file=28%20MM%20Micro-Frontends%20Communication%2015%20Nov.docx&action=default&mobileredirect=true&DefaultItemOpen=1)

---

