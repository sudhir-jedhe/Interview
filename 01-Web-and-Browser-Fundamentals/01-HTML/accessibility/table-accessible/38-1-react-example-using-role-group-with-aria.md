# 1. React Example Using `role="group"` with `aria-labelledby`

Use ARIA grouping when you cannot use a native `<fieldset>`.

### Example: Skills Checkbox Group

```jsx
export default function SkillsSelector() {
  return (
    <div
      role="group"
      aria-labelledby="skills-heading"
    >
      <h3 id="skills-heading">
        Select Your Skills
      </h3>

      <label>
        <input
          type="checkbox"
          name="skills"
          value="react"
        />
        React
      </label>

      <br />

      <label>
        <input
          type="checkbox"
          name="skills"
          value="typescript"
        />
        TypeScript
      </label>

      <br />

      <label>
        <input
          type="checkbox"
          name="skills"
          value="node"
        />
        Node.js
      </label>
    </div>
  );
}
```

### Screen Reader Experience

```text
Select Your Skills group

React checkbox
TypeScript checkbox
Node.js checkbox
```

The `aria-labelledby` attribute connects the group to the heading.

***

## Radio Group Example

```jsx
<div
  role="group"
  aria-labelledby="contact-method"
>
  <h3 id="contact-method">
    Preferred Contact Method
  </h3>

  <label>
    <input
      type="radio"
      name="contact"
      value="email"
    />
    Email
  </label>

  <label>
    <input
      type="radio"
      name="contact"
      value="phone"
    />
    Phone
  </label>
</div>
```

***

