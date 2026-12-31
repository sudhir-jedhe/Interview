# 1. Prefer Semantic HTML Over DOM Manipulation

Bad:

```html
<div role="button" tabindex="0">Submit</div>
```

Better:

```html
<button>Submit</button>
```

Semantic elements automatically provide:

✅ Keyboard support

✅ Screen reader support

✅ Proper accessible roles

Enterprise accessibility guidance emphasises semantic HTML, keyboard navigation, roles, and ARIA labels as foundational accessibility practices. [2](https://persistentsystems.sharepoint.com/sites/PersistentLearningandDevelopment/ResponsiveAssets/SLF/SLF%20AI-interview%20reports/HLS-SLF%20AI-interview%20reports/Myriad/AI_Inteview_Evaluation_Mahesh%20Ganjare_00003252.pdf?web=1)[3](https://persistentsystems.sharepoint.com/sites/EIS-SE-UserExperience/_layouts/15/Doc.aspx?sourcedoc=%7BC897A911-8DD2-4F21-87E3-9429781FBF0D%7D&file=Inkling_Persistent_Proposal_Nov2022_Final.pptx&action=edit&mobileredirect=true&DefaultItemOpen=1)

---

