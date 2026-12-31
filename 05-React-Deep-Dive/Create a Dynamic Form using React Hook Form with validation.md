***Create a Dynamic Form using React Hook Form with validation.md***

Here is a complete, production-ready implementation of a **Dynamic Form** using **React Hook Form** (v7) and **TypeScript**.

This example uses React Hook Form's built-in `useFieldArray` hook to dynamically add, remove, and validate fields (e.g., adding multiple user skill sets or experience entries).

---

### Installation

```bash
npm install react-hook-form

```

---

### 1. The Dynamic Form Component (`DynamicForm.tsx`)

```tsx
import React from 'react';
import { useForm, useFieldArray, SubmitHandler } from 'react-hook-form';

// TypeScript types for form structure
interface SkillInput {
  name: string;
  experienceYears: number;
}

interface FormValues {
  developerName: string;
  email: string;
  skills: SkillInput[];
}

export function DynamicForm() {
  const {
    register,
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    defaultValues: {
      developerName: '',
      email: '',
      skills: [{ name: '', experienceYears: 1 }], // Default initial row
    },
    mode: 'onTouched', // Validates on blur/interaction
  });

  // useFieldArray handles dynamic array manipulation
  const { fields, append, remove } = useFieldArray({
    control,
    name: 'skills',
  });

  const onSubmit: SubmitHandler<FormValues> = (data) => {
    console.log('Submitted Dynamic Form Data:', data);
    alert('Form submitted successfully! Check console for payload.');
  };

  return (
    <div style={{ maxWidth: '600px', margin: '2rem auto', fontFamily: 'sans-serif' }}>
      <h2>Developer Profile (Dynamic Form)</h2>

      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        {/* --- Static Field 1: Developer Name --- */}
        <div style={{ marginBottom: '1rem' }}>
          <label htmlFor="developerName" style={{ display: 'block', fontWeight: 'bold' }}>
            Developer Name *
          </label>
          <input
            id="developerName"
            type="text"
            {...register('developerName', { required: 'Developer name is required' })}
            style={{ width: '100%', padding: '8px', marginTop: '4px' }}
          />
          {errors.developerName && (
            <p style={{ color: 'red', fontSize: '14px', margin: '4px 0 0' }}>
              {errors.developerName.message}
            </p>
          )}
        </div>

        {/* --- Static Field 2: Email --- */}
        <div style={{ marginBottom: '1.5rem' }}>
          <label htmlFor="email" style={{ display: 'block', fontWeight: 'bold' }}>
            Email Address *
          </label>
          <input
            id="email"
            type="email"
            {...register('email', {
              required: 'Email is required',
              pattern: {
                value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                message: 'Invalid email address',
              },
            })}
            style={{ width: '100%', padding: '8px', marginTop: '4px' }}
          />
          {errors.email && (
            <p style={{ color: 'red', fontSize: '14px', margin: '4px 0 0' }}>
              {errors.email.message}
            </p>
          )}
        </div>

        {/* --- Dynamic Section: Skills Array --- */}
        <fieldset style={{ border: '1px solid #ccc', borderRadius: '8px', padding: '1rem', marginBottom: '1.5rem' }}>
          <legend style={{ fontWeight: 'bold', padding: '0 8px' }}>Skills & Experience</legend>

          {fields.map((field, index) => (
            <div
              key={field.id} // Always use field.id as key for React Hook Form arrays
              style={{
                display: 'flex',
                gap: '1rem',
                alignItems: 'flex-start',
                marginBottom: '1rem',
                paddingBottom: '1rem',
                borderBottom: index !== fields.length - 1 ? '1px dashed #eee' : 'none',
              }}
            >
              {/* Skill Name */}
              <div style={{ flex: 2 }}>
                <label style={{ display: 'block', fontSize: '12px' }}>Skill Name *</label>
                <input
                  type="text"
                  placeholder="e.g. React, Node.js"
                  {...register(`skills.${index}.name` as const, {
                    required: 'Skill name is required',
                  })}
                  style={{ width: '100%', padding: '8px', marginTop: '4px' }}
                />
                {errors.skills?.[index]?.name && (
                  <p style={{ color: 'red', fontSize: '12px', margin: '4px 0 0' }}>
                    {errors.skills[index]?.name?.message}
                  </p>
                )}
              </div>

              {/* Experience Years */}
              <div style={{ flex: 1 }}>
                <label style={{ display: 'block', fontSize: '12px' }}>Years *</label>
                <input
                  type="number"
                  min="1"
                  max="50"
                  {...register(`skills.${index}.experienceYears` as const, {
                    required: 'Required',
                    valueAsNumber: true,
                    min: { value: 1, message: 'Min 1 year' },
                  })}
                  style={{ width: '100%', padding: '8px', marginTop: '4px' }}
                />
                {errors.skills?.[index]?.experienceYears && (
                  <p style={{ color: 'red', fontSize: '12px', margin: '4px 0 0' }}>
                    {errors.skills[index]?.experienceYears?.message}
                  </p>
                )}
              </div>

              {/* Remove Button */}
              {fields.length > 1 && (
                <button
                  type="button"
                  onClick={() => remove(index)}
                  style={{
                    marginTop: '20px',
                    padding: '8px 12px',
                    backgroundColor: '#ef4444',
                    color: '#fff',
                    border: 'none',
                    borderRadius: '4px',
                    cursor: 'pointer',
                  }}
                >
                  Remove
                </button>
              )}
            </div>
          ))}

          {/* Add Skill Button */}
          <button
            type="button"
            onClick={() => append({ name: '', experienceYears: 1 })}
            style={{
              padding: '8px 16px',
              backgroundColor: '#10b981',
              color: '#fff',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer',
              marginTop: '8px',
            }}
          >
            + Add Another Skill
          </button>
        </fieldset>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isSubmitting}
          style={{
            width: '100%',
            padding: '12px',
            backgroundColor: '#2563eb',
            color: '#fff',
            border: 'none',
            borderRadius: '6px',
            fontSize: '16px',
            fontWeight: 'bold',
            cursor: 'pointer',
          }}
        >
          {isSubmitting ? 'Submitting...' : 'Submit Profile'}
        </button>
      </form>
    </div>
  );
}

```

---

### Key Features Used

1. **`useFieldArray`:** Provides helper methods like `append()` and `remove()` to dynamically modify the fields array without losing user input state or field focus.
2. **`field.id` for Keys:** When rendering `fields.map()`, React requires `key={field.id}` (generated automatically by `useFieldArray`) instead of using array indexes to ensure proper rendering and state alignment during re-orders or deletions.
3. **Dot-Notation Registration (`skills.${index}.name`):** React Hook Form natively parses nested field paths and array indices into a structured JSON payload upon submission.
4. **Typed Error Messaging:** Accessing `errors.skills?.[index]?.name?.message` provides type-safe, field-specific error feedback for every dynamically created row.

Your implementation is a good example of a dynamic form using **React Hook Form v7, TypeScript, and&#x20;**`useFieldArray`.

It covers the main requirements: adding fields, removing fields, nested registration, validation, and typed form data.

For a Senior React Developer interview, there are some important improvements worth understanding before calling this production-ready.

# **1. Important corrections and improvements**

## **A.&#x20;**`field.id`**&#x20;vs array index**

Your implementation correctly uses:

```typescript
{fields.map((field, index) => (
  <div key={field.id}>
```

This is important.

React Hook Form generates a unique ID for each field-array entry.

Avoid:

```typescript
<div key={index}>
```

Why?

Suppose the form contains:

| Index | Skill   |
| ----- | ------- |
| 0     | React   |
| 1     | Angular |
| 2     | Node.js |

If you remove Angular, the indexes change. Using the index as the React key can cause component state or DOM state to become associated with the wrong row.

Use `field.id` for React identity and `index` for the registration path.

## **B.&#x20;**`fields`**&#x20;is not the live form-value source**

This is a particularly important interview point.

```typescript
const { fields, append, remove } = useFieldArray({
  control,
  name: "skills",
});
```

`fields` primarily describes the field-array structure and provides IDs and initial/default row data.

It should not be treated as the continuously updated source of current input values.

If you need to observe current values, use:

```typescript
const skills = useWatch({
  control,
  name: "skills",
});
```

For example, displaying the current number of entered skills:

```typescript
const skills = useWatch({
  control,
  name: "skills",
});

<p>Total skills: {skills?.length ?? 0}</p>
```

## **C.&#x20;**`valueAsNumber`**&#x20;needs additional validation**

Your code:

```typescript
valueAsNumber: true,
min: {
  value: 1,
  message: "Min 1 year",
}
```

One issue: an empty number input can become `NaN`.

Add an explicit validation rule:

```typescript
{
  required: "Experience is required",
  valueAsNumber: true,
  validate: (value) =>
    Number.isFinite(value) || "Enter a valid number",
  min: {
    value: 1,
    message: "Minimum 1 year",
  },
  max: {
    value: 50,
    message: "Maximum 50 years",
  },
}
```

Also remember that HTML `min` and `max` attributes provide browser-level constraints; React Hook Form rules provide form validation.

## **D. Prevent duplicate skill entries**

Your implementation allows:

```json
{
  "skills": [
    { "name": "React", "experienceYears": 5 },
    { "name": "React", "experienceYears": 3 }
  ]
}
```

If duplicate skills are not allowed, add validation.

```typescript
validate: (value, formValues) => {
  const normalized = value.trim().toLowerCase();

  const duplicates = formValues.skills.filter(
    (skill) =>
      skill.name.trim().toLowerCase() === normalized
  );

  return duplicates.length <= 1 || "Skill already exists";
}
```

This is a useful real-world validation scenario.

## **E.&#x20;**`isSubmitting`**&#x20;only helps when submission is asynchronous**

Your current submit handler:

```typescript
const onSubmit: SubmitHandler<FormValues> = (data) => {
  console.log(data);
  alert("Form submitted successfully!");
};
```

For an API request, use an asynchronous handler:

```typescript
const onSubmit: SubmitHandler<FormValues> = async (data) => {
  const response = await fetch("/api/developer-profile", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    throw new Error("Failed to submit profile");
  }
};
```

React Hook Form can then track the asynchronous submission through `isSubmitting`.

In a real application, also handle the rejected request and display an error message.

# **2. Improved dynamic form architecture**

I would make the following additions:

- `useWatch` for observing dynamic values.
- `minLength` and `maxLength` for skills.
- Duplicate skill validation.
- Maximum number of skill rows.
- Proper number validation.
- Accessible error messages.
- Asynchronous submission.
- Loading and submission error states.

Here is an improved implementation.

```typescript

import React, { useState } from "react";

import {
  useForm,
  useFieldArray,
  useWatch,
  SubmitHandler,
} from "react-hook-form";

interface SkillInput {
  name: string;
  experienceYears: number;
}

interface FormValues {
  developerName: string;
  email: string;
  skills: SkillInput[];
}

export function DynamicForm() {
  const [submitError, setSubmitError] = useState("");

  const {
    register,
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    defaultValues: {
      developerName: "",
      email: "",
      skills: [
        {
          name: "",
          experienceYears: 1,
        },
      ],
    },
    mode: "onTouched",
  });

  const {
    fields,
    append,
    remove,
  } = useFieldArray({
    control,
    name: "skills",
  });

  const skills = useWatch({
    control,
    name: "skills",
  });

  const onSubmit: SubmitHandler<FormValues> = async (data) => {
    setSubmitError("");

    try {
      const response = await fetch("/api/developer-profile", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        throw new Error("Profile submission failed");
      }

      console.log("Submitted:", data);
    } catch (error) {
      setSubmitError(
        error instanceof Error
          ? error.message
          : "Something went wrong"
      );
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate>

      <h2>Developer Profile</h2>

      {/* Developer Name */}

      <div>
        <label htmlFor="developerName">
          Developer Name
        </label>

        <input
          id="developerName"
          {...register("developerName", {
            required: "Name is required",
            minLength: {
              value: 2,
              message: "Minimum 2 characters",
            },
          })}
          aria-invalid={!!errors.developerName}
        />

        {errors.developerName && (
          <p role="alert">
            {errors.developerName.message}
          </p>
        )}
      </div>

      {/* Email */}

      <div>
        <label htmlFor="email">Email</label>

        <input
          id="email"
          type="email"
          {...register("email", {
            required: "Email is required",
            pattern: {
              value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
              message: "Invalid email address",
            },
          })}
          aria-invalid={!!errors.email}
        />

        {errors.email && (
          <p role="alert">
            {errors.email.message}
          </p>
        )}
      </div>

      {/* Dynamic Skills */}

      <fieldset>
        <legend>Skills & Experience</legend>

        {fields.map((field, index) => (
          <div key={field.id}>

            <label htmlFor={`skill-${index}`}>
              Skill Name
            </label>

            <input
              id={`skill-${index}`}
              {...register(`skills.${index}.name`, {
                required: "Skill name is required",

                validate: (value, formValues) => {
                  const normalized = value.trim().toLowerCase();

                  const duplicates = formValues.skills.filter(
                    (skill) =>
                      skill.name.trim().toLowerCase() === normalized
                  );

                  return (
                    duplicates.length <= 1 ||
                    "Duplicate skill is not allowed"
                  );
                },
              })}
            />

            {errors.skills?.[index]?.name && (
              <p role="alert">
                {errors.skills[index]?.name?.message}
              </p>
            )}

            <label htmlFor={`experience-${index}`}>
              Experience Years
            </label>

            <input
              id={`experience-${index}`}
              type="number"
              min="1"
              max="50"
              {...register(
                `skills.${index}.experienceYears`,
                {
                  required: "Experience is required",
                  valueAsNumber: true,

                  validate: (value) =>
                    Number.isFinite(value) ||
                    "Enter a valid number",

                  min: {
                    value: 1,
                    message: "Minimum 1 year",
                  },

                  max: {
                    value: 50,
                    message: "Maximum 50 years",
                  },
                }
              )}
            />

            {errors.skills?.[index]?.experienceYears && (
              <p role="alert">
                {errors.skills[index]?.experienceYears?.message}
              </p>
            )}

            {fields.length > 1 && (
              <button
                type="button"
                onClick={() => remove(index)}
              >
                Remove
              </button>
            )}

          </div>
        ))}

        <button
          type="button"
          disabled={fields.length >= 10}
          onClick={() =>
            append({
              name: "",
              experienceYears: 1,
            })
          }
        >
          Add Skill
        </button>

        <p>
          Total skills: {skills?.length ?? 0}
        </p>

      </fieldset>

      {submitError && (
        <p role="alert">{submitError}</p>
      )}

      <button type="submit" disabled={isSubmitting}>
        {isSubmitting ? "Submitting..." : "Submit"}
      </button>

    </form>
  );
}

```

This is an illustrative improved implementation, not a complete production form. A production implementation should additionally handle server-side validation, API error mapping, authentication, and appropriate submission feedback.

# **3. React Hook Form methods you should know**

| Method / Hook     | Purpose                                      |
| ----------------- | -------------------------------------------- |
| `useForm()`       | Initializes form management                  |
| `register()`      | Registers native input fields                |
| `handleSubmit()`  | Validates and submits form data              |
| `useFieldArray()` | Manages dynamic arrays                       |
| `useWatch()`      | Subscribes to field-value changes            |
| `watch()`         | Watches form values                          |
| `getValues()`     | Reads values without subscribing             |
| `setValue()`      | Updates a field programmatically             |
| `reset()`         | Resets the form                              |
| `trigger()`       | Manually triggers validation                 |
| `setError()`      | Sets an error manually                       |
| `clearErrors()`   | Clears errors                                |
| `Controller`      | Integrates controlled third-party components |
| `useFormState()`  | Subscribes to selected form-state properties |

### **Important distinction:&#x20;**`watch`**&#x20;vs&#x20;**`getValues`**&#x20;vs&#x20;**`useWatch`

- `watch()` subscribes to form values and can cause the component using it to re-render.
- `getValues()` reads current values without subscribing.
- `useWatch()` provides a more localized subscription, helping isolate re-renders.

For large dynamic forms, `useWatch` is particularly useful.

# **4. Fifteen senior-level interview questions**

These scenarios are important when designing complex enterprise forms.

**Interview practice**

15/15 reviewed

1.Why should we use useFieldArray instead of normal useState?

useFieldArray integrates dynamic array operations with React Hook Form's registration, validation, and field lifecycle. It also generates stable field IDs and provides methods such as append, remove, insert, and move.

2.Why should we use field.id instead of index as the React key?

The generated ID preserves row identity during insertions, deletions, and reordering. The index is still needed to construct the field registration path.

3.What happens if we remove a field while it has a validation error?

React Hook Form updates the field-array structure and its associated values and errors. You should still test validation behavior for your chosen shouldUnregister and validation configuration.

4.How do you prevent duplicate entries in a dynamic array?

Use a custom validation rule that compares normalized values against other entries. For asynchronous uniqueness checks, use server validation and handle race conditions.

5.How do you implement a minimum of two dynamic rows?

Set minLength in useFieldArray rules or enforce it in the remove handler. Also consider displaying an appropriate validation error.

6.How do you implement dependent dropdowns in a dynamic form?

Use useWatch to observe the parent selection, derive child options from it, and use setValue to clear an invalid child selection when the parent changes.

7.What happens when fields are appended dynamically?

useFieldArray updates the array and creates a new field ID. React renders the new row, and React Hook Form registers its inputs.

8.How do you handle a server-side validation error for one dynamic row?

Use setError with the corresponding field path, such as skills.2.name. Ensure the row still represents the same logical item before applying delayed server errors.

9.How do you reorder dynamic fields?

Use useFieldArray's move or swap methods. Use field.id as the React key so row identity remains stable.

10.What is the difference between append, prepend, insert, and update?

append adds at the end; prepend adds at the beginning; insert adds at a specified index; update replaces an entry at an index. Update may unmount and remount the affected row.

11.When should you use Controller?

Use Controller for controlled external components such as many date pickers, rich-text editors, and custom selects that expose value and onChange rather than a standard native input ref interface.

12.How do you avoid unnecessary re-renders in a form with 200 fields?

Use localized useWatch and useFormState subscriptions, isolate field components, avoid watching the entire form unnecessarily, and profile the application.

13.How do you reset a dynamic form after successful submission?

Use reset with the desired default values. If the submitted data should become the new baseline, pass that data to reset.

14.How do you handle an API failure during form submission?

Catch the error, display a form-level message, and use setError for field-specific server validation errors. Avoid clearing valid user input unnecessarily.

15.How would you implement conditional fields?

Use useWatch to observe the controlling value and conditionally render the dependent field. Decide deliberately whether to retain or unregister its value when hidden.

Collapse all

# **5. Important senior-level edge cases**

| Scenario                                           | Recommended solution                                                         |
| -------------------------------------------------- | ---------------------------------------------------------------------------- |
| User removes a row while API validation is pending | Associate errors with stable row identifiers, not just old array indexes     |
| User adds 100 rows                                 | Enforce maximum row count and consider rendering performance                 |
| User changes parent dropdown                       | Clear invalid dependent values                                               |
| User submits twice                                 | Disable submit during submission and enforce backend idempotency when needed |
| API returns invalid field values                   | Validate and map server errors using `setError`                              |
| User reorders fields                               | Use `move()` or `swap()`                                                     |
| Form resets after submission                       | Use `reset()`                                                                |
| Hidden fields retain values                        | Configure `shouldUnregister` according to the intended form behavior         |

## **6. Final interview takeaway**

For a Senior React Developer, remember these five points:

1. `useFieldArray` manages dynamic field collections.
2. `field.id` is the React key; array index is used in the registration path.
3. `useWatch` helps observe values without subscribing the entire form.
4. `Controller` integrates controlled third-party inputs.
5. Backend validation remains essential even when React Hook Form validates everything on the client.

**A strong interview answer:** React Hook Form uses an uncontrolled-input-oriented architecture with subscriptions to minimize unnecessary rendering. For dynamic collections, `useFieldArray` manages registration and array operations, while validation rules and form-state subscriptions help build scalable forms.
