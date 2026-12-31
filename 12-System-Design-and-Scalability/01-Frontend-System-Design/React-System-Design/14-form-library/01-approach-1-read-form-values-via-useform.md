## Approach 1: Read Form Values via `useForm`

```jsx
export default function DynamicFields() {
  const { values } = useForm();

  return (
    <>
      {values.country === "in" && <TextField name="panCard" label="PAN Card" />}

      {values.employment === "employed" && (
        <TextField name="company" label="Company Name" />
      )}
    </>
  );
}
```

---

