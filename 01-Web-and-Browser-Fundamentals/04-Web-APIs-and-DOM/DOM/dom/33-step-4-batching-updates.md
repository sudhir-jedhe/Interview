# Step 4: Batching Updates

Multiple state updates:

```javascript
setName("Sudhir");
setAge(35);
setRole("Lead");
```

can be batched into a single render cycle. Automatic batching is called out in React architecture material. [8](https://persistentsystems.sharepoint.com/sites/extensure479/Shared%20Documents/00-executive-summary-ReactCodeBase.pdf?web=1)

Conceptually:

```text
Multiple Updates
       ↓
Single Diff
       ↓
Single DOM Commit
```

This reduces DOM churn dramatically. [8](https://persistentsystems.sharepoint.com/sites/extensure479/Shared%20Documents/00-executive-summary-ReactCodeBase.pdf?web=1)[6](https://persistentsystems-my.sharepoint.com/personal/bhagyashri_vikhe_persistent_com/Documents/Microsoft%20Teams%20Chat%20Files/React-PPT-v4%202.pdf?web=1)

---

