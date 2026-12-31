# React Interview Example

```jsx
const cardRef = useRef();

useEffect(() => {

  console.log(
    cardRef.current
      .parentElement
  );

}, []);
```

Used when integrating with:

```text
Charts
Maps
Legacy jQuery
Canvas
Drag & Drop
```

***

