# Why do frontend applications slow down over time?

## **38. Why do frontend applications slow down over time?**

Common causes:

- Memory leaks.
- Unbounded caches.
- Growing DOM trees.
- Too many event listeners.
- Excessive background polling.
- Large application state.
- WebSocket message accumulation.
- Repeated expensive calculations.

For the restaurant application, an order-tracking page could become slower if every WebSocket event is added to an unbounded array.

Solutions:

- Bound historical event storage.
- Clean up connections.
- Batch frequent updates.
- Profile heap usage.
- Virtualize long histories.

