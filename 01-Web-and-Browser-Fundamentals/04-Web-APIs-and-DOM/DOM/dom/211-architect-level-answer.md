# Architect-Level Answer

> React's Virtual DOM optimises how UI updates occur, but it does not reduce the number of elements React must manage. If we render 100,000 rows, React still creates component instances, Fiber nodes, Virtual DOM nodes, and real DOM elements for those rows. React Window solves a different problem by implementing virtualization, rendering only the rows currently visible in the viewport plus a small buffer. This keeps DOM size nearly constant, dramatically reducing memory usage, layout work, paint cost, and scrolling overhead. In enterprise applications, the best approach is to combine Virtual DOM with virtualization, memoized row components, stable keys, column virtualization, and React concurrent features to achieve smooth scrolling and scalable performance for very large datasets. [3](https://persistentsystems.sharepoint.com/sites/MyLifeAtPersistent731/_layouts/15/Doc.aspx?sourcedoc=%7B0B096160-0A33-4D7D-941E-9BEF187903DE%7D&file=Nilesh%20Suresh%20Patil.doc&action=default&mobileredirect=true&DefaultItemOpen=1)

---

## Web Components & Shadow DOM

### 13

**How would you design an enterprise component library using Shadow DOM?**

**Expected Discussion**

- Style Isolation
- Slots
- Reusability
- Encapsulation

---

### 14

**What problems does Shadow DOM solve that CSS Modules cannot?**

