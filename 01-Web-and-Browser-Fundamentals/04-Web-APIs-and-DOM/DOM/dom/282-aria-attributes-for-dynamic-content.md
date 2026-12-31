# ARIA Attributes for Dynamic Content

When content changes without a page reload, screen readers may not automatically detect those changes. ARIA live-region attributes help announce updates to assistive technologies.

---

## 1. `aria-live`

Controls how updates are announced.

### Polite Updates

```html
<div aria-live="polite"></div>
```

Use for:

```text
Search results
Profile updates
Cart changes
```

Screen readers announce changes when the user is idle.

### Assertive Updates

```html
<div aria-live="assertive"></div>
```

Use for:

```text
Payment failures
Session expiration
Critical errors
```

Interrupts current speech and should be used sparingly.

---

## 2. `aria-atomic`

Controls whether the entire region or only changed text is announced.

```html
<div aria-live="polite" aria-atomic="true"></div>
```

When the value changes:

```text
Cart Total: ₹500
↓
Cart Total: ₹750
```

The full message is announced.

---

## 3. `aria-relevant`

Specifies which changes should be announced.

```html
<div aria-live="polite" aria-relevant="additions"></div>
```

Options:

```text
additions
removals
text
all
```

---

## 4. `aria-busy`

Prevents announcements during multiple updates.

```html
<div aria-live="polite" aria-busy="true"></div>
```

After updates complete:

```javascript
element.setAttribute("aria-busy", "false");
```

Screen readers wait until updates finish before announcing.

---

