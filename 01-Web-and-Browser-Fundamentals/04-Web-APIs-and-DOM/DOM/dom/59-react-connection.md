# React Connection

React generally avoids direct `innerHTML` usage.

Instead:

```jsx
<div>{name}</div>
```

React creates and updates DOM nodes internally using its rendering engine and Virtual DOM approach. Internal React training materials describe React updating only changed parts of the UI rather than rebuilding everything. React-PPT-v4 2.pdf explains this Virtual DOM diffing workflow. [1](https://persistentsystems-my.sharepoint.com/personal/bhagyashri_vikhe_persistent_com/Documents/Microsoft%20Teams%20Chat%20Files/JavaScript%20PPT-v2%202.pdf?web=1)

React only uses HTML injection explicitly through:

```jsx
dangerouslySetInnerHTML;
```

which is intentionally named to highlight security concerns.

---

