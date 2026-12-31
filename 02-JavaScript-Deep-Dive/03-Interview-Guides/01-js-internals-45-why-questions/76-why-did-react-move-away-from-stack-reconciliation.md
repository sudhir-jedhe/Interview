# Why did React move away from stack reconciliation?

## **31. Why did React move away from stack reconciliation?**

Traditional stack reconciliation performed rendering work synchronously and recursively.

Large rendering operations could monopolize the main thread.

Fiber introduced a more flexible work model that supports scheduling and prioritization.

It helps React coordinate rendering work rather than treating the entire tree as one indivisible operation.

