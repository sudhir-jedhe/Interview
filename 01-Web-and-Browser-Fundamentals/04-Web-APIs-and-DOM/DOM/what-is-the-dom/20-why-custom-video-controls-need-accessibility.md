# Why Custom Video Controls Need Accessibility

When you hide the browser's default controls:

&lt;video controls /&gt;![Visualization](../../../../Assets/images/extracted/20-why-custom-video-controls-need-accessibility-08b30361-01.png)

you lose built-in accessibility.

If you create:

```jsx
<button>▶</button>
```

you must manually implement:

✅ Keyboard support

✅ Screen reader support

✅ Focus management

✅ Announcements

✅ Captions

✅ ARIA attributes

***

