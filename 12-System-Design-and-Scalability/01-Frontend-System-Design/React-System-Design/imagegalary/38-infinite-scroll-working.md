# Infinite Scroll Working

Traditional pagination:

```txt
Page 1
Page 2
Page 3
```

Infinite Scroll:

```txt
User Scrolls
      ↓
Loader Visible
      ↓
IntersectionObserver
      ↓
Fetch Next Page
      ↓
Append Images
```

The observer pattern shown above watches a loader element and loads the next page when it becomes visible. [\[From White...usually s \| Viva Engage\]](https://engage.cloud.microsoft/main/threads/eyJfdHlwZSI6IlRocmVhZCIsImlkIjoiMzQ3NDM3MTY2ODg2MDkyOCJ9), [\[AI_Intevie...d_00003240 \| PDF\]](https://persistentsystems.sharepoint.com/sites/PersistentLearningandDevelopment/ResponsiveAssets/SLF/SLF%20AI-interview%20reports/HLS-SLF%20AI-interview%20reports/Myriad/AI_Inteview_Evaluation_Tushar%20Rathod_00003240.pdf?web=1)

---

