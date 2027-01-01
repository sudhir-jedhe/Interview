# Spreading Props to Forward Unrelated Attributes to the Underlying Element

```js
function PrimaryButton({ children, ...rest }) {
  return (
    <button className="btn-primary" {...rest}>
      {children}
    </button>
  );
}
// usage: <PrimaryButton onClick={...} disabled>Save</PrimaryButton>
```
