# How would you implement modularity in CSS?

### 2. How would you implement modularity in CSS?

* **CSS Modules:** Scopes CSS locally by automatically transforming class names into unique hashes at build time (e.g., `.button` $\rightarrow$ `.Button_button__a8b9z`), completely preventing global namespace collisions.
* **Methodologies (BEM):** **Block Element Modifier** (`.block__element--modifier`) provides an explicit semantic hierarchy, avoids deep selector nesting, and keeps selector specificity low and uniform.
* **Component-Scoped CSS / CSS-in-JS:** Encapsulating styles inside components using tooling like Styled Components, Emotion, or framework primitives like Svelte/Vue `<style scoped>`.
* **CSS Cascade Layers (`@layer`):** Organizing architecture into defined priority tiers (`@layer reset, base, components, utilities`) to control cascade precedence without specificity wars.
* **Native Web Components (Shadow DOM):** Using Shadow DOM to achieve hard encapsulation boundaries where outer styles cannot bleed in and internal styles cannot bleed out.

---

