# 5. Use Custom Events Instead of Raw Click Propagation

Enterprise material and micro-frontend examples both highlight using custom events for communication between independently deployed modules. [1](https://persistentsystems.sharepoint.com/sites/EIS-SE-UserExperience/_layouts/15/Doc.aspx?sourcedoc=%7BD0615EB2-EDC6-455C-9C16-7BF5AB558081%7D&file=28%20MM%20Micro-Frontends%20Communication%2015%20Nov.docx&action=default&mobileredirect=true&DefaultItemOpen=1)[4](<https://persistentsystems.sharepoint.com/sites/PersistentLearningandDevelopment/ResponsiveAssets/SLF/SLF%20AI-interview%20reports/HLS-SLF%20AI-interview%20reports/Myriad/AI_Inteview_Evaluation_Girija%20Ghatge%2000003242%20(1).pdf?web=1>)[3](https://docs.aws.amazon.com/prescriptive-guidance/latest/micro-frontends-aws/routing-communication.html)

### Instead of

```text
Click
↓
Bubble
↓
Bubble
↓
Bubble
```

---

### Use

```javascript
dispatchEvent(
  new CustomEvent("cart:item-added", {
    detail: {
      productId: 10,
    },
  }),
);
```

Business intent becomes explicit.

---

