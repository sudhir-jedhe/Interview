### **Approach 1: CSS **`display: none`

```javascript
function App() {
  const [show, setShow] = useState(true);

  return (
    <>
      <div style={{ display: show ? "block" : "none" }}>
        <UserForm />
      </div>

      <button onClick={() => setShow(!show)}>
        Toggle Form
      </button>
    </>
  );
}
```

Because `UserForm` remains mounted, its local state is preserved.

