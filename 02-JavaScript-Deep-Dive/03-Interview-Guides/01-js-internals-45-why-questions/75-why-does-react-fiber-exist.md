# Why does React Fiber exist?

## **30. Why does React Fiber exist?**

React Fiber is the internal reconciliation architecture introduced to make rendering work more flexible.

It allows React to:

- Break rendering work into units.
- Prioritize updates.
- Pause and resume render work.
- Abandon outdated render work.
- Support concurrent features.

Fiber represents units of work in React's internal tree.

