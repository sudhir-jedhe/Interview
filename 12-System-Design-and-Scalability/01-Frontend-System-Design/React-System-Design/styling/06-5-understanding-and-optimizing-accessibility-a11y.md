# 5. Understanding and Optimizing Accessibility (a11y)

## What is Accessibility?

Accessibility (a11y) ensures your app works for:

✅ Screen readers

✅ Keyboard-only users

✅ Users with vision impairments

✅ Users with cognitive impairments

✅ Users with motor disabilities

Accessibility is required by:

- WCAG 2.1 / 2.2
- ADA (US)
- EN 301 549 (EU)
- Section 508

---

## Impact

- Google prioritizes accessible sites in SEO
- Enterprise apps must be accessible legally
- Improves UX for everyone

---

## Common Disabilities to Support

- Visual (color blindness, low vision, blindness)
- Motor (keyboard only, switch devices)
- Cognitive (reading disabilities, memory)
- Auditory (deafness, hearing loss)

---

## Accessibility Best Practices

### 1. Use Semantic HTML

Prefer:

&lt;button&gt;Click&lt;/button&gt;![Visualization](../../../../Assets/images/extracted/06-5-understanding-and-optimizing-accessibility--5b9ff70f-01.png)

Over:

&lt;div&nbsp; role="button"&gt;&nbsp; Click&lt;/div&gt;![Visualization](../../../../Assets/images/extracted/06-5-understanding-and-optimizing-accessibility--5b9ff70f-02.png)

Semantic HTML is inherently accessible.

---

### 2. Provide Text Alternatives

Images:

Logo![Visualization](../../../../Assets/images/extracted/06-5-understanding-and-optimizing-accessibility--5b9ff70f-03.png)

Icons:

&lt;button&nbsp; aria-label="Close menu"&gt;&nbsp; X&lt;/button&gt;![Visualization](../../../../Assets/images/extracted/06-5-understanding-and-optimizing-accessibility--5b9ff70f-04.png)

---

### 3. Keyboard Support

Every action must be keyboard-usable:

✅ Tab

✅ Enter

✅ Space

✅ Arrow keys

✅ Escape

Used in:

- Tabs
- Modals
- Menus
- Sliders

---

### 4. Focus Management

Modal opens:

- Focus enters modal
- Escape closes it
- Focus returns to trigger

Radix UI + Reach UI handle this.

---

### 5. Use ARIA Wisely

Roles:

- `role="tab"`
- `role="menu"`
- `role="dialog"`

Attributes:

- `aria-expanded`
- `aria-controls`
- `aria-selected`

Only use ARIA when semantic HTML is not enough.

---

### 6. Color Contrast

WCAG AA:

```txt
Contrast ≥ 4.5:1 for text
```

WCAG AAA:

```txt
7:1 for high accessibility
```

Test with:

- axe DevTools
- Contrast Checker
- Storybook a11y addon

---

### 7. Reduce Motion

Respect user preference:

```css
@media (prefers-reduced-motion) {
  * {
    animation: none;
  }
}
```

Important for vestibular disorders.

---

### 8. Accessible Forms

- Every input must have a `<label>`
- Use `aria-invalid`
- Provide error text
- Highlight required fields
- Use logical order

---

### 9. Skip Links

Provide "Skip to Content" link.

Great for keyboard users.

---

### 10. Testing Tools

- axe-core
- Lighthouse
- WAVE
- Playwright accessibility checks
- Screen readers (NVDA, VoiceOver, JAWS)

---

## Real-World Impact

- Airbnb rebuilt search to be fully accessible → 40% higher UX satisfaction
- LinkedIn improved accessibility → 20M more users onboarded
- Amazon a11y compliance → avoided billions in lawsuits
- Apple’s VoiceOver → gold standard for mobile accessibility

Enterprises invest heavily in accessibility.

---

