# **React Forms Architecture**

**Topics:** Controlled vs Uncontrolled Components, React Hook Form, Formik, Yup, Zod, Dynamic Forms, Field Arrays, Validation Strategies, Dependent Dropdowns, Multi-Step Forms, and Enterprise Form Performance.

Forms are a critical part of enterprise React applications, especially in banking, insurance, e-commerce, and financial services.

Consider a banking application where a customer can:

- Create an account.
- Update personal information.
- Add nominees.
- Submit KYC details.
- Add multiple bank accounts.
- Configure investment preferences.
- Complete a multi-step loan application.

A production-ready form must handle much more than input fields. It needs validation, error handling, conditional fields, dynamic fields, API integration, accessibility, performance, and reliable submission.

## **1. Controlled vs Uncontrolled Components**

React supports two common approaches to managing form inputs.

### **A. Controlled components**

A controlled input receives its value from React state. React state is the source of truth.

```jsx
import { useState } from "react";

function LoginForm() {
  const [email, setEmail] = useState("");

  function handleSubmit(event) {
    event.preventDefault();

    console.log(email);
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="email"
        value={email}
        onChange={(event) => setEmail(event.target.value)}
      />

      <button type="submit">Login</button>
    </form>
  );
}
```

**Execution flow:**

1. User types into the input.
2. `onChange` executes.
3. React state updates.
4. React renders with the updated value.
5. Input displays the value from state.

### **B. Uncontrolled components**

An uncontrolled input manages its current value in the DOM. React accesses the value using a ref when needed.

```jsx
import { useRef } from "react";

function LoginForm() {
  const emailRef = useRef(null);

  function handleSubmit(event) {
    event.preventDefault();

    console.log(emailRef.current.value);
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="email"
        ref={emailRef}
        defaultValue=""
      />

      <button type="submit">Login</button>
    </form>
  );
}
```

**Execution flow:**

1. User types into the input.
2. The browser updates the input value.
3. React does not need to update state on every keystroke.
4. React reads the DOM value when required.

### **Controlled vs uncontrolled comparison**

| Feature                 | Controlled                         | Uncontrolled                             |
| ----------------------- | ---------------------------------- | ---------------------------------------- |
| Source of truth         | React state                        | DOM                                      |
| Value prop              | `value`                            | `defaultValue`                           |
| Event handling          | Usually `onChange`                 | Optional                                 |
| Access current value    | State                              | Ref or FormData                          |
| Conditional UI          | Easy                               | Requires reading or synchronizing values |
| Validation while typing | Straightforward                    | Requires additional handling             |
| Re-rendering            | State updates can render component | Input changes alone don't render React   |
| Best use case           | Complex interactive forms          | Simple forms or DOM-managed fields       |

### **When should you use controlled components?**

Use them when:

- You need real-time validation.
- One field controls another field.
- You need conditional form sections.
- You want to display calculated values.
- You need to synchronize input with other UI components.

### **When should you use uncontrolled components?**

Use them when:

- The form is simple.
- You only need values at submission time.
- You want to minimize React state updates.
- You are integrating with native HTML form behavior.

**Important:** Uncontrolled does not mean unmanaged. You can still validate an uncontrolled form, but you need a strategy to read and validate its values.

## **2. Why do enterprise applications use form libraries?**

Imagine a loan application containing:

- 25 input fields.
- 5 dropdowns.
- 3 date pickers.
- 2 file uploads.
- Dynamic nominee fields.
- Conditional employment details.
- Cross-field validation.
- Multi-step navigation.
- API submission.

Managing every input with individual `useState` calls becomes difficult.

A form library helps manage:

- Form values.
- Validation.
- Field errors.
- Touched state.
- Submission state.
- Dynamic fields.
- Reset behavior.
- Field registration.
- Performance.

Popular libraries include:

[Reusable form components using react + react hooks form + yup + typescript - DEV Community](https://images.openai.com/static-rsc-4/LWGYpu9J6deDyrGJOiyi-x5yHOkFt7Sfp4uOFxo1KfgfTwPo7QiV2GogUgdRdI2KFVH_qFoiWwp1_z8e1hkZEXenuI8KHq8kXRC9l9yEj1uVvtPhi-bevGw7_Hye3009Kqc8VoDS06uWajTZ8mzvOx8kGAmoLP6Ieh1scHgqQic?purpose=inline)

**React Hook Form**

Focuses on uncontrolled inputs, refs, subscriptions, and minimizing unnecessary re-renders.

Website: [Official documentation](https://react-hook-form.com/?utm_source=chatgpt.com)

[INSY2S | Dev Factory](https://images.openai.com/static-rsc-4/SiuUYDe6meLUA10qqp0BkenNGUJPx3wBMCbcJ4gvVoH2e9vjpUjATGamPvyk8nCpK2d6bt9PGErmnUEh2HOM_ExdtA73QQLJb4sfpX9TtiTnejtl1xMnFPiNYcRaZQw444a2fqwYPAWyq2LOs2iKNV015WKfnyUOZPro4fWXGzk?purpose=inline)

**Formik**

Provides a structured approach to form values, errors, touched fields, and submission.

Website: [Official documentation](https://formik.org/?utm_source=chatgpt.com)

[Introduction to Zod - DEV Community](https://images.openai.com/static-rsc-4/wRPBIUmhmZsLG1N3mxHsfFvX9gTpnfEvXLiAV4OuN0sXKWXnYME5AaOMySInLy7Vjp2wRfYU68NCVj-y6FI-GnHBapWvgwGvsisKnaNr5yfcH4xpBWY3JC5HJWLftbhyN4jHs3TOfaU3eTHvbS-8I3TkDCp1ipMaYD5w8nxyrXQ?purpose=inline)

**Zod**

Provides schema-based validation and TypeScript type inference.

Website: [Official documentation](https://zod.dev/?utm_source=chatgpt.com)

[Yup: Validating file type and size | by Sagar Shrestha | Webisora | Medium](https://images.openai.com/static-rsc-4/1gTQB0MuAeZ4Z5dj_x1x7ismyiZSgfiiDMZeHBuiV0Mp8dG5VP27vvqKXhPsCbh9hxs8b_2WTzqkSRTZK16O2O1NYAOIlcV7nANxpQ5evl_dJ1VIViyLj7P9_qvQ9Fv-8qeQE2jVQF8-bcd0QnA2An1EPzUcooFdOMfSnRzzqM4?purpose=inline)

**Yup**

Provides declarative schema-based validation, commonly used with Formik.

Website: [Official repository](https://github.com/jquense/yup?utm_source=chatgpt.com)

A useful distinction:

- React Hook Form and Formik manage form state and lifecycle.
- Yup and Zod define validation schemas.
- React Hook Form can integrate with either Yup or Zod through resolvers.

## **3. React Hook Form architecture**

React Hook Form (RHF) is widely used for performant React forms.

Install:

```bash
npm install react-hook-form
```

### **Basic example**

```jsx
import { useForm } from "react-hook-form";

function CustomerForm() {
  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm();

  function onSubmit(data) {
    console.log(data);
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div>
        <label>Name</label>

        <input
          {...register("name", {
            required: "Name is required",
            minLength: {
              value: 3,
              message: "Minimum 3 characters required"
            }
          })}
        />

        {errors.name && (
          <p>{errors.name.message}</p>
        )}
      </div>

      <div>
        <label>Email</label>

        <input
          type="email"
          {...register("email", {
            required: "Email is required"
          })}
        />

        {errors.email && (
          <p>{errors.email.message}</p>
        )}
      </div>

      <button type="submit">Submit</button>
    </form>
  );
}
```

### **Important RHF methods**

| Method           | Purpose                                              |
| ---------------- | ---------------------------------------------------- |
| `useForm()`      | Initializes form management                          |
| `register()`     | Registers an input                                   |
| `handleSubmit()` | Validates and handles submission                     |
| `watch()`        | Watches field values                                 |
| `useWatch()`     | Subscribes to selected field values                  |
| `setValue()`     | Programmatically updates a field                     |
| `getValues()`    | Reads current form values                            |
| `reset()`        | Resets form values and state                         |
| `trigger()`      | Runs validation manually                             |
| `setError()`     | Sets a manual field or form error                    |
| `clearErrors()`  | Clears errors                                        |
| `unregister()`   | Removes a registered field                           |
| `control`        | Connects controlled components through `Controller`  |
| `formState`      | Exposes errors, dirty, touched, and submission state |

### **How does register work?**

```html
<input {...register("email")} />
```

Conceptually, RHF connects the input to its form management system using registration information and event/ref handlers.

The input does not need to be controlled with React state on every keystroke.

### **What is Controller?**

Some third-party UI components do not expose a standard HTML input ref and event API.

Examples:

- Material UI Select.
- React Select.
- Custom date picker.
- Rich text editor.

Use `Controller` to integrate them.

```jsx
import { Controller, useForm } from "react-hook-form";

function CountryForm() {
  const { control, handleSubmit } = useForm({
    defaultValues: {
      country: ""
    }
  });

  return (
    <form onSubmit={handleSubmit(console.log)}>
      <Controller
        name="country"
        control={control}
        render={({ field, fieldState }) => (
          <>
            <select {...field}>
              <option value="">Select country</option>
              <option value="IN">India</option>
              <option value="US">USA</option>
            </select>

            {fieldState.error && (
              <p>{fieldState.error.message}</p>
            )}
          </>
        )}
      />

      <button type="submit">Submit</button>
    </form>
  );
}
```

**Interview point:** Use `register` for compatible native inputs and `Controller` for controlled third-party components.

## **4. Formik architecture**

Formik is a form management library that provides a structured way to handle values, validation, touched state, and submission.

Install:

```bash
npm install formik
```

### **Basic Formik example**

```jsx
import { Formik, Form, Field, ErrorMessage } from "formik";

function CustomerForm() {
  return (
    <Formik
      initialValues={{
        name: "",
        email: ""
      }}
      validate={(values) => {
        const errors = {};

        if (!values.name) {
          errors.name = "Name is required";
        }

        if (!values.email) {
          errors.email = "Email is required";
        }

        return errors;
      }}
      onSubmit={(values, actions) => {
        console.log(values);
        actions.setSubmitting(false);
      }}
    >
      {({ isSubmitting }) => (
        <Form>
          <label>Name</label>
          <Field name="name" />
          <ErrorMessage name="name" component="p" />

          <label>Email</label>
          <Field name="email" type="email" />
          <ErrorMessage name="email" component="p" />

          <button type="submit" disabled={isSubmitting}>
            Submit
          </button>
        </Form>
      )}
    </Formik>
  );
}
```

### **Important Formik properties**

| Property        | Purpose                                             |
| --------------- | --------------------------------------------------- |
| `initialValues` | Initial form values                                 |
| `values`        | Current form values                                 |
| `errors`        | Validation errors                                   |
| `touched`       | Fields visited or blurred                           |
| `handleChange`  | Updates field values                                |
| `handleBlur`    | Updates touched state                               |
| `handleSubmit`  | Handles form submission                             |
| `isSubmitting`  | Indicates submission in progress                    |
| `isValid`       | Indicates whether current values pass validation    |
| `dirty`         | Indicates whether values differ from initial values |
| `setFieldValue` | Updates an individual field                         |
| `setFieldError` | Sets an individual field error                      |
| `resetForm`     | Resets form state                                   |

### **Formik vs React Hook Form**

| Feature                | Formik                                  | React Hook Form                  |
| ---------------------- | --------------------------------------- | -------------------------------- |
| Main approach          | Controlled-style form state             | Uncontrolled-first               |
| Input registration     | `Field` / `useField`                    | `register`                       |
| Custom components      | `Field` / `useField`                    | `Controller`                     |
| Validation             | Custom function or schema               | Built-in rules or resolver       |
| Re-render behavior     | Form state changes can render consumers | Subscription-based field updates |
| Dynamic fields         | `FieldArray`                            | `useFieldArray`                  |
| TypeScript support     | Available                               | Strong TypeScript support        |
| Large form performance | Requires attention to rendering         | Often a good fit for large forms |

Neither library is automatically the right choice for every application. Evaluate complexity, component integrations, existing team knowledge, performance requirements, and maintenance.

## **5. Schema validation: Yup vs Zod**

Schema validation separates validation rules from UI components.

Instead of writing validation conditions in every input, define a schema describing the expected data.

For example, a customer registration form may require:

- Name must contain at least three characters.
- Email must be valid.
- Age must be at least 18.
- Mobile number must be present.

### **A. Yup validation**

Install:

```bash
npm install yup
```

Define a schema:

```js
import * as yup from "yup";

export const customerSchema = yup.object({
  name: yup
    .string()
    .required("Name is required")
    .min(3, "Minimum 3 characters required"),

  email: yup
    .string()
    .email("Enter a valid email")
    .required("Email is required"),

  age: yup
    .number()
    .typeError("Age must be a number")
    .min(18, "You must be at least 18")
    .required("Age is required"),

  mobile: yup
    .string()
    .required("Mobile number is required")
});
```

Formik integration:

```jsx
import { Formik, Form, Field, ErrorMessage } from "formik";
import { customerSchema } from "./customerSchema";

function CustomerForm() {
  return (
    <Formik
      initialValues={{
        name: "",
        email: "",
        age: "",
        mobile: ""
      }}
      validationSchema={customerSchema}
      onSubmit={(values) => {
        console.log(values);
      }}
    >
      <Form>
        <Field name="name" placeholder="Name" />
        <ErrorMessage name="name" component="p" />

        <Field name="email" placeholder="Email" />
        <ErrorMessage name="email" component="p" />

        <Field name="age" type="number" placeholder="Age" />
        <ErrorMessage name="age" component="p" />

        <Field name="mobile" placeholder="Mobile" />
        <ErrorMessage name="mobile" component="p" />

        <button type="submit">Register</button>
      </Form>
    </Formik>
  );
}
```

### **B. Zod validation**

Install:

```bash
npm install zod
```

Define a schema:

```js
import { z } from "zod";

export const customerSchema = z.object({
  name: z
    .string()
    .min(3, "Minimum 3 characters required"),

  email: z
    .string()
    .email("Enter a valid email"),

  age: z
    .number()
    .min(18, "You must be at least 18"),

  mobile: z
    .string()
    .min(1, "Mobile number is required")
});
```

Zod can infer the TypeScript type from the schema:

```ts
export type CustomerFormData =
  z.infer<typeof customerSchema>;
```

This means the schema and TypeScript type can stay aligned without maintaining separate definitions.

### **React Hook Form with Zod**

Install the resolver:

```bash
npm install @hookform/resolvers
```

Implementation:

```tsx
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

const customerSchema = z.object({
  name: z.string().min(3, "Name is too short"),

  email: z.string().email("Invalid email"),

  age: z.number().min(18, "Minimum age is 18")
});

type CustomerFormData = z.infer<typeof customerSchema>;

function CustomerForm() {
  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm<CustomerFormData>({
    resolver: zodResolver(customerSchema),

    defaultValues: {
      name: "",
      email: "",
      age: 18
    }
  });

  function onSubmit(data: CustomerFormData) {
    console.log(data);
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <input {...register("name")} />
      {errors.name && <p>{errors.name.message}</p>}

      <input {...register("email")} />
      {errors.email && <p>{errors.email.message}</p>}

      <input
        type="number"
        {...register("age", { valueAsNumber: true })}
      />
      {errors.age && <p>{errors.age.message}</p>}

      <button type="submit">Submit</button>
    </form>
  );
}
```

Notice `valueAsNumber: true`. HTML input values are normally strings, even for `type="number"`. This converts the registered value to a number before validation.

### **Yup vs Zod**

| Feature                     | Yup                                             | Zod                                       |
| --------------------------- | ----------------------------------------------- | ----------------------------------------- |
| Validation schemas          | Yes                                             | Yes                                       |
| TypeScript support          | Yes                                             | Type inference from schema                |
| Type inference              | Available, but often requires additional typing | Built in with `z.infer`                   |
| Transformations             | Yes                                             | Yes                                       |
| Async validation            | Yes                                             | Yes                                       |
| React Hook Form integration | Resolver                                        | Resolver                                  |
| Formik integration          | Common and direct                               | Requires custom integration or an adapter |
| Main strength               | Mature validation ecosystem                     | TypeScript-first schema validation        |

**Recommendation:** For a new TypeScript React application, Zod is a strong choice when you want validation schemas and inferred types. Yup remains a reasonable choice, especially in established Formik applications.

Remember that client-side validation improves user experience. The backend must independently validate all submitted data.

## **6. Validation strategies in React forms**

Validation is not just about checking whether a field is empty.

Enterprise forms usually need multiple validation strategies.

### **A. Required-field validation**

```js
const schema = z.object({
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required")
});
```

### **B. Length validation**

```js
const schema = z.object({
  password: z
    .string()
    .min(8, "Minimum 8 characters required")
    .max(64, "Maximum 64 characters allowed")
});
```

### **C. Pattern validation**

```js
const schema = z.object({
  mobile: z
    .string()
    .regex(/^[0-9]{10}$/, "Enter a valid 10-digit number")
});
```

For international applications, don't assume every phone number has ten digits. Use country-aware phone validation.

### **D. Cross-field validation**

Scenario: Confirm password must match password.

```js
const passwordSchema = z
  .object({
    password: z.string().min(8),

    confirmPassword: z.string()
  })
  .refine(
    (data) => data.password === data.confirmPassword,
    {
      message: "Passwords do not match",
      path: ["confirmPassword"]
    }
  );
```

### **E. Conditional validation**

Scenario: If employment type is `SALARIED`, employer name is required. If employment type is `SELF_EMPLOYED`, business name is required.

```js
import { z } from "zod";

const employmentSchema = z
  .object({
    employmentType: z.enum([
      "SALARIED",
      "SELF_EMPLOYED"
    ]),

    employerName: z.string().optional(),

    businessName: z.string().optional()
  })
  .superRefine((data, ctx) => {
    if (
      data.employmentType === "SALARIED" &&
      !data.employerName?.trim()
    ) {
      ctx.addIssue({
        code: "custom",
        path: ["employerName"],
        message: "Employer name is required"
      });
    }

    if (
      data.employmentType === "SELF_EMPLOYED" &&
      !data.businessName?.trim()
    ) {
      ctx.addIssue({
        code: "custom",
        path: ["businessName"],
        message: "Business name is required"
      });
    }
  });
```

### **F. Async validation**

Scenario: Check whether a username is already registered.

```js
async function checkUsername(username) {
  const response = await fetch(
    `/api/users/check-username?username=${encodeURIComponent(username)}`
  );

  if (!response.ok) {
    throw new Error("Unable to validate username");
  }

  const result = await response.json();

  return result.available;
}
```

Async validation should be debounced where appropriate. Also handle request cancellation or stale results so an older validation response cannot overwrite a newer one.

Do not rely on a username availability check as the final authority: the backend must enforce uniqueness when the user submits.

### **G. Validation timing**

| Strategy    | When validation runs                 | Use case                              |
| ----------- | ------------------------------------ | ------------------------------------- |
| `onSubmit`  | When form is submitted               | Long forms with minimal interruptions |
| `onBlur`    | When user leaves a field             | Field-level validation                |
| `onChange`  | While user changes input             | Immediate feedback                    |
| `onTouched` | After field has been interacted with | Balanced feedback                     |
| Manual      | When application calls validation    | Multi-step or dependent workflows     |

React Hook Form configuration:

```js
const methods = useForm({
  mode: "onBlur",
  reValidateMode: "onChange"
});
```

With this configuration, validation normally runs on blur initially and revalidates on change after submission.

### **Validation best practices**

- Show clear and actionable error messages.
- Do not show every error before the user interacts with the form.
- Validate important business rules on the backend.
- Avoid expensive async validation on every keystroke.
- Focus the first invalid field after submission where practical.
- Use accessible labels and associate errors with inputs.
- Keep validation rules consistent between frontend and backend where possible.

## **7. Dynamic forms**

Dynamic forms change their fields based on user selections or backend configuration.

### **Real-world example: Insurance application**

Suppose the user selects an insurance type.

- Life insurance: nominee and beneficiary details.
- Health insurance: medical history and family members.
- Vehicle insurance: vehicle registration and vehicle details.

The displayed fields change based on the selected insurance type.

### **Example using React Hook Form**

```jsx
import { useForm } from "react-hook-form";

function InsuranceForm() {
  const {
    register,
    handleSubmit,
    watch
  } = useForm({
    defaultValues: {
      insuranceType: "",
      nomineeName: "",
      medicalHistory: "",
      vehicleNumber: ""
    }
  });

  const insuranceType = watch("insuranceType");

  function onSubmit(data) {
    console.log(data);
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <label>Insurance Type</label>

      <select {...register("insuranceType")}>
        <option value="">Select type</option>
        <option value="LIFE">Life Insurance</option>
        <option value="HEALTH">Health Insurance</option>
        <option value="VEHICLE">Vehicle Insurance</option>
      </select>

      {insuranceType === "LIFE" && (
        <input
          {...register("nomineeName")}
          placeholder="Nominee name"
        />
      )}

      {insuranceType === "HEALTH" && (
        <textarea
          {...register("medicalHistory")}
          placeholder="Medical history"
        />
      )}

      {insuranceType === "VEHICLE" && (
        <input
          {...register("vehicleNumber")}
          placeholder="Vehicle number"
        />
      )}

      <button type="submit">Submit</button>
    </form>
  );
}
```

### **Important: What happens to hidden field values?**

By default, React Hook Form retains values of unmounted fields unless configured otherwise.

If you want hidden fields to be removed when unmounted:

```js
const methods = useForm({
  shouldUnregister: true
});
```

Choose deliberately:

- Retain values when users may switch between sections and return.
- Unregister values when hidden fields should not be submitted.

Also ensure the validation schema agrees with the chosen behavior. A schema that requires a hidden field can prevent submission even when the field is not visible.

## **8. Field arrays: Adding and removing multiple fields**

Field arrays are useful when users can add multiple records.

Examples:

- Multiple nominees.
- Multiple family members.
- Multiple bank accounts.
- Multiple employment records.
- Multiple insurance policies.
- Multiple addresses.

React Hook Form provides `useFieldArray`.

### **Example: Multiple nominees**

```jsx
import {
  useForm,
  useFieldArray
} from "react-hook-form";

function NomineeForm() {
  const {
    control,
    register,
    handleSubmit
  } = useForm({
    defaultValues: {
      nominees: [
        {
          name: "",
          relationship: "",
          percentage: 0
        }
      ]
    }
  });

  const {
    fields,
    append,
    remove
  } = useFieldArray({
    control,
    name: "nominees"
  });

  function onSubmit(data) {
    console.log(data);
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      {fields.map((field, index) => (
        <div key={field.id}>
          <h3>Nominee {index + 1}</h3>

          <input
            {...register(`nominees.${index}.name`)}
            placeholder="Name"
          />

          <input
            {...register(`nominees.${index}.relationship`)}
            placeholder="Relationship"
          />

          <input
            type="number"
            {...register(`nominees.${index}.percentage`, {
              valueAsNumber: true
            })}
          />

          <button
            type="button"
            onClick={() => remove(index)}
          >
            Remove
          </button>
        </div>
      ))}

      <button
        type="button"
        onClick={() =>
          append({
            name: "",
            relationship: "",
            percentage: 0
          })
        }
      >
        Add Nominee
      </button>

      <button type="submit">Submit</button>
    </form>
  );
}
```

### **Important: Why use **`field.id`** as the React key?**

```html
{fields.map((field, index) => (
  <div key={field.id}>
    ...
  </div>
))}
```

React Hook Form generates a stable identifier for each field-array item.

Using the array index as the React key can cause incorrect component identity when items are inserted, deleted, or reordered.

### **Business validation: Nominee percentages**

Suppose a customer adds three nominees:

| Nominee   | Percentage |
| --------- | ---------- |
| A         | 40%        |
| B         | 30%        |
| C         | 30%        |
| **Total** | **100%**   |

The total allocation must be exactly 100%.

```js
import { z } from "zod";

const nomineeSchema = z
  .object({
    nominees: z
      .array(
        z.object({
          name: z.string().min(1),
          relationship: z.string().min(1),
          percentage: z.number().min(0).max(100)
        })
      )
      .min(1)
  })
  .superRefine((data, ctx) => {
    const total = data.nominees.reduce(
      (sum, nominee) => sum + nominee.percentage,
      0
    );

    if (total !== 100) {
      ctx.addIssue({
        code: "custom",
        path: ["nominees"],
        message: `Nominee percentages must total 100%. Current total: ${total}%`
      });
    }
  });
```

For financial percentages that allow decimal values, define an explicit precision and rounding policy rather than relying on unrestricted floating-point equality.

## **9. Dependent dropdowns**

A dependent dropdown is a dropdown whose options depend on another field's selected value.

### **Real-world example: Country → State → City**

```text
Country
  ├── India
  │     ├── Maharashtra
  │     │       ├── Pune
  │     │       └── Mumbai
  │     └── Karnataka
  │             └── Bengaluru
  │
  └── USA
        ├── California
        └── Texas
```

When the country changes, the state and city selections must be reset or revalidated.

### **Example using React Hook Form**

```jsx
import { useEffect } from "react";
import { useForm, useWatch } from "react-hook-form";

const statesByCountry = {
  India: ["Maharashtra", "Karnataka"],
  USA: ["California", "Texas"]
};

const citiesByState = {
  Maharashtra: ["Pune", "Mumbai"],
  Karnataka: ["Bengaluru", "Mysuru"],
  California: ["Los Angeles", "San Francisco"],
  Texas: ["Austin", "Dallas"]
};

function AddressForm() {
  const {
    register,
    control,
    setValue,
    handleSubmit
  } = useForm({
    defaultValues: {
      country: "",
      state: "",
      city: ""
    }
  });

  const country = useWatch({
    control,
    name: "country"
  });

  const state = useWatch({
    control,
    name: "state"
  });

  const states = statesByCountry[country] || [];
  const cities = citiesByState[state] || [];

  useEffect(() => {
    setValue("state", "");
    setValue("city", "");
  }, [country, setValue]);

  useEffect(() => {
    setValue("city", "");
  }, [state, setValue]);

  function onSubmit(data) {
    console.log(data);
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <label>Country</label>

      <select {...register("country")}>
        <option value="">Select country</option>
        <option value="India">India</option>
        <option value="USA">USA</option>
      </select>

      <label>State</label>

      <select
        {...register("state")}
        disabled={!country}
      >
        <option value="">Select state</option>

        {states.map((item) => (
          <option key={item} value={item}>
            {item}
          </option>
        ))}
      </select>

      <label>City</label>

      <select
        {...register("city")}
        disabled={!state}
      >
        <option value="">Select city</option>

        {cities.map((item) => (
          <option key={item} value={item}>
            {item}
          </option>
        ))}
      </select>

      <button type="submit">Submit</button>
    </form>
  );
}
```

### **Enterprise considerations**

In a real application, country, state, and city options may come from backend APIs.

A good implementation should:

1. Fetch states when the country changes.
2. Cancel or ignore outdated state requests.
3. Clear the selected state and city when the country changes.
4. Fetch cities when the state changes.
5. Clear the city when the state changes.
6. Show loading and error states.
7. Validate selected IDs on the backend.

For large dropdown datasets, use server-side search or autocomplete instead of loading thousands of options into the browser.

**Interview question:** Why should we reset dependent dropdowns?

Because a previously selected value may no longer belong to the new parent selection. Keeping it can produce invalid form data.

## **10. Multi-step forms and wizard architecture**

Multi-step forms divide a large form into smaller sections.

### **Real-world example: Loan application**

**Loan application workflow**

1. **Personal details**

   Name, date of birth, mobile, email
2. **Employment details**

   Employment type, employer, income
3. **Financial details**

   Existing loans, monthly expenses, assets
4. **Documents**

   Identity proof, address proof, income proof
5. **Review and submit**

   Verify details and submit application

### **Architecture**

A multi-step form should maintain a single logical form state even when the user moves between steps.

Common requirements:

- Validate only the current step before proceeding.
- Preserve values when navigating backward.
- Prevent submission when required steps are incomplete.
- Support save and resume.
- Display progress.
- Validate all data again before final submission.

### **Example: React Hook Form with steps**

```jsx
import { useState } from "react";
import { useForm } from "react-hook-form";

const steps = [
  ["name", "email"],
  ["employmentType", "monthlyIncome"],
  ["loanAmount"]
];

function LoanApplication() {
  const [step, setStep] = useState(0);

  const {
    register,
    handleSubmit,
    trigger,
    getValues,
    formState: { errors }
  } = useForm({
    shouldUnregister: false,

    defaultValues: {
      name: "",
      email: "",
      employmentType: "",
      monthlyIncome: "",
      loanAmount: ""
    },

    mode: "onTouched"
  });

  async function nextStep() {
    const isValid = await trigger(steps[step]);

    if (isValid) {
      setStep((current) => current + 1);
    }
  }

  function previousStep() {
    setStep((current) => Math.max(current - 1, 0));
  }

  async function onSubmit(data) {
    console.log("Final application:", data);
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <p>Step {step + 1} of {steps.length}</p>

      {step === 0 && (
        <section>
          <h2>Personal Details</h2>

          <input
            placeholder="Name"
            {...register("name", {
              required: "Name is required"
            })}
          />

          {errors.name && <p>{errors.name.message}</p>}

          <input
            type="email"
            placeholder="Email"
            {...register("email", {
              required: "Email is required"
            })}
          />

          {errors.email && <p>{errors.email.message}</p>}
        </section>
      )}

      {step === 1 && (
        <section>
          <h2>Employment Details</h2>

          <select
            {...register("employmentType", {
              required: "Select employment type"
            })}
          >
            <option value="">Select type</option>
            <option value="SALARIED">Salaried</option>
            <option value="SELF_EMPLOYED">Self-employed</option>
          </select>

          <input
            type="number"
            placeholder="Monthly income"
            {...register("monthlyIncome", {
              required: "Monthly income is required",
              valueAsNumber: true,
              min: {
                value: 1,
                message: "Income must be greater than zero"
              }
            })}
          />
        </section>
      )}

      {step === 2 && (
        <section>
          <h2>Loan Details</h2>

          <input
            type="number"
            placeholder="Loan amount"
            {...register("loanAmount", {
              required: "Loan amount is required",
              valueAsNumber: true,
              min: {
                value: 1,
                message: "Enter a valid amount"
              }
            })}
          />

          <pre>
            {JSON.stringify(getValues(), null, 2)}
          </pre>
        </section>
      )}

      <div>
        {step > 0 && (
          <button type="button" onClick={previousStep}>
            Back
          </button>
        )}

        {step < steps.length - 1 ? (
          <button type="button" onClick={nextStep}>
            Next
          </button>
        ) : (
          <button type="submit">Submit Application</button>
        )}
      </div>
    </form>
  );
}
```

This is a simplified example using field-level rules. In a production multi-step form, use a shared schema with step-specific validation, and run full validation before final submission.

### **Why use **`shouldUnregister: false`**?**

When a step is hidden and its fields unmount, RHF can retain their values.

This is useful because the user may navigate backward without losing previously entered data.

### **Save and resume**

For a long-running loan or insurance application, consider a draft workflow:

```text
User enters form data
       |
       v
Save draft API
       |
       v
Backend stores application draft
       |
       v
User leaves application
       |
       v
User returns later
       |
       v
Load draft API
       |
       v
Reset form with saved values
```

Example:

```js
const { reset } = useForm();

async function loadDraft(applicationId) {
  const response = await httpClient.get(
    `/applications/${applicationId}/draft`
  );

  reset(response.data);
}
```

Sensitive form data should be stored and transmitted according to the application's security, privacy, and retention requirements. Avoid persisting sensitive information in localStorage without a specific security review.

## **11. Enterprise form performance optimization**

Large forms can become slow when every input update causes expensive rendering or validation.

### **A. Avoid unnecessary component re-renders**

With ordinary controlled inputs:

```text
const [formData, setFormData] = useState({
  name: "",
  email: "",
  mobile: ""
});
```

Updating one field updates the parent component's state. That parent may render again, causing its child components to render too.

This is not necessarily a problem for small forms, but can become expensive for large forms.

React Hook Form can reduce this work through its subscription-based approach.

### **B. Use useWatch instead of watching the entire form**

Avoid subscribing to every field when you only need one value.

Broad subscription:

```js
const allValues = watch();
```

Targeted subscription:

```js
const employmentType = useWatch({
  control,
  name: "employmentType"
});
```

The second approach limits the component's subscription to the field it needs.

### **C. Isolate form sections**

```js
function EmploymentSection({ control, register }) {
  const employmentType = useWatch({
    control,
    name: "employmentType"
  });

  return (
    <section>
      <select {...register("employmentType")}>
        <option value="SALARIED">Salaried</option>
        <option value="SELF_EMPLOYED">Self-employed</option>
      </select>

      {employmentType === "SALARIED" && (
        <input {...register("employerName")} />
      )}
    </section>
  );
}
```

A section-specific subscription can prevent unrelated form sections from rendering because of changes they do not use.

### **D. Avoid unnecessary validation**

For expensive validation:

- Avoid validating an entire large schema on every keystroke.
- Use blur or submit validation where appropriate.
- Use targeted field validation when possible.
- Debounce remote validation.
- Avoid duplicate API calls.

### **E. Use memoization carefully**

```js
import React from "react";

const FormField = React.memo(function FormField({
  label,
  error,
  registration
}) {
  return (
    <div>
      <label>{label}</label>
      <input {...registration} />
      {error && <p>{error}</p>}
    </div>
  );
});
```

`React.memo` can help when a component frequently receives unchanged props. But if objects or functions are recreated on every render, shallow comparison may not prevent rendering.

Do not add `useMemo`, `useCallback`, and `React.memo` everywhere without measuring the actual problem.

### **F. Virtualize large field lists**

Suppose an enterprise form displays hundreds of records.

Rendering every row can become expensive.

Libraries such as `react-window` can virtualize large lists, rendering only the visible items.

For complex editable virtualized forms, pay attention to field registration, focus, row identity, and preservation of values when rows unmount.

### **G. Lazy-load complex form sections**

If the document-upload section is only needed in the final step, load it separately.

```jsx
import { lazy, Suspense } from "react";

const DocumentUpload = lazy(
  () => import("./DocumentUpload")
);

function DocumentStep() {
  return (
    <Suspense fallback={<p>Loading documents...</p>}>
      <DocumentUpload />
    </Suspense>
  );
}
```

### **Performance checklist**

| Problem                    | Optimization                            |
| -------------------------- | --------------------------------------- |
| Whole form re-renders      | Isolate sections and subscriptions      |
| Expensive validation       | Validate at suitable times              |
| Too many API calls         | Debounce and cache                      |
| Large field arrays         | Virtualization where appropriate        |
| Complex custom controls    | Use controlled adapters carefully       |
| Expensive child components | Profile and selectively memoize         |
| Large form bundle          | Lazy-load less frequently used sections |
| Repeated dropdown options  | Cache reference data                    |
| Slow remote validation     | Debounce and cancel stale requests      |

## **12. File upload architecture**

File uploads are common in KYC, insurance, and loan applications.

Example: A customer uploads identity and address documents.

### **Basic file upload**

```jsx
import { useState } from "react";

function DocumentUpload() {
  const [file, setFile] = useState(null);

  async function handleSubmit(event) {
    event.preventDefault();

    if (!file) return;

    const formData = new FormData();

    formData.append("document", file);

    await httpClient.post("/documents/upload", formData);
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="file"
        accept=".pdf,.jpg,.jpeg,.png"
        onChange={(event) => {
          setFile(event.target.files?.[0] || null);
        }}
      />

      <button type="submit">Upload</button>
    </form>
  );
}
```

For browser FormData uploads, don't manually set the multipart `Content-Type` header in typical browser Axios usage. The browser needs to supply the boundary.

### **Important upload validations**

- File size.
- File extension.
- Actual file content and MIME type.
- Allowed file types.
- Upload progress.
- Duplicate document detection.
- Server-side malware scanning.
- Secure storage.
- Authorization for document access.

The HTML `accept` attribute is only a file-picker hint, not a security control.

## **13. Form state vs application state**

A common architecture mistake is putting every form value into Redux or Context.

Form state and application state have different responsibilities.

| State type          | Examples                             | Recommended approach                                        |
| ------------------- | ------------------------------------ | ----------------------------------------------------------- |
| Local form state    | Name, email, address                 | React Hook Form / Formik                                    |
| UI state            | Modal open, active tab               | useState / useReducer                                       |
| Shared client state | User preferences, selected workspace | Context / Redux Toolkit / Zustand                           |
| Server state        | Customer profile, account data       | TanStack Query / RTK Query                                  |
| URL state           | Search filter, pagination            | Router/search params                                        |
| Draft form state    | Long application draft               | Backend persistence or carefully designed local persistence |

**Recommended principle:** Keep field-level state inside the form library. Share only the data that genuinely needs to be shared outside the form.

For example, a loan application may use React Hook Form for its fields and TanStack Query for loading reference data such as employment types, countries, and loan products.

## **14. Complete enterprise form architecture**

A scalable form architecture separates form management, validation, UI components, and API communication.

## **Enterprise React form architecture**

**Form Page**

Loan Application / KYC / Insurance Application

**Form Components**

Input, Select, DatePicker, FileUpload, FieldArray

**Form State**

React Hook Form / Formik

**Validation**

Zod / Yup

**Application / Feature Service**

Transform, validate and prepare submission data

**API Integration Layer**

Axios / Fetch, authentication, error handling

**Backend**

Authoritative validation, business rules and persistence

### **Suggested folder structure**

```text
src/
├── components/
│   └── forms/
│       ├── TextInput.jsx
│       ├── SelectInput.jsx
│       ├── DatePicker.jsx
│       ├── FileUpload.jsx
│       └── FormError.jsx
│
├── features/
│   └── loanApplication/
│       ├── components/
│       │   ├── PersonalDetails.jsx
│       │   ├── EmploymentDetails.jsx
│       │   ├── FinancialDetails.jsx
│       │   └── DocumentUpload.jsx
│       │
│       ├── hooks/
│       │   └── useLoanApplication.js
│       │
│       ├── schemas/
│       │   └── loanApplicationSchema.ts
│       │
│       ├── services/
│       │   └── loanApplicationService.js
│       │
│       ├── types/
│       │   └── loanApplication.ts
│       │
│       └── pages/
│           └── LoanApplicationPage.jsx
│
└── api/
    └── httpClient.js
```

## **15. Senior React developer interview questions**

| Interview question                              | Key answer                                                                                                                |
| ----------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| Controlled vs uncontrolled components?          | Controlled inputs use React state; uncontrolled inputs keep their current value in the DOM.                               |
| Why use React Hook Form?                        | It provides form registration, validation, subscriptions, and efficient form-state management.                            |
| What is `register()`?                           | Connects an input to React Hook Form.                                                                                     |
| What is `Controller`?                           | Integrates controlled third-party components with RHF.                                                                    |
| What is Formik?                                 | A library for managing form values, errors, touched state, and submission.                                                |
| Yup vs Zod?                                     | Both provide schema validation; Zod has convenient TypeScript type inference.                                             |
| What is `useFieldArray`?                        | Manages dynamically added, removed, or reordered fields.                                                                  |
| What is `useWatch`?                             | Subscribes to selected form values.                                                                                       |
| How do you implement dependent dropdowns?       | Watch parent values, fetch dependent options, and reset invalid child selections.                                         |
| How do you implement conditional fields?        | Render fields based on selected values and configure unregistration deliberately.                                         |
| How do you implement multi-step forms?          | Maintain shared form state, validate the current step, preserve values, and validate the complete form before submission. |
| How do you prevent unnecessary form re-renders? | Use targeted subscriptions, isolate sections, and profile before memoizing.                                               |
| How do you validate passwords?                  | Use field-level and cross-field schema validation.                                                                        |
| How do you handle async validation?             | Debounce, cancel stale requests, and validate authoritatively on the backend.                                             |
| How do you handle large field arrays?           | Use stable keys, targeted subscriptions, and virtualization where necessary.                                              |
| Where should form state live?                   | Inside the form library unless other application areas genuinely need it.                                                 |

## **16. Real-world scenario-based interview questions**

These are particularly useful for senior-level interviews.

**Scenario 1: A customer changes the country, but the previously selected state and city remain in the form. How would you fix it?**

Answer: Watch the country field, reset the state and city when it changes, fetch the new states, and validate the selected values against the current options.

**Scenario 2: A form has 100 fields and typing into one field causes the entire page to render. How would you optimize it?**

Answer: Identify broad subscriptions and state ownership, isolate form sections, use targeted `useWatch` subscriptions, and profile before applying memoization.

**Scenario 3: A user adds five nominees and the form must ensure the allocation totals 100%.**

Answer: Use `useFieldArray` and a schema-level cross-field validation rule. Also enforce the allocation rule on the backend.

**Scenario 4: A user moves from step 3 back to step 1. Previously entered data must remain available.**

Answer: Maintain one shared form instance across steps and configure field unregistration appropriately.

**Scenario 5: The backend returns validation errors after submitting the form. How do you display them?**

Answer: Map backend field errors to form fields using `setError()` in React Hook Form or `setFieldError()` in Formik. Display non-field errors separately.

Example:

```js
try {
  await loanService.submit(values);
} catch (error) {
  if (error.status === 422 && error.details) {
    Object.entries(error.details).forEach(
      ([field, message]) => {
        setError(field, {
          type: "server",
          message: String(message)
        });
      }
    );
  } else {
    setError("root.server", {
      type: "server",
      message: "Unable to submit application"
    });
  }
}
```

**Scenario 6: The user clicks Submit multiple times. How would you prevent duplicate submissions?**

Answer:

- Disable the submit button while submission is in progress.
- Prevent duplicate client-side submission.
- Use backend-supported idempotency for operations that must not execute twice.
- Do not depend on frontend button disabling as the only protection.

**Scenario 7: A form needs to support different customer types, and each type has different fields and validation rules.**

Answer: Use a configuration-driven form or conditional feature sections, with schemas selected according to customer type. Keep the backend as the final authority for business rules.

## **17. Final revision checklist**

**Form architecture preparation**

0/15

Controlled vs uncontrolled components

React Hook Form and register()

Controller and third-party components

Formik architecture

Yup and Zod validation

Cross-field and conditional validation

Async validation

Dynamic forms

useFieldArray

Dependent dropdowns

Multi-step forms and save/resume

File uploads

Form performance optimization

Server-side validation and API errors

Enterprise form architecture

Reset checklist

## **18. My recommendation for an enterprise React application**

For a new TypeScript-based enterprise application, I would generally consider:

| Requirement                  | Recommended technology               |
| ---------------------------- | ------------------------------------ |
| Form state                   | React Hook Form                      |
| Schema validation            | Zod                                  |
| Server data                  | TanStack Query                       |
| API requests                 | Axios or Fetch                       |
| Shared UI components         | Reusable form component library      |
| Complex multi-step workflows | RHF with shared form state           |
| Dynamic fields               | `useFieldArray`                      |
| Testing                      | Vitest + React Testing Library + MSW |

The most important architectural principle is to separate **form state, validation rules, reusable UI components, and backend communication**.

This makes forms easier to test, maintain, extend, and reuse across enterprise applications.

**Next recommended topic:** React Error Handling Architecture — Error Boundaries, try/catch, API error handling, global error handling, Suspense, fallback UI, logging, monitoring, and production error recovery.

