# 7. Prevent Unnecessary Propagation

Some elements should stop bubbling.

Example:

```html
<Row>
  <DeleteButton />
</Row>
```

Clicking Delete should not trigger:

```text
Open Row
```

Use:

```javascript
event.stopPropagation();
```

for special cases.

This pattern is also referenced in internal scenario-based interview material. [2](https://persistentsystems-my.sharepoint.com/personal/bhagyashri_vikhe_persistent_com/Documents/Microsoft%20Teams%20Chat%20Files/ScenarioBased%20question-Updated.pdf?web=1)[4](https://persistentsystems.sharepoint.com/sites/PersistentLearningandDevelopment/ResponsiveAssets/SLF/SLF%20AI-interview%20reports/Masterclass%203/Angular/Chetan%20Solanki_00002678_AI_Inteview_Evaluation.pdf?web=1)

---

