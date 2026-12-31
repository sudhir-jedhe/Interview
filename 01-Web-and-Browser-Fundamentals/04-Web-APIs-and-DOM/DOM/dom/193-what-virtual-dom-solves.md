# What Virtual DOM Solves

React's Virtual DOM:

```text
Old Virtual DOM
↓
New Virtual DOM
↓
Diffing
↓
Minimal DOM Updates
```

React creates a virtual representation of the UI, compares old and new trees, and updates only the changed parts of the real DOM. [1](https://persistentsystems-my.sharepoint.com/personal/bhagyashri_vikhe_persistent_com/Documents/Microsoft%20Teams%20Chat%20Files/React-PPT-v4%202.pdf?web=1)[2](https://persistentsystems-my.sharepoint.com/personal/sonali_ogale_persistent_com/Documents/Forms/DispForm.aspx?ID=29793&web=1)

Goal:

```text
Reduce unnecessary DOM updates
```

---

