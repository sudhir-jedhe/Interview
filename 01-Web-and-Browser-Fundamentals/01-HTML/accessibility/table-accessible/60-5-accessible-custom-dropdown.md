# 5. Accessible Custom Dropdown

### ARIA Roles

```text
role="combobox"
role="listbox"
role="option"
```

```jsx
import { useState } from "react";

function CustomDropdown() {
  const [open, setOpen] =
    useState(false);

  const [selected, setSelected] =
    useState("React");

  const options = [
    "React",
    "Angular",
    "Vue"
  ];

  return (
    <div>
      <button
        role="combobox"
        aria-expanded={open}
        aria-controls="skills-list"
        onClick={() =>
          setOpen(!open)
        }
      >
        {selected}
      </button>

      {open && (
        <ul
          id="skills-list"
          role="listbox"
        >
          {options.map(option => (
            <li
              key={option}
              role="option"
              aria-selected={
                selected === option
              }
              onClick={() => {
                setSelected(
                  option
                );
                setOpen(false);
              }}
            >
              {option}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
```

***

# 6. Loading Status Widget

### ARIA Role

```jsx
<div role="status">
  Saving changes...
</div>
```

Screen reader announces politely.

***

# 7. Error Message Widget

### ARIA Role

```jsx
<div role="alert">
  Failed to save data
</div>
```

Screen reader announces immediately.

***

