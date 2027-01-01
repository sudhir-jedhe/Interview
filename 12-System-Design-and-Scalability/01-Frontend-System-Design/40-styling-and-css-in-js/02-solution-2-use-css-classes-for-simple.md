# Solution 2: Use CSS classes for simple state changes

### **Solution 2: Use CSS classes for simple state changes**

```css
.transaction {
  padding: 12px;
}

.transaction.success {
  color: green;
}

.transaction.failed {
  color: red;
}

.transaction.pending {
  color: orange;
}
```

```js
function Transaction({ status }) {
  return <div className={`transaction ${status}`}>Transaction Details</div>;
}
```

**Benefits:**

- Less runtime styling work.
- Reusable CSS rules.
- Easier debugging.
- Better separation of styling and business logic.

For highly dynamic values, such as a continuously changing chart position, consider CSS custom properties instead of generating a new CSS rule for every value.

## **4. How do you choose between CSS-in-JS and other styling approaches?**

I select a styling approach based on application size, runtime requirements, design-system needs, and team preferences.

[A Unified Styling Language. In the past few years we’ve seen the… | by Mark Dalgleish | SEEK blog | Medium](https://images.openai.com/static-rsc-4/ujmrG6GzAkETNGLsibAB37Il_SkTaDIVxsOglf2PmPX-UNzQM7yHs7zwOyKctdDjNmhxg3Kui7mQizpfLpPM5RCv_eUb39aPMjy4dLqWv9RsWeu2PQ9FbsDF1e5GItOftFReghsu5FL-PlPDZix6tP53gj2JvQdJ9YqzlwgnZPY?purpose=inline)

**Styled Components**

Dynamic props, theming, component-scoped styles.

[GitHub - css-modules/css-modules: Documentation about css-modules · GitHub](https://images.openai.com/static-rsc-4/wTHpgDBCGlZFbNDFxpWZjUL_fcT5nQGVEAcTJh7C3Rpgg9NJ2UAkcbTjPruJSszK76-VtxNKqfIeDBkIxNLiewJQFkC7aO2GpuGR8JPJJczf40jfnRUaQ39md_9pZ3XGiZ_rXpOOZESWXdKZg9uUCqJ5Zx2Yg7XGJjm1H6MsI5U?purpose=inline)

**CSS Modules**

Locally scoped CSS classes with minimal runtime styling overhead.

[Tailwind CSS Logo PNG Vector (AI, SVG) Free Download](https://images.openai.com/static-rsc-4/hCunqWZtSTQOp6kyRy6etYyXPd4hgXgCzyX8xJ4lU5Afpi5X5R1-IRiOZnp4l7GyJ7cfpvqnsgI1Enss4MD3W12uAfvVfaNzZix938uaP-BA39hy-D_Y-glDNRx_NI09r3_Uhr1FI5ooexE7ImJgRF7zHMNC14HvZapPIE6qTkI?purpose=inline)

**Tailwind CSS**

Utility-first styling, build-time CSS generation.

[Anil's Portfolio](https://images.openai.com/static-rsc-4/fpTuJAmBB2-n5xkdZgnF0WE9NGvCp2kyyK90lIQ9juioqZBBNJ4lGOG67QYgbik0aotAq53v--1_yNHss1z2CPeujGPYy0DrUWiv4tsZ9zHJdtdEsh0FQ9fDKakiqUOPd4T2-H-R8tAgObgd3l2lHHt9XaJGpb4YQG4BTp7tSMo?purpose=inline)

**Sass / SCSS**

Preprocessed styles, variables, mixins and reusable rules.

| Approach          | Main advantage              | Consideration                                    |
| ----------------- | --------------------------- | ------------------------------------------------ |
| Styled Components | Dynamic styling and theming | Runtime overhead                                 |
| CSS Modules       | Scoped styles               | Separate CSS files                               |
| Tailwind CSS      | Utility-based styling       | Class-heavy markup                               |
| Sass              | Powerful preprocessing      | Requires CSS architecture and naming conventions |

**My approach:**

For a large enterprise React application with thousands of components, I would consider CSS Modules or Tailwind CSS when reducing runtime styling overhead is important.

However, I would not migrate away from Styled Components without profiling and identifying measurable performance problems.

## **5. How do you optimize rendering performance in large lists?**

Suppose a banking dashboard displays 5,000 transaction records.

Applying complex styled components to every row can increase the amount of DOM and styling work.

### **Recommended solutions**

**1. Use list virtualization**

Render only visible rows using libraries such as `react-window` or TanStack Virtual.

**2. Use React.memo**

Prevent expensive transaction rows from re-rendering when their props have not changed.

**3. Avoid unnecessary dynamic styling**

Use predefined CSS classes for transaction statuses.

**4. Use stable keys**

Use unique transaction IDs rather than array indexes when rendering a changing list.

Example:

```js
const TransactionRow = React.memo(function TransactionRow({ transaction }) {
  return (
    <div className={`transaction ${transaction.status}`}>
      {transaction.description}
    </div>
  );
});
```

## **6. What additional CSS performance techniques would you implement?**

| Technique                       | Benefit                                       |
| ------------------------------- | --------------------------------------------- |
| Remove unused CSS               | Reduces stylesheet size                       |
| Minify CSS                      | Reduces download size                         |
| Enable Brotli/Gzip              | Reduces transfer size                         |
| Use CSS containment selectively | Limits layout/paint work in suitable sections |
| Avoid expensive selectors       | Reduces style calculation cost                |
| Optimize animations             | Prefer transform and opacity                  |
| Lazy-load route-specific styles | Reduces initial CSS payload                   |
| Use design tokens               | Improves consistency and reuse                |

For example, prefer:

```css
.card {
  transform: translateX(10px);
  transition: transform 0.2s ease;
}
```

Instead of frequently animating properties that trigger layout, such as `width`, `height`, or `left`, where possible.

## **7. Real-world production scenario**

**Scenario: Banking dashboard performance issue**

Suppose a banking application has:

- 100+ dashboard widgets.
- 5,000 transaction records.
- Styled Components used throughout the application.
- Slow initial loading and lag during user interactions.

I would approach the problem in stages:

1. **Identify**

   Use React Profiler and Chrome Performance to identify excessive renders, style recalculations and layout operations.

2. **Analyze**

   Check styled component definitions, dynamic styling, bundle size and unused CSS.

3. **Optimize**

   Move styled component definitions outside render, simplify dynamic styles, use CSS classes for static variants and virtualize transaction lists.

4. **Validate**

   Compare before-and-after render duration, JavaScript execution, CSS size and Core Web Vitals.

5. **Monitor**

   Track production performance using Real User Monitoring and error monitoring.

## **8. Senior-level interview answer**

"If my React application experiences styling-related performance issues, I first use React DevTools Profiler and Chrome Performance tools to identify whether the problem is caused by component re-renders, CSS recalculation, layout or JavaScript execution.

When using CSS-in-JS libraries like Styled Components, I ensure styled components are defined outside render functions. I avoid excessive dynamic styling and prefer predefined variants or CSS classes for static styles.

For large data-driven components, I use React.memo where beneficial and virtualization to reduce DOM nodes.

I also evaluate alternatives such as CSS Modules or Tailwind CSS if runtime styling overhead is measurable.

Finally, I compare performance metrics before and after optimization and monitor production performance using Real User Monitoring."

## **Key points to remember for interviews**

- Never define styled components inside React render functions.
- Avoid unnecessary dynamic CSS generation.
- Prefer CSS classes for static styling variants.
- Use React Profiler and Chrome Performance tools.
- Virtualize large lists.
- Consider CSS Modules or Tailwind when runtime overhead matters.
- Measure before and after optimization.

**Important senior-level point:** React rendering performance and CSS rendering performance are different. A component may render quickly in React but still cause expensive browser style recalculation, layout or painting. Always investigate both.
