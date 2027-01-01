# Architecture Overview

Building a scalable multi-step wizard form requires decoupling each step's validation schema while maintaining a single, unified form state across navigation steps.

By combining **React Hook Form**, **Zod**, and **TypeScript**, you can validate fields dynamically per step and preserve input data when users navigate backward and forward.

---

## Architecture Overview

1. **Step-by-Step Zod Schemas:** Define individual schemas per step, then merge them into a single master schema using `.merge()`.
2. **Unified State in Parent:** The parent component manages the current step counter (`step`) and holds the cumulative form values.
3. **`trigger()` Validation:** Before advancing to the next step, call React Hook Form's `trigger(['field1', 'field2'])` to validate only the fields relevant to the current step.
4. **Persistent Form Instance:** Keep `<form>` mounted in the parent so moving backward or forward never resets state or forces unmounting.

---

## 1. Define Step-by-Step Schemas (`schema.ts`)

```typescript
import { z } from "zod";

// Step 1: Personal Info
export const stepOneSchema = z.object({
  fullName: z.string().min(2, "Full name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
});

// Step 2: Account Security
export const stepTwoSchema = z
  .object({
    password: z
      .string()
      .min(8, "Password must be at least 8 characters")
      .regex(/[A-Z]/, "Must contain at least one uppercase letter")
      .regex(/[0-9]/, "Must contain at least one number"),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

// Step 3: Profile Configuration
export const stepThreeSchema = z.object({
  role: z.enum(["developer", "designer", "manager"], {
    errorMap: () => ({ message: "Please select a role" }),
  }),
  bio: z.string().max(200, "Bio cannot exceed 200 characters").optional(),
  notifications: z.boolean().default(true),
});

// Combined Master Schema & Types
export const wizardSchema = stepOneSchema
  .merge(z.object({ password: z.string(), confirmPassword: z.string() }))
  .merge(stepThreeSchema);

export type WizardFormData = z.infer<typeof stepOneSchema> &
  z.infer<typeof stepTwoSchema> &
  z.infer<typeof stepThreeSchema>;
```

---

## 2. Define Step Field Keys for Validation Triggers (`constants.ts`)

Explicitly list which form keys belong to each step so `trigger()` validates only active fields.

```typescript
import { WizardFormData } from "./schema";

export const STEP_FIELDS: Record<number, (keyof WizardFormData)[]> = {
  1: ["fullName", "email"],
  2: ["password", "confirmPassword"],
  3: ["role", "bio", "notifications"],
};

export const TOTAL_STEPS = 3;
```

---

## 3. Implement Sub-Step Components

Each step component receives `register`, `errors`, and `control` directly from the parent form context.

```js
// components/StepOne.tsx
import React from 'react';
import { UseFormRegister, FieldErrors } from 'react-hook-form';
import { WizardFormData } from '../schema';

interface StepProps {
  register: UseFormRegister<WizardFormData>;
  errors: FieldErrors<WizardFormData>;
}

export function StepOne({ register, errors }: StepProps) {
  return (
    <div>
      <h3 style={{ marginBottom: '16px' }}>Step 1: Personal Details</h3>
      <div style={{ marginBottom: '12px' }}>
        <label style={{ display: 'block', fontWeight: 600 }}>Full Name</label>
        <input
          type="text"
          {...register('fullName')}
          style={{ width: '100%', padding: '8px', marginTop: '4px' }}
        />
        {errors.fullName && (
          <p style={{ color: '#dc2626', fontSize: '12px', margin: '4px 0 0' }}>
            {errors.fullName.message}
          </p>
        )}
      </div>

      <div style={{ marginBottom: '12px' }}>
        <label style={{ display: 'block', fontWeight: 600 }}>Email Address</label>
        <input
          type="email"
          {...register('email')}
          style={{ width: '100%', padding: '8px', marginTop: '4px' }}
        />
        {errors.email && (
          <p style={{ color: '#dc2626', fontSize: '12px', margin: '4px 0 0' }}>
            {errors.email.message}
          </p>
        )}
      </div>
    </div>
  );
}

```

```js
// components/StepTwo.tsx
import React from 'react';
import { UseFormRegister, FieldErrors } from 'react-hook-form';
import { WizardFormData } from '../schema';

export function StepTwo({ register, errors }: StepProps) {
  return (
    <div>
      <h3 style={{ marginBottom: '16px' }}>Step 2: Security Credentials</h3>
      <div style={{ marginBottom: '12px' }}>
        <label style={{ display: 'block', fontWeight: 600 }}>Password</label>
        <input
          type="password"
          {...register('password')}
          style={{ width: '100%', padding: '8px', marginTop: '4px' }}
        />
        {errors.password && (
          <p style={{ color: '#dc2626', fontSize: '12px', margin: '4px 0 0' }}>
            {errors.password.message}
          </p>
        )}
      </div>

      <div style={{ marginBottom: '12px' }}>
        <label style={{ display: 'block', fontWeight: 600 }}>Confirm Password</label>
        <input
          type="password"
          {...register('confirmPassword')}
          style={{ width: '100%', padding: '8px', marginTop: '4px' }}
        />
        {errors.confirmPassword && (
          <p style={{ color: '#dc2626', fontSize: '12px', margin: '4px 0 0' }}>
            {errors.confirmPassword.message}
          </p>
        )}
      </div>
    </div>
  );
}

```

```js
// components/StepThree.tsx
import React from 'react';
import { UseFormRegister, FieldErrors } from 'react-hook-form';
import { WizardFormData } from '../schema';

export function StepThree({ register, errors }: StepProps) {
  return (
    <div>
      <h3 style={{ marginBottom: '16px' }}>Step 3: Preferences</h3>
      <div style={{ marginBottom: '12px' }}>
        <label style={{ display: 'block', fontWeight: 600 }}>Role</label>
        <select {...register('role')} style={{ width: '100%', padding: '8px', marginTop: '4px' }}>
          <option value="developer">Developer</option>
          <option value="designer">Designer</option>
          <option value="manager">Product Manager</option>
        </select>
        {errors.role && (
          <p style={{ color: '#dc2626', fontSize: '12px', margin: '4px 0 0' }}>
            {errors.role.message}
          </p>
        )}
      </div>

      <div style={{ marginBottom: '12px' }}>
        <label style={{ display: 'block', fontWeight: 600 }}>Bio (Optional)</label>
        <textarea
          {...register('bio')}
          rows={3}
          style={{ width: '100%', padding: '8px', marginTop: '4px' }}
        />
        {errors.bio && (
          <p style={{ color: '#dc2626', fontSize: '12px', margin: '4px 0 0' }}>
            {errors.bio.message}
          </p>
        )}
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        <input type="checkbox" id="notifications" {...register('notifications')} />
        <label htmlFor="notifications">Receive email notifications</label>
      </div>
    </div>
  );
}

```

---

## 4. Main Wizard Container (`MultiStepWizard.tsx`)

The main container initializes `useForm` once, renders step indicators, and handles step navigation with target validation.

```js
import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { stepOneSchema, stepTwoSchema, stepThreeSchema, WizardFormData } from './schema';
import { STEP_FIELDS, TOTAL_STEPS } from './constants';
import { StepOne } from './StepOne';
import { StepTwo } from './StepTwo';
import { StepThree } from './StepThree';

// Select resolver dynamically depending on active step
const STEP_SCHEMAS = {
  1: stepOneSchema,
  2: stepTwoSchema,
  3: stepThreeSchema,
};

export function MultiStepWizard() {
  const [currentStep, setCurrentStep] = useState(1);

  // Initialize unified form instance
  const {
    register,
    handleSubmit,
    trigger,
    formState: { errors, isSubmitting },
  } = useForm<WizardFormData>({
    mode: 'onChange',
    defaultValues: {
      fullName: '',
      email: '',
      password: '',
      confirmPassword: '',
      role: 'developer',
      bio: '',
      notifications: true,
    },
  });

  // Advance step ONLY if current step fields are valid
  const handleNext = async () => {
    const fieldsToValidate = STEP_FIELDS[currentStep];
    const isStepValid = await trigger(fieldsToValidate);

    if (isStepValid && currentStep < TOTAL_STEPS) {
      setCurrentStep((prev) => prev + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep((prev) => prev - 1);
    }
  };

  const onSubmit = async (data: WizardFormData) => {
    console.log('Final Wizard Payload:', data);
    alert('Wizard completed successfully!');
  };

  return (
    <div
      style={{
        maxWidth: '500px',
        margin: '30px auto',
        padding: '24px',
        border: '1px solid #e2e8f0',
        borderRadius: '12px',
        fontFamily: 'sans-serif',
      }}
    >
      {/* Progress Bar Header */}
      <div style={{ marginBottom: '24px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
          <span style={{ fontWeight: 600 }}>
            Step {currentStep} of {TOTAL_STEPS}
          </span>
          <span style={{ color: '#64748b', fontSize: '14px' }}>
            {Math.round((currentStep / TOTAL_STEPS) * 100)}% Completed
          </span>
        </div>
        <div style={{ height: '6px', background: '#e2e8f0', borderRadius: '3px', overflow: 'hidden' }}>
          <div
            style={{
              height: '100%',
              width: `${(currentStep / TOTAL_STEPS) * 100}%`,
              background: '#2563eb',
              transition: 'width 0.3s ease',
            }}
          />
        </div>
      </div>

      {/* Persistent Form Container */}
      <form onSubmit={handleSubmit(onSubmit)}>
        {/* Step Views */}
        {currentStep === 1 && <StepOne register={register} errors={errors} />}
        {currentStep === 2 && <StepTwo register={register} errors={errors} />}
        {currentStep === 3 && <StepThree register={register} errors={errors} />}

        {/* Navigation Buttons */}
        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '24px' }}>
          <button
            type="button"
            onClick={handleBack}
            disabled={currentStep === 1}
            style={{
              padding: '8px 16px',
              borderRadius: '6px',
              border: '1px solid #cbd5e1',
              background: currentStep === 1 ? '#f1f5f9' : '#fff',
              cursor: currentStep === 1 ? 'not-allowed' : 'pointer',
            }}
          >
            Back
          </button>

          {currentStep < TOTAL_STEPS ? (
            <button
              type="button"
              onClick={handleNext}
              style={{
                padding: '8px 16px',
                borderRadius: '6px',
                border: 'none',
                background: '#2563eb',
                color: '#fff',
                fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              Next Step →
            </button>
          ) : (
            <button
              type="submit"
              disabled={isSubmitting}
              style={{
                padding: '8px 16px',
                borderRadius: '6px',
                border: 'none',
                background: '#16a34a',
                color: '#fff',
                fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              {isSubmitting ? 'Submitting...' : 'Complete Registration'}
            </button>
          )}
        </div>
      </form>
    </div>
  );
}

```

---

## Architectural Advantages

| Pattern Feature                 | Benefit                                                                                                                        |
| ------------------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| **`trigger(fields)` Isolation** | Validates only active fields on `Next`, preventing unrendered step errors from blocking step progress.                         |
| **Step State Preservation**     | Inputs stay mounted in a single top-level `useForm` instance, preserving form state automatically across back/next navigation. |
| **Modular Sub-Components**      | Each step function receives typed `register` and `errors` props without needing complex global state providers like Redux.     |
| **Sub-Schema Composition**      | Step schemas are independently defined and composed using `.merge()`, guaranteeing strict type safety.                         |

Show me how to persist React Hook Form multi-step state in SessionStorage or URL query parameters.

Persisting multi-step form state ensures users never lose their progress if they refresh the page, navigate away accidentally, or share a link to a specific step.

Below are the two primary approaches:

1. **`SessionStorage` Approach:** Best for sensitive multi-step data (checkout, user onboarding) that should persist across page refreshes within a session, but stay private to that tab.
2. **`URL Query Parameters` Approach:** Best for shareable state, filters, or search wizards where step numbers and non-sensitive options should be deep-linkable.

---
