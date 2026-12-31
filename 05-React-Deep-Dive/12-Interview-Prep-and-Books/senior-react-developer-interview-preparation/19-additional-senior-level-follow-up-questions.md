# **Additional senior-level follow-up questions**

These are worth preparing because interviewers often go one level deeper after the initial answer.

1. Why can `React.memo` still cause a component to render?
2. Why doesn't `Promise.all` cancel the remaining requests when one fails?
3. When would you choose `useSyncExternalStore` instead of Context?
4. How do you prevent a failed Suspense component from remaining stuck?
5. How do you implement optimistic UI with rollback?
6. How do you prevent a React component from displaying data belonging to a previous user after logout?
7. How do you handle partial failures when five dashboard APIs execute in parallel?
8. How do you avoid duplicate API calls caused by multiple components requesting the same data?
9. What happens when a lazy-loaded component fails to download?
10. How do you test React Server Components and Client Component boundaries?

**My recommendation for senior interviews:** Be ready to explain not only the solution but also its trade-offs. For example, request cancellation saves unnecessary work, request IDs protect state from stale responses, and backend idempotency protects business operations. These solve three different problems, and recognizing that distinction demonstrates strong engineering judgment.

