# Visual Comparison

## stopPropagation

```text
Child
 ↑
Parent

Stops Here
```

***

## stopImmediatePropagation

```text
Button

Handler 1 ✅

Handler 2 ✅
  ↓

Stops

Handler 3 ❌
Parent ❌
```

***

## preventDefault

```text
Click Link

Default Action
↓
Navigate

preventDefault()
↓
Navigation Cancelled
```

***

