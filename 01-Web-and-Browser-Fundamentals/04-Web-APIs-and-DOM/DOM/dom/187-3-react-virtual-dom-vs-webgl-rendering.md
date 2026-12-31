# 3. React Virtual DOM vs WebGL Rendering

---

## Rendering Model

### React

```text
State
↓
Virtual DOM
↓
Diff
↓
Real DOM
↓
Browser Render
```

React updates UI through DOM operations after reconciliation. React training material explicitly describes creating and comparing virtual DOM trees before updating only changed portions of the real DOM. [2](https://persistentsystems-my.sharepoint.com/personal/bhagyashri_vikhe_persistent_com/Documents/Microsoft%20Teams%20Chat%20Files/React-PPT-v4%202.pdf?web=1)[1](https://persistentsystems.sharepoint.com/sites/extensure479/Shared%20Documents/00-executive-summary-ReactCodeBase.pdf?web=1)

---

### WebGL

```text
GPU Buffers
↓
Shaders
↓
GPU Rendering Pipeline
↓
Pixels
```

No DOM tree.

No reconciliation.

No diffing.

---

