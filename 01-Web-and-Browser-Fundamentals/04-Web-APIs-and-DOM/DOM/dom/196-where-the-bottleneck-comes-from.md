# Where The Bottleneck Comes From

Even before DOM updates:

```text
Memory Usage
↓
Component Creation
↓
Fiber Creation
↓
Virtual DOM Tree
↓
Layout Work
↓
Paint Work
```

becomes huge.

Virtual DOM reduces update cost.

It does NOT reduce tree size.

---

