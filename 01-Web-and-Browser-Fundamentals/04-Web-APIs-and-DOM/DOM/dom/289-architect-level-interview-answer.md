# Architect-Level Interview Answer

> For dynamic content, I use ARIA live-region attributes such as `aria-live`, `aria-atomic`, `aria-relevant`, and `aria-busy` to ensure screen readers are informed of DOM updates. For modals and overlays, I implement focus management with focus trapping, logical Tab navigation, initial focus placement, and focus restoration when the modal closes. Finally, I integrate automated accessibility testing into CI/CD using tools like axe-core, Axe DevTools, Lighthouse, Playwright with axe-core, and Selenium-based accessibility audits, while validating critical user journeys with screen readers such as JAWS and NVDA.

### 17

**What challenges arise when dynamically updating DOM for screen readers?**

---

## Memory Management

### 18

**How do DOM memory leaks occur?**

**Expected Discussion**

- Detached DOM Nodes
- Event Listeners
- Closures
- Timers

---

