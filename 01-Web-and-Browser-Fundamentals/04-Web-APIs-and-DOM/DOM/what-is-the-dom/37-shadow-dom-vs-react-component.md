# Shadow DOM vs React Component

## React Component

```jsx
function VideoPlayer() {
  return <video />;
}
```

```text
Styles can leak in/out
Lives in React Tree
```

***

## Shadow DOM Component

&lt;video-player&gt;![Visualization](../../../../Assets/images/extracted/37-shadow-dom-vs-react-component-ed35704b-01.png)

```text
Styles encapsulated
DOM encapsulated
Framework agnostic
```

***

