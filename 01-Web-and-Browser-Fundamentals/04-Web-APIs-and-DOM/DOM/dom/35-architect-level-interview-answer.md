# Architect-Level Interview Answer

> Browsers optimize reflows by batching DOM mutations, delaying layout calculations, tracking invalidated regions, and using compositor layers to avoid unnecessary rendering work. Layout thrashing occurs when code repeatedly alternates between DOM writes and layout reads, forcing synchronous reflows. React reduces this problem through its Virtual DOM. State updates first modify an in-memory tree, React diffs the old and new trees, determines the minimal set of actual DOM changes, batches updates, and commits them together. This drastically reduces direct DOM mutations and helps minimize unnecessary layout recalculations and rendering work. [1](https://bing.com/search?q=browser+optimize+reflow+repaint+virtual+DOM+diffing)[5](https://www.softwarepatternslexicon.com/patterns-js/13/4/)[6](https://persistentsystems-my.sharepoint.com/personal/bhagyashri_vikhe_persistent_com/Documents/Microsoft%20Teams%20Chat%20Files/React-PPT-v4%202.pdf?web=1)[8](https://persistentsystems.sharepoint.com/sites/extensure479/Shared%20Documents/00-executive-summary-ReactCodeBase.pdf?web=1)

Explain how browsers batch DOM updates to optimize performanceDescribe techniques to avoid forced synchronous layouts in JavaScriptSummarize how React batches multiple state updates before DOM commit

### 2

**What causes a reflow and repaint? How would you detect and optimize them in a large application?**

**Expected Discussion**

- Layout Thrashing
- Forced synchronous layout
- Browser DevTools
- requestAnimationFrame
- CSS containment

- # Architect-Level Deep Dive

These are keywords interviewers expect when discussing DOM performance:

- Layout Thrashing
- Forced Synchronous Layout
- Browser DevTools
- requestAnimationFrame
- CSS Containment

---

