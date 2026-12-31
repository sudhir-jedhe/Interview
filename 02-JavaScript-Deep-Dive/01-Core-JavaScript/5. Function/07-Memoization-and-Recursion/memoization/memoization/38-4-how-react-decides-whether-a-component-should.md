# **4. How React decides whether a component should render again**

This is one of the most important senior React interview questions.

There is no single condition that determines rendering.

A component can render again for several reasons.

## **4.1 Its own state changes**

```javascript
function Counter() {
  const [count, setCount] = useState(0);

  return (
    <button onClick={() => setCount(c => c + 1)}>
      {count}
    </button>
  );
}
```

When state changes, React schedules an update for that component.

Important exception: If the new state is `Object.is`-equal to the current state, React can skip the update.

```javascript
setCount(0);
```

If the current value is already `0`, React can bail out of the update.

## **4.2 Parent component renders**

Consider:

```javascript
function Parent() {
  const [count, setCount] = useState(0);

  return (
    <>
      <button onClick={() => setCount(c => c + 1)}>
        {count}
      </button>

      <Child />
    </>
  );
}

function Child() {
  console.log("Child rendered");

  return <h2>Child Component</h2>;
}
```

When the parent renders, React normally evaluates the child as part of rendering the subtree.

Even though the child does not receive props, it can render again because its parent rendered.

This is why developers sometimes use `React.memo`.

## **4.3 Props change**

```javascript
function Parent() {
  const [count, setCount] = useState(0);

  return <Child count={count} />;
}

function Child({ count }) {
  return <h2>{count}</h2>;
}
```

When `count` changes, the child receives new props and renders.

## **4.4 Context changes**

```javascript
const ThemeContext = createContext();

function Child() {
  const theme = useContext(ThemeContext);

  return <div className={theme}>Content</div>;
}
```

If the consumed context value changes, React schedules an update for the consumer, even if the consumer is wrapped in `React.memo`.

## **4.5 External store updates**

Components using external stores through `useSyncExternalStore` can also render when the relevant store snapshot changes.

Examples include state-management libraries and custom external stores.

## **4.6 Force updates**

Class components have `forceUpdate()`, which bypasses the usual `shouldComponentUpdate` check.

For function components, there is no equivalent recommended general-purpose force-render API. Usually, update state or the external store that drives the UI.

