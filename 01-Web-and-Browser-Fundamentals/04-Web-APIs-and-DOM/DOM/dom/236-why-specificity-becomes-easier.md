# Why Specificity Becomes Easier

Without Shadow DOM:

Developers often fight:

```css
.component button
.page .container button
.layout .sidebar button
```

resulting in:

```text
Specificity Wars
```

and eventually:

```css
!important
```

everywhere.

---

With Shadow DOM:

```css
button {
  color: blue;
}
```

is often enough because:

```text
External CSS
Cannot Interfere
```

The encapsulation boundary significantly reduces specificity conflicts.

---

