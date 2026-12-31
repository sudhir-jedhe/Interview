# 1.10 Accessibility Testing

Automated:

- axe-core
- Lighthouse
- Storybook a11y addon

Manual:

- Keyboard-only testing
- NVDA / JAWS (Windows)
- VoiceOver (macOS)
- Screen reader emulation

Playwright automated tests:

```js
await checkA11y(page);
```

Every enterprise CI/CD pipeline runs a11y tests.

---

