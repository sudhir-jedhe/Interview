# Why This Reduces Layout Thrashing

Without optimization:

```text
Update DOM
Read Layout
Update DOM
Read Layout
Update DOM
Read Layout
```

Many forced layouts.

With React:

```text
State Changes
      ↓
Virtual DOM
      ↓
Diffing
      ↓
One Commit Phase
      ↓
Browser Layout
```

Far fewer real DOM mutations occur, meaning fewer opportunities to trigger expensive layout recalculations. React's own training materials explicitly note that Virtual DOM avoids direct DOM manipulation, reduces browser re-render work, and updates only changed parts of the UI. [6](https://persistentsystems-my.sharepoint.com/personal/bhagyashri_vikhe_persistent_com/Documents/Microsoft%20Teams%20Chat%20Files/React-PPT-v4%202.pdf?web=1)[7](https://teams.microsoft.com/l/meeting/details?eventId=AAMkAGMxMjI2OWVkLWU0NzItNGZhMS04MWEyLWU0MTBmNzhiZjM3NAFRAAgI3uBxrrHAAEYAAAAAXK7K1kVmlUyuqsmSw-3huAcA65BX0zds3kuv4N8YqlYGvQAAAAABDQAA65BX0zds3kuv4N8YqlYGvQAChF1zKQAAEA%3d%3d)

---

