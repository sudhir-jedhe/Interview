# Derive During Render (Single Source of Truth)

The pattern of copying props into state—often termed "props in `useState`" or duplicating state—is one of the most common sources of subtle synchronization bugs in React applications.

### 1. Derive During Render (Single Source of Truth)

If a value can be computed directly from incoming props or existing state, do not store it in state.

```js
// ❌ Avoid: Storing derived values in state
function UserCard({ firstName, lastName }) {
  const [fullName, setFullName] = useState(`${firstName} ${lastName}`);
  // ...
}

// ✅ Preferred: Compute directly in render
function UserCard({ firstName, lastName }) {
  const fullName = `${firstName} ${lastName}`;
  // ...
}
```

If the computation is computationally heavy, wrap it in `useMemo` rather than managing it via `useState` and `useEffect`.

---

### 2. Resetting State via the `key` Prop

When an editable form component needs its own temporary local state, but must reset cleanly when switching between distinct entities (like changing selected users), pass an explicit `key` to tell React to discard the old component instance and create a fresh one.

```js
// Parent component
function UserProfileEditor({ user }) {
  // Changing `key` remounts the component, re-initializing useState cleanly
  return <EditForm key={user.id} initialName={user.name} onSave={handleSave} />;
}

// Child component
function EditForm({ initialName, onSave }) {
  const [name, setName] = useState(initialName);

  return <input value={name} onChange={(e) => setName(e.target.value)} />;
}
```

---

### 3. Storing Differences Instead of Mirrors

When an interface needs to track unsaved edits without fully unmounting, store only the user's explicit overrides rather than a full copy of the remote object:

```js
function EditableField({ serverValue, onSave }) {
  const [draftValue, setDraftValue] = (useState < string) | (null > null);

  // If the user hasn't edited, display the live server value
  const displayValue = draftValue ?? serverValue;

  return (
    <div>
      <input
        value={displayValue}
        onChange={(e) => setDraftValue(e.target.value)}
      />
      {draftValue !== null && (
        <button onClick={() => setDraftValue(null)}>Discard</button>
      )}
    </div>
  );
}
```
