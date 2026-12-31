# Example: Playwright + Axe

```javascript
import AxeBuilder from "@axe-core/playwright";

test("Accessibility Audit", async ({ page }) => {
  await page.goto("http://localhost:3000");

  const results = await new AxeBuilder({
    page,
  }).analyze();

  expect(results.violations).toEqual([]);
});
```

---

