# 1.1 Use Semantic HTML First

Semantic HTML is the **foundation** of accessibility.

Screen readers understand semantic elements better than divs.

### Good

&lt;button&gt;Save&lt;/button&gt;&lt;label htmlFor="email"&gt;Email&lt;/label&gt;&lt;input id="email" /&gt;&lt;nav&gt;&nbsp; &lt;ul&gt;&nbsp;&nbsp;&nbsp; &lt;li&gt;&lt;a href="/home"&gt;Home&lt;/a&gt;&lt;/li&gt;&nbsp; &lt;/ul&gt;&lt;/nav&gt;![Visualization](../../../../Assets/images/extracted/11-1-1-use-semantic-html-first-ad9177b3-01.png)

### Bad

```jsx
<div
  role="button"
  onClick={...}
>
  Save
</div>
```

Semantic HTML provides:

✅ Focus management

✅ Keyboard support

✅ Screen reader announcements

✅ Correct roles

Enterprise standards require semantic HTML wherever possible.

---

