# Step 3: Minimal DOM Updates

Suppose:

```jsx
<h1>Count: 1</h1>
```

becomes

```jsx
<h1>Count: 2</h1>
```

React updates:

```text
Text Node Only
```

instead of:

```text
Remove Component
Create Component
Rebuild DOM
```

[7](https://teams.microsoft.com/l/meeting/details?eventId=AAMkAGMxMjI2OWVkLWU0NzItNGZhMS04MWEyLWU0MTBmNzhiZjM3NAFRAAgI3uBxrrHAAEYAAAAAXK7K1kVmlUyuqsmSw-3huAcA65BX0zds3kuv4N8YqlYGvQAAAAABDQAA65BX0zds3kuv4N8YqlYGvQAChF1zKQAAEA%3d%3d)[6](https://persistentsystems-my.sharepoint.com/personal/bhagyashri_vikhe_persistent_com/Documents/Microsoft%20Teams%20Chat%20Files/React-PPT-v4%202.pdf?web=1)

---

