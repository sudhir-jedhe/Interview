# Method 1: Persistence using SessionStorage

## Method 1: Persistence using `SessionStorage`

This pattern synchronizes form data to `sessionStorage` in real-time as the user types using `useWatch` or `watch`, and initializes `useForm` with that stored state on mount.

### Step 1: Storage Helper Hook (`useFormSessionStorage.ts`)

```typescript
import { useEffect } from "react";
import { UseFormReturn, FieldValues } from "react-hook-form";

export function useFormSessionStorage<T extends FieldValues>(
  storageKey: string,
  methods: UseFormReturn<T>,
) {
  const { watch, reset } = methods;

  // 1. Load saved data on initial mount
  useEffect(() => {
    const savedData = sessionStorage.getItem(storageKey);
    if (savedData) {
      try {
        const parsed = JSON.parse(savedData);
        // Reset form with stored values
        reset(parsed);
      } catch (err) {
        console.error("Failed to parse stored form state:", err);
      }
    }
  }, [storageKey, reset]);

  // 2. Subscribe to form changes and persist to SessionStorage
  useEffect(() => {
    const subscription = watch((value) => {
      sessionStorage.setItem(storageKey, JSON.stringify(value));
    });
    // Unsubscribe listener when component unmounts
    return () => subscription.unsubscribe();
  }, [watch, storageKey]);
}
```

### Step 2: Implementation in Wizard Component

```js
import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useFormSessionStorage } from './useFormSessionStorage';

const formSchema = z.object({
  fullName: z.string().min(2, 'Name is required'),
  email: z.string().email('Invalid email'),
  plan: z.enum(['free', 'pro', 'enterprise']),
});

type FormData = z.infer<typeof formSchema>;

const STORAGE_KEY = 'ONBOARDING_WIZARD_DATA';
const STEP_KEY = 'ONBOARDING_WIZARD_STEP';

export function SessionStorageWizard() {
  // Restore initial step from sessionStorage or default to 1
  const [step, setStep] = useState<number>(() => {
    const savedStep = sessionStorage.getItem(STEP_KEY);
    return savedStep ? parseInt(savedStep, 10) : 1;
  });

  const methods = useForm<FormData>({
    resolver: zodResolver(formSchema),
    mode: 'onChange',
    defaultValues: {
      fullName: '',
      email: '',
      plan: 'pro',
    },
  });

  const { register, handleSubmit, trigger, formState: { errors } } = methods;

  // Auto-persist form input state to SessionStorage
  useFormSessionStorage(STORAGE_KEY, methods);

  // Persist active step index to SessionStorage
  useEffect(() => {
    sessionStorage.setItem(STEP_KEY, step.toString());
  }, [step]);

  const handleNext = async () => {
    const fieldsToValidate = step === 1 ? ['fullName', 'email'] : ['plan'];
    const isValid = await trigger(fieldsToValidate as any);
    if (isValid) setStep((s) => s + 1);
  };

  const onSubmit = (data: FormData) => {
    console.log('Final Payload:', data);
    alert('Submitted successfully!');
    // Clear storage upon completion
    sessionStorage.removeItem(STORAGE_KEY);
    sessionStorage.removeItem(STEP_KEY);
  };

  return (
    <div style={{ maxWidth: '400px', margin: '30px auto', fontFamily: 'sans-serif' }}>
      <h2>Multi-Step Form (SessionStorage Persisted)</h2>
      <p style={{ color: '#666' }}>Try refreshing the page — your input remains intact!</p>

      <form onSubmit={handleSubmit(onSubmit)}>
        {step === 1 && (
          <div>
            <label style={{ display: 'block' }}>Full Name</label>
            <input {...register('fullName')} style={{ width: '100%', padding: '8px' }} />
            {errors.fullName && <p style={{ color: 'red' }}>{errors.fullName.message}</p>}

            <label style={{ display: 'block', marginTop: '12px' }}>Email</label>
            <input {...register('email')} style={{ width: '100%', padding: '8px' }} />
            {errors.email && <p style={{ color: 'red' }}>{errors.email.message}</p>}
          </div>
        )}

        {step === 2 && (
          <div>
            <label style={{ display: 'block' }}>Select Plan</label>
            <select {...register('plan')} style={{ width: '100%', padding: '8px' }}>
              <option value="free">Free</option>
              <option value="pro">Pro ($19/mo)</option>
              <option value="enterprise">Enterprise</option>
            </select>
          </div>
        )}

        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '20px' }}>
          {step > 1 && <button type="button" onClick={() => setStep((s) => s - 1)}>Back</button>}
          {step === 1 ? (
            <button type="button" onClick={handleNext}>Next →</button>
          ) : (
            <button type="submit">Submit</button>
          )}
        </div>
      </form>
    </div>
  );
}

```

---
