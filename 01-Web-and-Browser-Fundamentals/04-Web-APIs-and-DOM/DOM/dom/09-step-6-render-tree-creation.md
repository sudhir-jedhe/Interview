# Step 6: Render Tree Creation

Now the browser combines:

```text
DOM
+
CSSOM
=
Render Tree
```

Important:

```html
<div style="display:none">Hidden</div>
```

The node exists in:

✅ DOM

But not in:

❌ Render Tree

Because:

```css
display: none;
```

removes it from rendering.

---

