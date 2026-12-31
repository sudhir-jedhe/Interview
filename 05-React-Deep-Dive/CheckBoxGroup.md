***CheckBoxGroup.md***

```js
import React, { Component } from "react";
import PropTypes from "prop-types";
import cx from "classnames";
import styles from "./index.module.css";
import Checkbox from "../Checkbox";
import { isString, indexOf, isEqual } from "lodash";

class CheckboxGroup extends Component {
  static propTypes = {
    options: PropTypes.arrayOf(
      PropTypes.shape({
        value: PropTypes.any.isRequired,
        label: PropTypes.string.isRequired,
        disabled: PropTypes.bool
      })
    ).isRequired,

    name: PropTypes.string.isRequired,

    onChange: PropTypes.func,

    /* All radio items will be inline-flexed if this is true */
    inline: PropTypes.bool,

    /* Applied to container of all radio items */
    className: PropTypes.string,

    /* Applies to each item in this group */
    itemClassName: PropTypes.string,

    /* Applies to the label of each item in this group */
    labelClassName: PropTypes.string,

    /* Applied to actual input */
    inputClassName: PropTypes.string,

    value: PropTypes.oneOfType([PropTypes.array, PropTypes.string]),

    /* Applies to custom label for checkbox */
    customLabelClassName: PropTypes.string,

    checkedItemLabelClassName: PropTypes.string,

    /* To be used for resetting state */
    reset: PropTypes.bool,

    /* To be used for clearing state*/
    clear: PropTypes.bool,

    /* ref of the component */
    ref: PropTypes.instanceOf(Element)
  };

  static defaultProps = {
    itemClassName: "",
    className: "",
    labelClassName: "",
    inputClassName: "",
    customLabel: ""
  };

  constructor(props) {
    super(props);

    const { value, reset, clear } = props;
    let values = value || [];

    //If value is single string
    //Convert it to array
    if (isString(values)) values = [values];

    this.state = { values };

    //If reset is requested
    reset && this.resetValue();

    //If clear is requested
    clear && this.clearValue();
  }

  componentDidUpdate(previousProps) {
    const { value, reset, clear } = this.props;

    //If value is different then only update the state
    if (!isEqual(previousProps.value, value)) {
      let values = value || [];

      //If value is single string
      //Convert it to array
      if (isString(values)) values = [values];
      this.setState({ values });
    }

    //If reset is requested
    reset && this.resetValue();

    //If clear is requested
    clear && this.clearValue();
  }

  //Reset all the selected checkboxes
  resetValue = () => {
    const { name, onChange, value } = this.props;
    let values = value || [];

    //If value is single string
    //Convert it to array
    if (isString(values)) values = [values];

    this.setState({ values });
    onChange && onChange({ name, value: values, isResetted: true });
  };

  //Uncheck all checkboxes
  clearValue = () => {
    const { name, onChange } = this.props;
    this.setState({ values: [] });
    onChange && onChange({ name, value: [], isCleared: true });
  };

  //Change event listener
  handleChange = ({ name, value, checked }) => {
    const { onChange } = this.props;
    let values = [...this.state.values];

    //If checked then add the value in the checkedlist
    if (checked) {
      values.push(value);
    } else {
      //Else remove from the checked list
      const existingIndex = indexOf(values, value);
      if (existingIndex !== -1) {
        values.splice(existingIndex, 1);
      }
    }

    //Set the inner state
    this.setState({ values });

    //Send the changes to parent
    onChange && onChange({ name, value: values });
  };

  render() {
    const {
      itemClassName,
      className,
      labelClassName,
      name,
      inline,
      options,
      inputClassName,
      customLabelClassName,
      checkedItemLabelClassName
    } = this.props;

    const _itemClassName = cx(itemClassName, {
      [styles.inlineItem]: inline
    });

    const _className = cx(styles.item, className);

    const { values } = this.state;

    return (

        {/* Generate checkboxes from the array of options */}
        {options.map((option, index) => (

        ))}

    );
  }
}

export default CheckboxGroup;



//index.module.css
.item {
    display: flex;
  }

  .inlineItem {
    display: inline-flex;
  }



  ReactDOM.render(
    <div className="abc">
      <CheckboxGroup
        options={[
          { label: "I am not checked", value: "xyz", disabled: false },
          { label: "I am checked", value: "abc", disabled: false },
          { label: "I am disabled", value: "pqr", disabled: true },
          { label: "I am checked as well", value: "lmn", disabled: false }
        ]}
        name="radio"
        value={["abc", "lmn"]}
        inline={true}
      />
    </div>,
    document.getElementById("root")
  );
```

# **CheckboxGroup component – code review and improved implementation**

Your `CheckboxGroup` is intended to manage multiple checkbox selections using a shared `value` array and notify the parent whenever the selection changes.

The overall approach is valid, but the current implementation has several issues that should be fixed before using it in a production application.

## **1. Issues in the current implementation**

| Issue                               | Why it matters                                               | Recommended fix                              |
| ----------------------------------- | ------------------------------------------------------------ | -------------------------------------------- |
| `resetValue()` in constructor       | Calls `setState` before mounting                             | Initialize state directly                    |
| `reset` and `clear` in every update | Can repeatedly trigger state updates and callbacks           | Detect changes in the trigger props          |
| Controlled and internal state mixed | Parent and component can overwrite each other                | Choose a clear controlled/uncontrolled model |
| `ref` in `propTypes`                | `ref` is a special React attribute, not a normal prop        | Use `forwardRef` if a group ref is needed    |
| `Element` in `PropTypes.instanceOf` | Can fail in server-side rendering                            | Avoid this prop validation                   |
| Duplicate selections                | Same value can be added more than once                       | Check before adding                          |
| `isEqual` and Lodash                | Adds dependency for functionality that can be handled simply | Use native JavaScript where appropriate      |
| Missing JSX                         | The `options.map()` section is incomplete                    | Render each `Checkbox`                       |
| No empty-options handling           | The component has no explicit empty state                    | Return an empty list or optional message     |

**Important:** Your `reset` and `clear` props should behave like one-time commands, not permanent boolean conditions. Otherwise, every subsequent update can reset or clear the selection again.

## **2. Recommended implementation**

I recommend converting this class component to a functional component. This version supports:

- Controlled usage with `value`.
- Uncontrolled usage with `defaultValue`.
- Single-string or array initial values.
- Disabled options.
- Inline and vertical layouts.
- Duplicate-selection prevention.
- A consistent `onChange` callback.
- Accessible native checkbox inputs.

It also removes the `reset` and `clear` boolean props. To reset or clear a controlled group, the parent simply updates its `value`.

### **CheckboxGroup.jsx**

```javascript
import React, { useId, useState } from "react";
import PropTypes from "prop-types";
import cx from "classnames";
import styles from "./index.module.css";

const normalizeValues = (value) => {
  if (value === undefined || value === null || value === "") {
    return [];
  }

  return Array.isArray(value) ? value : [value];
};

const CheckboxGroup = ({
  options,
  name,
  value,
  defaultValue = [],
  onChange,
  inline = false,
  className = "",
  itemClassName = "",
  labelClassName = "",
  inputClassName = "",
  checkedItemLabelClassName = "",
  legend
}) => {
  const generatedId = useId();

  // If value is supplied, the component is controlled.
  const isControlled = value !== undefined;

  const [internalValues, setInternalValues] = useState(() =>
    normalizeValues(defaultValue)
  );

  const selectedValues = isControlled
    ? normalizeValues(value)
    : internalValues;

  const handleChange = (option, checked) => {
    const nextValues = checked
      ? selectedValues.includes(option.value)
        ? selectedValues
        : [...selectedValues, option.value]
      : selectedValues.filter(
          (selectedValue) => selectedValue !== option.value
        );

    if (!isControlled) {
      setInternalValues(nextValues);
    }

    onChange?.({
      name,
      value: nextValues
    });
  };

  return (
    <fieldset
      className={cx(styles.group, className)}
    >
      {legend && (
        <legend className={styles.legend}>
          {legend}
        </legend>
      )}

      <div className={styles.options}>
        {options.map((option, index) => {
          const checked = selectedValues.includes(option.value);
          const inputId = `${generatedId}-${index}`;

          return (
            <div
              key={option.value}
              className={cx(styles.item, itemClassName, {
                [styles.inlineItem]: inline
              })}
            >
              <input
                id={inputId}
                type="checkbox"
                name={name}
                value={option.value}
                checked={checked}
                disabled={option.disabled}
                className={cx(styles.input, inputClassName)}
                onChange={(event) =>
                  handleChange(option, event.target.checked)
                }
              />

              <label
                htmlFor={inputId}
                className={cx(labelClassName, {
                  [checkedItemLabelClassName]: checked
                })}
              >
                {option.label}
              </label>
            </div>
          );
        })}
      </div>
    </fieldset>
  );
};

CheckboxGroup.propTypes = {
  options: PropTypes.arrayOf(
    PropTypes.shape({
      value: PropTypes.oneOfType([
        PropTypes.string,
        PropTypes.number
      ]).isRequired,
      label: PropTypes.string.isRequired,
      disabled: PropTypes.bool
    })
  ).isRequired,

  name: PropTypes.string.isRequired,
  value: PropTypes.oneOfType([
    PropTypes.array,
    PropTypes.string,
    PropTypes.number
  ]),
  defaultValue: PropTypes.oneOfType([
    PropTypes.array,
    PropTypes.string,
    PropTypes.number
  ]),
  onChange: PropTypes.func,
  inline: PropTypes.bool,
  className: PropTypes.string,
  itemClassName: PropTypes.string,
  labelClassName: PropTypes.string,
  inputClassName: PropTypes.string,
  checkedItemLabelClassName: PropTypes.string,
  legend: PropTypes.string
};

export default CheckboxGroup;
```

### **index.module.css**

```css
.group {
  border: 0;
  padding: 0;
  margin: 0;
  min-width: 0;
}

.legend {
  margin-bottom: 8px;
  font-weight: 600;
}

.options {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.item {
  display: flex;
  align-items: center;
  gap: 8px;
}

.inlineItem {
  display: inline-flex;
  margin-right: 16px;
}

.input {
  cursor: pointer;
}

.input:disabled {
  cursor: not-allowed;
}

.item label {
  cursor: pointer;
}

.input:disabled + label {
  cursor: not-allowed;
  opacity: 0.5;
}

.input:focus-visible {
  outline: 2px solid #2563eb;
  outline-offset: 2px;
}
```

## **3. Usage examples**

**Uncontrolled component**

The component manages its own selection. `defaultValue` is only used for the initial selection.

```javascript
function App() {
  const options = [
    { label: "I am not checked", value: "xyz" },
    { label: "I am checked", value: "abc" },
    { label: "I am disabled", value: "pqr", disabled: true },
    { label: "I am checked as well", value: "lmn" }
  ];

  const handleChange = (data) => {
    console.log(data);
  };

  return (
    <CheckboxGroup
      name="interests"
      options={options}
      defaultValue={["abc", "lmn"]}
      inline
      legend="Select your interests"
      onChange={handleChange}
    />
  );
}
```

**Controlled component**

The parent owns the selected values. This is useful when you need to reset, clear, or submit the selection.

```javascript
function App() {
  const [selected, setSelected] = React.useState([
    "abc",
    "lmn"
  ]);

  const options = [
    { label: "Option A", value: "abc" },
    { label: "Option B", value: "xyz" },
    { label: "Option C", value: "lmn" }
  ];

  return (
    <>
      <CheckboxGroup
        name="interests"
        options={options}
        value={selected}
        onChange={({ value }) => setSelected(value)}
      />

      <button onClick={() => setSelected([])}>
        Clear
      </button>

      <button
        onClick={() => setSelected(["abc", "lmn"])}
      >
        Reset
      </button>

      <pre>{JSON.stringify(selected, null, 2)}</pre>
    </>
  );
}
```

## **4. Important senior-level considerations**

### **A. Controlled vs uncontrolled components**

This is one of the most important interview topics.

| Controlled                              | Uncontrolled                         |
| --------------------------------------- | ------------------------------------ |
| Parent manages selected values          | Component manages selected values    |
| Uses `value`                            | Uses `defaultValue`                  |
| Parent updates state through `onChange` | Internal state updates automatically |
| Easy to reset and validate externally   | Useful for simpler forms             |

Avoid mixing `value` and `defaultValue` as if they have the same purpose.

### **B. Why use&#x20;**`fieldset`**&#x20;and&#x20;**`legend`**?**

A checkbox group represents related choices. Using:

```javascript
<fieldset>
  <legend>Select your interests</legend>
  {/* Checkbox inputs */}
</fieldset>
```

gives assistive technologies a semantic grouping and label for the checkboxes.

### **C. Why remove the&#x20;**`reset`**&#x20;and&#x20;**`clear`**&#x20;props?**

Your original implementation contains:

```javascript
componentDidUpdate() {
  reset && this.resetValue();
  clear && this.clearValue();
}
```

If `reset` remains `true`, `resetValue()` calls `setState()` after every update. That can cause an infinite update loop.

A better design is to let the parent control the selected values:

```javascript
setSelected([]);
```

This makes resetting predictable.

### **D. What about your existing&#x20;**`Checkbox`**&#x20;component?**

The example above uses native checkbox inputs to make the group self-contained and accessible. If you want to reuse your previously developed `Checkbox` component, its API should support:

```javascript
<Checkbox
  name={name}
  option={option}
  checked={checked}
  onChange={({ value, checked }) =>
    handleChange(option, checked)
  }
/>
```

The group should own the selection state; each checkbox should report its individual change.

## **5. Senior React interview scenarios**

| Scenario                        | Expected solution                                  |
| ------------------------------- | -------------------------------------------------- |
| Parent resets all checkboxes    | Update controlled `value` to `[]`                  |
| Select all 100 checkboxes       | Calculate all selected values and update once      |
| One option becomes disabled     | Prevent user changes to that option                |
| Options arrive asynchronously   | Reconcile selected values with valid options       |
| Parent changes selected values  | Controlled component reflects the new values       |
| Two options have the same value | Validate uniqueness; use unique option identifiers |
| Maximum 3 selections allowed    | Enforce the limit in the change handler            |
| Form submission                 | Submit selected values, not checkbox labels        |

**Example: maximum three selections**

```javascript
const handleChange = ({ value }) => {
  if (value.length > 3) {
    return;
  }

  setSelected(value);
};
```

For a production component, also consider how to communicate the selection limit to users before they attempt another selection.

## **6. Interview-ready explanation**

> CheckboxGroup is a reusable component that renders multiple checkbox options from an array. It supports both controlled and uncontrolled usage. In controlled mode, the parent manages the selected values through the `value` prop, while in uncontrolled mode, the component maintains its own state using `useState`.
>
> Each checkbox change produces a new selected-values array, which is passed to the parent through `onChange`. I also handle disabled options, accessibility using fieldset and legend, unique keys, and reset functionality through controlled state.

**Key takeaway:** A good CheckboxGroup should have one clear owner of selection state, predictable change callbacks, accessible semantics, and no lifecycle-driven state-update loops.
