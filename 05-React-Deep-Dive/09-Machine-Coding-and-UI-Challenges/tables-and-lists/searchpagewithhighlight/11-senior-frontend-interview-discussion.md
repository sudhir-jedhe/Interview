# Senior Frontend Interview Discussion

### Optimisations

* Debouncing
* Memoization (`useMemo`)
* Virtualisation (`react-window`)
* Search result caching (LRU Cache)
* Request cancellation (`AbortController`)

### Architecture

```text
Search Input
      ↓
Debounce
      ↓
LRU Cache
      ↓
Search API
      ↓
Filter Results
      ↓
Highlight Matches
      ↓
Virtualized List
```

### Complexity

Filtering:

```text
O(n)
```

Highlighting:

```text
O(m)
```

Where:

* `n` = number of search results
* `m` = text length

### Production Features

* Fuzzy search
* Infinite scrolling
* Search history
* Recent searches
* Search suggestions
* Keyboard shortcuts
* Highlight matches
* Analytics tracking

This is typically the level of implementation and discussion expected in a **Senior React / Frontend Lead system design interview**.
