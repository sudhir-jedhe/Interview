# Real-World Example

## Dropdown with 10,000 Options

Without Virtualization:

```jsx
<select>10000 options</select>
```

Problems:

✅ Slow open

✅ High memory usage

✅ Slow scrolling

---

With Virtualization:

```text
10 Visible Options
+
Buffer
```

Only a small subset exists in the DOM at any time.

An internal interview example describes using React virtualization for a dropdown with 1000+ records so that only visible records were rendered during scrolling, significantly improving performance. [5](https://persistentsystems.sharepoint.com/sites/PersistentLearningandDevelopment/ResponsiveAssets/SLF/SLF%20AI-interview%20reports/HLS-SLF%20AI-interview%20reports/Myriad/AI_Inteview_Evaluation_Mahesh%20Ganjare_00003252.pdf?web=1)

---

