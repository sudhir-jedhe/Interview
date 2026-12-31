A **Search Page with Highlighting** is a very common **Frontend System Design / React interview** question.

The goal is:

✅ Search through a list of items\
✅ Highlight matching text\
✅ Debounce user input\
✅ Support keyboard navigation\
✅ Handle large datasets efficiently

***

# Architecture

```text
Search Input
      ↓
Debounce
      ↓
Filter Results
      ↓
Highlight Matches
      ↓
Virtualized List (optional)
```

***

