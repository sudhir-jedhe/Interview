# Visual Comparison

## stopPropagation()

```text
Child
  ↑
Parent
  ↑
GrandParent

Stops Here
```

Result:

```text
Child ✅
Parent ❌
```

***

## stopImmediatePropagation()

```text
Current Element

Handler1 ✅
Handler2 ✅

Stop

Handler3 ❌
Parent ❌
```

***

