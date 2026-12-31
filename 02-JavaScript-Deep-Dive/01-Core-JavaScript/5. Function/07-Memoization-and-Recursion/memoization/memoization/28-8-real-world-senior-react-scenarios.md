# **8. Real-world senior React scenarios**

## **Scenario 1: Product listing with 10,000 records**

**Problem:** A product listing page takes time to update because filtering, sorting, and searching run repeatedly.

**Approach:**

- Use `useMemo` for expensive derived data.
- Avoid mutating the original product array.
- Use pagination or virtualization for large lists.
- Use `React.memo` for expensive product cards when appropriate.
- Profile before and after optimization.

## **Scenario 2: Child component renders after every parent update**

**Problem:** A child receives an event handler from the parent. The parent updates its counter, and the child renders even though its displayed data has not changed.

**Approach:**

- Wrap the child in `React.memo`.
- Stabilize the callback with `useCallback`.
- Check whether object and array props are recreated.

## **Scenario 3: Dashboard with multiple widgets**

**Problem:** Changing one dashboard filter triggers expensive calculations in unrelated widgets.

**Approach:**

- Use `useMemo` for expensive derived values.
- Separate unrelated state where appropriate.
- Avoid unnecessarily broad state updates.
- Memoize expensive widgets when their props are stable.
- Consider selectors or state-management patterns for derived data.

## **Scenario 4: Search input feels slow**

**Problem:** A user types into a search field and the application recalculates a large dataset for each keystroke.

**Approach:**

- Use `useMemo` for derived filtering.
- Consider debouncing if the search triggers expensive API requests.
- Consider `useDeferredValue` if rendering the filtered results is expensive and the UI needs to keep input responsive.
- Use server-side search or virtualization when the dataset is too large for client-side processing.

**Important distinction:** Debouncing, memoization, and virtualization solve different performance problems.

| Technique        | Problem solved                     |
| ---------------- | ---------------------------------- |
| Memoization      | Repeated computation               |
| Debouncing       | Too many rapid function/API calls  |
| Throttling       | Limits execution frequency         |
| Virtualization   | Too many DOM elements              |
| useDeferredValue | Keeps urgent UI updates responsive |

