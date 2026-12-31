# 8. Dropdown (Combobox)

Attributes:

```text
role="combobox"
aria-expanded
aria-controls

role="listbox"
role="option"
aria-selected
```

```jsx
function Dropdown() {
  const [open, setOpen] =
    React.useState(false);

  const [value, setValue] =
    React.useState("React");

  return (
    <>
      <button
        role="combobox"
        aria-expanded={open}
        aria-controls="skills"
        onClick={() =>
          setOpen(!open)
        }
      >
        {value}
      </button>

      {open && (
        <ul
          id="skills"
          role="listbox"
        >
          {[
            "React",
            "Angular",
            "Vue"
          ].map(skill => (
            <li
              key={skill}
              role="option"
              aria-selected={
                value === skill
              }
              onClick={() => {
                setValue(skill);
                setOpen(false);
              }}
            >
              {skill}
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
```

***

