***Checkbox.md***

```js
import React from "react";
import PropTypes from "prop-types";
import cx from "classnames";
import styles from "./index.module.css";

const Checkbox = (props, ref) => {
  const handleChange = e => {
    const { name, onChange, option } = props;
    const { checked } = e.target;
    const {value } = option;

    if (onChange) {
      onChange({
        name,
        value,
        checked
     });
    }
  };

  const {
    className,
    labelClassName,
    name,
    option,
    value,
    defaultChecked,
    inputClassName,
    checkedItemLabelClassName,
    customLabelClassName
  } = props;

  const _className = cx(className, styles.item, {
    [styles.disabled]: option.disabled
  });

  const _inputClassName = cx(styles.checkbox, inputClassName);

  const _labelClassName = cx(labelClassName, styles.label, {
    [checkedItemLabelClassName]: value
  });

  const _customLabelClassName = cx(customLabelClassName, styles.customLabel);

  return (
    <div className={_className}>
      <input
        disabled={option.disabled}
        type="checkbox"
        name={name}
        id={`${name}-${option.value}`}
        value={option.value}
        defaultChecked={defaultChecked}
        checked={value}
        onChange={handleChange}
        className={_inputClassName}
        ref={ref}
      />

      <label
        className={_customLabelClassName}
        htmlFor={`${name}-${option.value}`}
      ></label>

      <label htmlFor={`${name}-${option.value}`} className={_labelClassName}>
        {option.label}
      </label>
    </div>
  );
};

Checkbox.propTypes = {
  option: PropTypes.shape({
    value: PropTypes.any,
    label: PropTypes.node,
    disabled: PropTypes.bool
  }),

  name: PropTypes.string.isRequired,

  onChange: PropTypes.func,

  className: PropTypes.string,

  inputClassName: PropTypes.string,

  /* Applies to the label of each item in this group */
  labelClassName: PropTypes.string,

  checkedItemLabelClassName: PropTypes.string,

  /* Applies to custom label for checkbox */
  customLabelClassName: PropTypes.string,

  value: PropTypes.bool,

  defaultChecked: PropTypes.bool,

  innerRef: PropTypes.any
};

Checkbox.defaultProps = {
  checkedItemLabelClassName: ""
};

export default React.forwardRef((props, ref) => Checkbox(props, ref));



.checkbox {
    display: none;
  }

  .checkbox:checked + .customLabel {
    background: #68c721;
    border-color: #68c721;
  }

  .checkbox:checked + .customLabel:after {
    content: "";
  }

  .customLabel {
    border: 1px solid #a8acb1;
    background-color: #fff;
    border-radius: 3px;
    min-width: 20px;
    min-height: 20px;
    cursor: pointer;
  }

  .customLabel::after {
    width: 12px;
    height: 5px;
    border-left: 2px solid #fff;
    border-bottom: 2px solid #fff;
    display: block;
    transform: rotate(-45deg) translateY(4px) translateX(-1px);
  }

  .white .checkbox:checked + .customLabel {
    background: transparent;
    border-color: #a8acb1;
  }

  .white .checkbox:checked + .customLabel::after {
    border-color: #2d2d2d;
  }

  .item {
    display: flex;
    align-items: center;
    margin: 0 10px 10px 10px;
  }

  .item.disabled {
    opacity: 0.3;
  }

  .item.disabled .label,
  .item.disabled .customLabel {
    cursor: default;
  }

  .inlineItem {
    display: inline-flex;
  }

  .label {
    cursor: pointer;
    margin-left: 15px;
    font-size: 14px;
  }




  ReactDOM.render(
    <div className="abc">
      <Checkbox
        option={{ label: "I am checked", value: "abc", disabled: false }}
        name="ck"
      />
      <Checkbox
        option={{ label: "I am not checked", value: "abc", disabled: false }}
        name="ck"
        defaultChecked={true}
      />
    </div>,
    document.getElementById("root")
  );
```

*************************

# **Checkbox React Component – Senior-Level Code Review**

Your Checkbox component is a reusable component using `React.forwardRef`, CSS Modules, `classnames`, and PropTypes.

The overall approach is good, especially separating checkbox behavior from styling. However, there are some important React and HTML issues that should be fixed before using it in a production application.

## **1. Issues in the current implementation**

| Issue                                           | Why it matters                                             | Recommended fix                              |
| ----------------------------------------------- | ---------------------------------------------------------- | -------------------------------------------- |
| `checked={value}` and `defaultChecked` together | Controlled and uncontrolled modes are mixed                | Use one or the other                         |
| `value` represents checked state                | Confuses checkbox state with checkbox data value           | Use `checked` for boolean state              |
| `checkedItemLabelClassName`                     | Uses a boolean as a CSS class condition                    | Check the actual checked state               |
| `option.disabled`                               | Can crash if `option` is undefined                         | Provide a default or validate required props |
| `innerRef` PropType                             | Not used in the component                                  | Remove it                                    |
| `display: none`                                 | Can make native checkbox keyboard accessibility difficult  | Visually hide the input instead              |
| `id={`$-$`}`                                    | Can produce duplicate IDs                                  | Use `useId()` or a supplied unique ID        |
| Two labels                                      | The custom label is empty and the actual label is separate | Use one label containing the custom visual   |
| `option.value`                                  | `PropTypes.any` is overly permissive                       | Use an appropriate value type                |
| Missing `aria-describedby`                      | No support for descriptions or validation errors           | Add accessible description support           |

### **Most important issue: Controlled vs uncontrolled inputs**

Your current code:

```javascript
<input
  defaultChecked={defaultChecked}
  checked={value}
  onChange={handleChange}
/>
```

This mixes two different React input patterns.

**Controlled checkbox:**

```javascript
<input
  type="checkbox"
  checked={checked}
  onChange={handleChange}
/>
```

React controls the checked state.

**Uncontrolled checkbox:**

```javascript
<input
  type="checkbox"
  defaultChecked={defaultChecked}
/>
```

The browser manages the checked state after initialization.

You should support both patterns deliberately, but never pass both props to the same input.

## **2. Improved Checkbox component**

This implementation supports:

- Controlled and uncontrolled checkboxes.
- `forwardRef`.
- Disabled state.
- Custom styling.
- Accessible labels.
- Unique IDs.
- Error messages and descriptions.
- Consistent `onChange` callback.
- Native checkbox keyboard behavior.

```javascript

import React, {
  forwardRef,
  useId,
  useState
} from "react";

import PropTypes from "prop-types";
import cx from "classnames";
import styles from "./index.module.css";

const Checkbox = forwardRef(
  (
    {
      name,
      option,
      checked,
      defaultChecked = false,
      onChange,
      disabled = false,
      className,
      labelClassName,
      inputClassName,
      checkedItemLabelClassName,
      customLabelClassName,
      description,
      error,
      id: suppliedId
    },
    ref
  ) => {
    const generatedId = useId();

    const id = suppliedId || `checkbox-${generatedId}`;

    const descriptionId = `${id}-description`;
    const errorId = `${id}-error`;

    const isControlled = checked !== undefined;

    const [internalChecked, setInternalChecked] =
      useState(defaultChecked);

    const isChecked = isControlled
      ? checked
      : internalChecked;

    const isDisabled = disabled || option.disabled;

    const handleChange = (event) => {
      const nextChecked = event.target.checked;

      if (!isControlled) {
        setInternalChecked(nextChecked);
      }

      onChange?.({
        name,
        value: option.value,
        checked: nextChecked
      });
    };

    return (
      <div
        className={cx(
          styles.item,
          className,
          {
            [styles.disabled]: isDisabled
          }
        )}
      >
        <input
          ref={ref}
          id={id}
          type="checkbox"
          name={name}
          value={option.value}
          checked={isChecked}
          disabled={isDisabled}
          onChange={handleChange}
          className={cx(
            styles.checkbox,
            inputClassName
          )}
          aria-describedby={
            [
              description ? descriptionId : null,
              error ? errorId : null
            ]
              .filter(Boolean)
              .join(" ") || undefined
          }
          aria-invalid={Boolean(error)}
        />

        <label
          htmlFor={id}
          className={cx(
            styles.customLabel,
            customLabelClassName
          )}
          aria-hidden="true"
        />

        <label
          htmlFor={id}
          className={cx(
            styles.label,
            labelClassName,
            {
              [checkedItemLabelClassName]: isChecked
            }
          )}
        >
          {option.label}
        </label>

        {description && (
          <span id={descriptionId}>
            {description}
          </span>
        )}

        {error && (
          <span id={errorId} role="alert">
            {error}
          </span>
        )}
      </div>
    );
  }
);

Checkbox.propTypes = {
  name: PropTypes.string.isRequired,

  option: PropTypes.shape({
    value: PropTypes.oneOfType([
      PropTypes.string,
      PropTypes.number
    ]).isRequired,
    label: PropTypes.node.isRequired,
    disabled: PropTypes.bool
  }).isRequired,

  checked: PropTypes.bool,
  defaultChecked: PropTypes.bool,

  onChange: PropTypes.func,

  disabled: PropTypes.bool,

  id: PropTypes.string,

  className: PropTypes.string,
  labelClassName: PropTypes.string,
  inputClassName: PropTypes.string,
  checkedItemLabelClassName: PropTypes.string,
  customLabelClassName: PropTypes.string,

  description: PropTypes.node,
  error: PropTypes.node
};

export default Checkbox;

```

**Note:** This implementation assumes `option` is always supplied. Also, `checked` and `defaultChecked` should not both be supplied by consumers. The controlled/uncontrolled mode is determined by whether `checked` is `undefined`.

## **3. Improved CSS Modules**

One important improvement is visually hiding the native checkbox instead of using `display: none`.

```css
.item {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  margin: 0 10px 10px;
}

.checkbox {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}

.customLabel {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 20px;
  height: 20px;
  flex-shrink: 0;
  border: 1px solid #a8acb1;
  border-radius: 3px;
  background: white;
  cursor: pointer;
}

.checkbox:checked + .customLabel {
  background: #68c721;
  border-color: #68c721;
}

.checkbox:checked + .customLabel::after {
  content: "";
  width: 10px;
  height: 5px;
  border-left: 2px solid white;
  border-bottom: 2px solid white;
  transform: rotate(-45deg);
}

.checkbox:focus-visible + .customLabel {
  outline: 2px solid #2563eb;
  outline-offset: 3px;
}

.label {
  cursor: pointer;
  font-size: 14px;
}

.disabled {
  opacity: 0.5;
}

.disabled .label,
.disabled .customLabel {
  cursor: not-allowed;
}
```

This preserves native keyboard interaction while allowing custom visuals.

## **4. Controlled vs uncontrolled usage**

### **Controlled checkbox**

```javascript
import React, { useState } from "react";
import Checkbox from "./Checkbox";

function App() {
  const [isChecked, setIsChecked] = useState(false);

  return (
    <Checkbox
      name="terms"
      option={{
        label: "Accept terms and conditions",
        value: "terms"
      }}
      checked={isChecked}
      onChange={({ checked }) => {
        setIsChecked(checked);
      }}
    />
  );
}
```

Here, the parent owns the checkbox state.

### **Uncontrolled checkbox**

```javascript
<Checkbox
  name="newsletter"
  option={{
    label: "Subscribe to newsletter",
    value: "newsletter"
  }}
  defaultChecked={true}
  onChange={({ checked }) => {
    console.log(checked);
  }}
/>
```

Here, the component manages its own state.

## **5. Important React concepts**

| Concept                | Explanation                                                  |
| ---------------------- | ------------------------------------------------------------ |
| `forwardRef`           | Allows the parent to access the underlying input DOM element |
| `useId`                | Generates IDs for accessibility relationships                |
| `useState`             | Manages uncontrolled checkbox state                          |
| Controlled input       | Parent controls checked state                                |
| Uncontrolled input     | Browser manages checked state                                |
| `classnames`           | Conditionally combines CSS classes                           |
| PropTypes              | Validates component props during development                 |
| `event.target.checked` | Reads the actual checkbox state                              |
| `event.target.value`   | Reads the checkbox's associated data value                   |

### **Why use&#x20;**`event.target.checked`**&#x20;instead of&#x20;**`event.target.value`**?**

Consider:

```javascript
<input
  type="checkbox"
  value="React"
  checked={true}
/>
```

The two properties represent different information:

- `checked` = whether the checkbox is selected.
- `value` = the value submitted with the form if selected.

This distinction is particularly important when building checkbox groups.

## **6. Senior-level scenario-based interview questions**

These are important real-world situations to understand.

**Advanced interview practice**

8/8 answered

**1. A parent component changes checked from false to true. How should the checkbox behave?**

In controlled mode, the checkbox immediately reflects the parent's checked prop. Its internal state should not override the parent.

Hide answer

**2. You have 100 checkboxes. How do you select all?**

Maintain selected values in the parent, calculate whether all enabled options are selected, and update the selection in one state transition.

Hide answer

**3. How do you implement indeterminate state?**

Use the DOM input's indeterminate property through a ref. It is a visual state separate from checked and is commonly used for Select All.

Hide answer

**4. What happens when a checkbox is disabled?**

It cannot be changed through normal user interaction, is excluded from normal form submission, and should be communicated visually and semantically.

Hide answer

**5. How do you prevent unnecessary renders in a checkbox group?**

Keep state appropriately localized, use stable option IDs, memoize expensive child components when profiling justifies it, and avoid recreating unnecessary props.

Hide answer

**6. How would you implement a checkbox group with a maximum selection limit?**

Validate the next selection before updating parent state. Disable unselected options when the maximum is reached, while keeping selected options removable.

Hide answer

**7. How do you integrate a custom checkbox with React Hook Form?**

Use Controller for controlled custom inputs and connect the value, onChange, onBlur, name, and ref fields.

Hide answer

**8. How do you test a custom checkbox?**

Test checked and unchecked states, keyboard interaction, disabled behavior, controlled updates, callbacks, labels, and form submission.

Hide answer

## **7. Important advanced scenario: Select All with indeterminate state**

This is a particularly common senior React interview question.

Suppose you have five checkboxes:

- Select All
- Product A
- Product B
- Product C
- Product D

Expected behavior:

| Selection            | Select All state |
| -------------------- | ---------------- |
| None selected        | Unchecked        |
| One or more selected | Indeterminate    |
| All selected         | Checked          |

The `indeterminate` property is a DOM property, so use a ref and an effect.

```javascript
import React, { useEffect, useRef } from "react";

function SelectAllCheckbox({
  checked,
  indeterminate,
  onChange
}) {
  const inputRef = useRef(null);

  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.indeterminate = indeterminate;
    }
  }, [indeterminate]);

  return (
    <input
      ref={inputRef}
      type="checkbox"
      checked={checked}
      onChange={onChange}
      aria-label="Select all products"
    />
  );
}
```

The parent calculates:

```javascript
const allSelected =
  selectedItems.length === items.length;

const partiallySelected =
  selectedItems.length > 0 && !allSelected;
```

In a real checkbox group, calculate these values using selectable (non-disabled) items if disabled options should be excluded.

## **8. Interview-ready answer**

If asked, "How would you design a reusable Checkbox component in React?", you can say:

"I would build a reusable checkbox using a native input wrapped in a custom visual component. I would support controlled and uncontrolled modes, use forwardRef for DOM access, and expose a consistent onChange callback containing the name, value, and checked state. I would handle disabled state, unique IDs, accessible labels, keyboard interaction, and error messages. For checkbox groups, I would manage selection at the parent level and support features such as Select All, indeterminate state, and maximum selection limits."

**Key senior-level takeaway:** A checkbox has three distinct concepts: its selected state (`checked`), its submitted data (`value`), and its intermediate visual state (`indeterminate`). Keep them separate in your component design.
