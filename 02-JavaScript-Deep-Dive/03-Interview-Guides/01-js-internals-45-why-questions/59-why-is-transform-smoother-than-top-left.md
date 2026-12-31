# Why is transform smoother than top/left?

## **14. Why is transform smoother than top/left?**

Changing `top` or `left` can require layout calculations.

Transforms generally change visual position without changing normal document flow.

Less ideal:

```css
.card {
  position: relative;
  animation: move 1s infinite;
}

@keyframes move {
  to {
    left: 100px;
  }
}
```

Often better:

```css
.card {
  animation: move 1s infinite;
}

@keyframes move {
  to {
    transform: translateX(100px);
  }
}
```

Transforms can often be handled by compositing, avoiding repeated layout.

