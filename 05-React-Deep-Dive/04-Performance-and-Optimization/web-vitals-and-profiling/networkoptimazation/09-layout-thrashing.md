# Layout Thrashing

Bad:

```js
for(let i = 0; i < 1000; i++) {
  element.style.width =
    i + "px";

  element.offsetWidth;
}
```

Every loop:

```text
Write
Read
Write
Read
```

Forces repeated layout calculation.

***

