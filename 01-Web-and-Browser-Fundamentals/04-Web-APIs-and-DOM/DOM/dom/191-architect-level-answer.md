# Architect-Level Answer

> Virtual DOM overhead becomes noticeable when applications perform extremely frequent updates, such as drag-and-drop editors, real-time trading dashboards, SVG editors, and particle animations. In these scenarios, React repeatedly creates virtual trees, performs diffing, and schedules work through Fiber, while the actual requirement is often just updating coordinates or pixels. To optimise animation-heavy UIs, I minimise React participation in rendering loops by using refs, `requestAnimationFrame`, CSS transforms, memoisation, virtualisation, and React concurrent features for non-urgent updates. For graphics-intensive workloads, I typically use a hybrid architecture where React manages the surrounding UI and Canvas or WebGL handles rendering. Compared to Virtual DOM, WebGL bypasses the DOM entirely and renders directly through the GPU pipeline, making it dramatically more efficient for large-scale visualisation, 60 FPS animations, and thousands of moving objects, while React remains superior for business applications and complex state-driven interfaces. [1](https://persistentsystems.sharepoint.com/sites/extensure479/Shared%20Documents/00-executive-summary-ReactCodeBase.pdf?web=1)[2](https://persistentsystems-my.sharepoint.com/personal/bhagyashri_vikhe_persistent_com/Documents/Microsoft%20Teams%20Chat%20Files/React-PPT-v4%202.pdf?web=1)[3](https://orion-blog.hashnode.dev/how-react-s-virtual-dom-actually-works)

---

### 12

**If React already uses a Virtual DOM, why do libraries like React Window or AG Grid still need virtualization?**

