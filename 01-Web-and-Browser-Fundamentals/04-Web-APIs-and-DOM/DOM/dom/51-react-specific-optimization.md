# React-Specific Optimization

Your internal React material explains that React:

1. Creates a Virtual DOM
2. Builds a new Virtual DOM after state changes
3. Diffs old and new trees
4. Updates only changed DOM nodes
5. Batches updates where possible [6](https://persistentsystems.sharepoint.com/sites/EnterpriseAnalytics_Dev/ResponsiveAssets/JS/jquery-4.0.0.min.js?web=1)[7](https://persistentsystems.sharepoint.com/sites/PersistentLearningandDevelopment/SiteAssets/JS/jquery-4.0.0.min.js?web=1)[8](https://persistentsystems.sharepoint.com/sites/EnterpriseApplications/ResponsiveAssets/JS/jquery-4.0.0.min.js?web=1)

Practical optimisations:

```jsx
React.memo
useMemo
useCallback
Virtualization
Code Splitting
```

These reduce unnecessary rendering and DOM mutations.

---

