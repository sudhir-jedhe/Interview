# Real World React Example

Imagine:

```text
Analytics Handler
Audit Handler
Delete Handler
```

If Delete determines an action must be cancelled:

```javascript
e.nativeEvent.stopImmediatePropagation();
```

can prevent lower-priority handlers from running.

***

