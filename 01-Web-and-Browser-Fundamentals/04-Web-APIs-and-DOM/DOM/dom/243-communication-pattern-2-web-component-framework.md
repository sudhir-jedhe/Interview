# Communication Pattern 2: Web Component → Framework

Use:

```text
CustomEvent
```

This is the most important technique.

Internal examples show React and Angular integrations communicating through custom events. AI_Inteview_Evaluation_Girija Ghatge 00003242 (1).pdf describes Angular and React components listening to each other's custom events. [3](<https://persistentsystems.sharepoint.com/sites/PersistentLearningandDevelopment/ResponsiveAssets/SLF/SLF%20AI-interview%20reports/HLS-SLF%20AI-interview%20reports/Myriad/AI_Inteview_Evaluation_Girija%20Ghatge%2000003242%20(1).pdf?web=1>)

---

## Web Component

```javascript
this.dispatchEvent(
  new CustomEvent("user-selected", {
    detail: {
      id: 101,
    },
    bubbles: true,
    composed: true,
  }),
);
```

The `composed: true` setting is important when Shadow DOM is involved, allowing events to cross the shadow boundary. [4](https://stackoverflow.com/questions/43061417/how-to-listen-for-custom-events-defined-web-component)

---

