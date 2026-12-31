# 2. Never Break Focus During DOM Updates

One of the biggest accessibility failures:

```text
DOM Re-render
↓
Focused Element Removed
↓
Keyboard User Lost
```

Example:

```jsx
{
  isOpen && <Modal />;
}
```

If the modal closes:

```text
Focus Should Return
to Trigger Button
```

---

## Recommended Pattern

```jsx
const triggerRef = useRef();

function closeModal() {
  setOpen(false);

  triggerRef.current.focus();
}
```

Focus management is a core accessibility requirement because assistive technology users rely heavily on keyboard navigation. [4](https://www.telerik.com/blogs/creating-web-next-billion-users-aria-focus-focus-management)[2](https://persistentsystems.sharepoint.com/sites/PersistentLearningandDevelopment/ResponsiveAssets/SLF/SLF%20AI-interview%20reports/HLS-SLF%20AI-interview%20reports/Myriad/AI_Inteview_Evaluation_Mahesh%20Ganjare_00003252.pdf?web=1)

---

