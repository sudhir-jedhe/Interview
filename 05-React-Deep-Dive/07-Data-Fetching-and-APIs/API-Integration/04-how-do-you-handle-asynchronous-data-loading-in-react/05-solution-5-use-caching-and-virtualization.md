### **Solution 5: Use caching and virtualization**

* TanStack Query: Shared API cache and request deduplication.
* React.memo: Avoid unnecessary component rendering.
* useMemo: Cache expensive calculations.
* React.lazy: Split JavaScript bundles.
* TanStack Virtual: Render only visible rows.
* Debouncing: Reduce unnecessary search API calls.

**Interview answer:**

For a dashboard with 100 widgets, I would first evaluate whether the backend can provide an aggregation API. For independent endpoints, I would use parallel fetching with controlled concurrency, Promise.allSettled for independent failures, and TanStack Query for caching and deduplication. I would also prioritize important widgets, lazy-load less important sections, and use virtualization for large datasets.

# **11. Quick senior interview revision**

| No. | Interview question              | Main concept                |
| --- | ------------------------------- | --------------------------- |
| 1   | Simultaneous requests           | AbortController             |
| 2   | Older response overwrites newer | Request ID / cancellation   |
| 3   | Cancel requests on navigation   | useEffect cleanup           |
| 4   | Cache across components         | TanStack Query              |
| 5   | Prevent duplicate API calls     | Deduplication / idempotency |
| 6   | Pagination and infinite scroll  | IntersectionObserver        |
| 7   | Optimistic updates              | Cache update / rollback     |
| 8   | Expired authentication token    | Token refresh               |
| 9   | Duplicate POST requests         | Idempotency key             |
| 10  | 100 dashboard API calls         | Aggregation / concurrency   |

## **12. Test your senior React knowledge**

Try answering these additional scenario-based questions without looking at the answers.

**Practice questions**

5/5 revealed

**Q1. Your search API takes 3 seconds. The user types 10 characters quickly. How would you reduce unnecessary requests?**

**SUGGESTED ANSWER**

Use debounce, AbortController, and stale-response protection. For example, debounce the search input by 300ms and cancel the previous request.

Hide answer

**Q2. Two components update the same cached employee data. How do you keep them synchronized?**

**SUGGESTED ANSWER**

Use a shared TanStack Query cache with a common query key and invalidate or update that cache after mutations.

Hide answer

**Q3. Your dashboard has one API returning 500 while nine other APIs succeed. Should the entire dashboard fail?**

**SUGGESTED ANSWER**

No. Use Promise.allSettled or independently managed queries so successful widgets render while the failed widget displays its own error state.

Hide answer

**Q4. The user changes filters while an earlier API request is still running. How do you handle it?**

**SUGGESTED ANSWER**

Cancel the old request with AbortController or let TanStack Query manage cancellation using its AbortSignal. Ensure stale results cannot update the current view.

Hide answer

**Q5. A payment request times out, but the payment may have succeeded on the server. What should happen next?**

**SUGGESTED ANSWER**

Do not blindly send a new payment. Retry or check the transaction using the same idempotency key and let the backend return the original transaction result.

Hide answer

**My recommendation for your senior React interview preparation:** Focus particularly on request cancellation, race conditions, caching, optimistic updates, token refresh, and handling large dashboards. These topics demonstrate practical architecture and problem-solving skills beyond basic React Hooks.
