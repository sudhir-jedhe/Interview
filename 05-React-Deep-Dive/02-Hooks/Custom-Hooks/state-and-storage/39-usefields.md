# Implementation

Here is the complete implementation of `useFields` matching your API specification. It manages form values in a single object, tracks shallow dirty state against initial values, maps Zod-compatible schema issues using `path[0]`, clears field errors when updated, and gates `submit(onValid)` through validation.

---

### Implementation

```js
import { useState, useCallback, useMemo, Dispatch, SetStateAction } from 'react';

/** Standard Zod-compatible safeParse interface */
export interface StandardSchema<T> {
  safeParse: (data: unknown) =>
    | { success: true; data: T }
    | {
        success: false;
        error: {
          issues: Array<{
            path: (string | number | symbol)[];
            message: string;
          }>;
        };
      };
}

export type FieldErrors<T> = Partial<Record<keyof T, string>>;

export type ValidateResult<T> =
  | { ok: true; values: T }
  | { ok: false; errors: FieldErrors<T> };

export interface UseFieldsReturn<T extends Record<string, any>> {
  /** Current field values */
  values: T;
  /** Updates one key and clears that key's error */
  setField: <K extends keyof T>(key: K, value: T[K] | ((prev: T[K]) => T[K])) => void;
  /** Replace or functional-update the whole values object */
  setValues: Dispatch<SetStateAction<T>>;
  /** Restores initialValues and clears all errors */
  reset: () => void;
  /** True when any value differs (shallow comparison) from initialValues */
  isDirty: boolean;
  /** First message per field from the last validate/submit run */
  errors: FieldErrors<T>;
  /** Runs schema validation if present and updates errors state */
  validate: () => ValidateResult<T>;
  /** Validates first, then executes onValid(values) only when validation passes */
  submit: <R>(onValid: (values: T) => R | Promise<R>) => Promise<R | undefined>;
}

export function useFields<T extends Record<string, any>>(
  initialValues: T,
  schema?: StandardSchema<T>
): UseFieldsReturn<T> {
  const [values, setValues] = useState<T>(initialValues);
  const [errors, setErrors] = useState<FieldErrors<T>>({});

  // Shallow dirty comparison against initialValues
  const isDirty = useMemo(() => {
    const keys = Object.keys(initialValues) as (keyof T)[];
    for (const key of keys) {
      if (!Object.is(values[key], initialValues[key])) {
        return true;
      }
    }
    return false;
  }, [values, initialValues]);

  // Update a single key and remove any existing error on that field
  const setField = useCallback(
    <K extends keyof T>(key: K, value: T[K] | ((prev: T[K]) => T[K])) => {
      setValues((prev) => ({
        ...prev,
        [key]:
          typeof value === 'function'
            ? (value as (prevVal: T[K]) => T[K])(prev[key])
            : value,
      }));

      setErrors((prev) => {
        if (!prev[key]) return prev;
        const next = { ...prev };
        delete next[key];
        return next;
      });
    },
    []
  );

  // Reset to initial values and purge errors
  const reset = useCallback(() => {
    setValues(initialValues);
    setErrors({});
  }, [initialValues]);

  // Validate values against optional schema
  const validate = useCallback((): ValidateResult<T> => {
    if (!schema) {
      setErrors({});
      return { ok: true, values };
    }

    const result = schema.safeParse(values);

    if (result.success) {
      setErrors({});
      return { ok: true, values: result.data };
    }

    // Extract first error message per field using path[0]
    const nextErrors: FieldErrors<T> = {};
    for (const issue of result.error.issues) {
      const fieldKey = issue.path[0] as keyof T;
      if (fieldKey && !nextErrors[fieldKey]) {
        nextErrors[fieldKey] = issue.message;
      }
    }

    setErrors(nextErrors);
    return { ok: false, errors: nextErrors };
  }, [values, schema]);

  // Submit helper that guards onValid behind validation
  const submit = useCallback(
    async <R,>(onValid: (validValues: T) => R | Promise<R>): Promise<R | undefined> => {
      const result = validate();
      if (!result.ok) {
        return undefined;
      }
      return await onValid(result.values);
    },
    [validate]
  );

  return {
    values,
    setField,
    setValues,
    reset,
    isDirty,
    errors,
    validate,
    submit,
  };
}

```

---

### Usage Example with Modal / Settings Card

```js
import React from 'react';
import { z } from 'zod';
import { useFields } from './useFields';

const inviteSchema = z.object({
  email: z.string().email('Please enter a valid email address'),
  role: z.enum(['admin', 'member', 'viewer'], {
    errorMap: () => ({ message: 'Please select a role' }),
  }),
  notifyUser: z.boolean(),
});

type InviteFormValues = z.infer<typeof inviteSchema>;

const INITIAL_VALUES: InviteFormValues = {
  email: '',
  role: 'member',
  notifyUser: true,
};

export const InviteModal = ({ onClose }: { onClose: () => void }) => {
  const { values, setField, errors, isDirty, reset, submit } = useFields(
    INITIAL_VALUES,
    inviteSchema
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await submit(async (validData) => {
      console.log('Sending invitation:', validData);
      onClose();
    });
  };

  return (
    <div className="w-full max-w-md rounded-xl border border-gray-200 bg-white p-6 shadow-xl">
      <div className="flex items-center justify-between pb-4 border-b">
        <div>
          <h2 className="text-base font-semibold text-gray-900">Invite Teammate</h2>
          <p className="text-xs text-gray-500">Add a new collaborator to this workspace.</p>
        </div>
        <span
          className={`text-xs px-2 py-0.5 rounded font-medium ${
            isDirty ? 'bg-amber-100 text-amber-800' : 'bg-gray-100 text-gray-500'
          }`}
        >
          {isDirty ? 'Modified' : 'Clean'}
        </span>
      </div>

      <form onSubmit={handleSubmit} className="mt-4 space-y-4">
        {/* Email Field */}
        <div>
          <label className="block text-xs font-semibold text-gray-700">Work Email</label>
          <input
            type="email"
            value={values.email}
            onChange={(e) => setField('email', e.target.value)}
            placeholder="colleague@company.com"
            className={`mt-1 w-full rounded-md border p-2 text-sm focus:outline-hidden ${
              errors.email
                ? 'border-red-500 focus:border-red-500 bg-red-50/20'
                : 'border-gray-300 focus:border-indigo-600'
            }`}
          />
          {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email}</p>}
        </div>

        {/* Role Field */}
        <div>
          <label className="block text-xs font-semibold text-gray-700">Access Role</label>
          <select
            value={values.role}
            onChange={(e) => setField('role', e.target.value as InviteFormValues['role'])}
            className="mt-1 w-full rounded-md border border-gray-300 bg-white p-2 text-sm focus:border-indigo-600 focus:outline-hidden"
          >
            <option value="viewer">Viewer (Read-only)</option>
            <option value="member">Member (Can edit)</option>
            <option value="admin">Admin (Full access)</option>
          </select>
          {errors.role && <p className="mt-1 text-xs text-red-600">{errors.role}</p>}
        </div>

        {/* Checkbox */}
        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="checkbox"
            checked={values.notifyUser}
            onChange={(e) => setField('notifyUser', e.target.checked)}
            className="h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
          />
          <span className="text-xs text-gray-600 select-none">Send welcome email notification</span>
        </label>

        {/* Action Buttons */}
        <div className="flex justify-end gap-2 pt-3 border-t">
          <button
            type="button"
            onClick={reset}
            disabled={!isDirty}
            className="rounded-lg border border-gray-300 px-3 py-1.5 text-xs font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-40"
          >
            Reset
          </button>
          <button
            type="submit"
            className="rounded-lg bg-indigo-600 px-4 py-1.5 text-xs font-semibold text-white hover:bg-indigo-700 transition-colors"
          >
            Send Invite
          </button>
        </div>
      </form>
    </div>
  );
};

```

---

### Highlights

- **Automatic Error Clearing:** When a user updates a field via `setField('email', val)`, any prior error on `'email'` is removed immediately, keeping form feedback responsive.
- **Stable Dirty Tracking:** Uses `Object.is` for shallow comparison across all keys of `initialValues`. As long as `initialValues` remains reference-stable (e.g. declared outside the component or with `useMemo`), `isDirty` updates accurately without flickering.
- **Standard Schema Compatibility:** Because it relies only on `schema.safeParse` and `issue.path[0]`, it works interchangeably with **Zod**, **Valibot**, **ArkType**, or custom validation objects without extra adapter packages.

Show me how to cleanly compose useFields with useAsyncAction to handle submission spinners, network errors, and disable states.

Composing `useFields` with `useAsyncAction` creates a clean separation of concerns: `useFields` handles input bindings, shallow dirty tracking, and schema validation, while `useAsyncAction` manages network execution, in-flight cancellation via `AbortSignal`, loading indicators, and API errors.

---

### Clean Composition Architecture

When composing them, pipe the validated values from `form.submit` into `action.run`:

```text
User submits
   │
   ▼
form.submit() ───────── [Fails Zod Validation] ───► Updates form.errors (Halts execution)
   │
   ▼ [Passes Validation]
action.run(validValues)
   │
   ├─► Sets action.isPending (Disables inputs/buttons, renders spinner)
   ├─► On API Error ────► Sets action.error (Renders network alert banner)
   └─► On API Success ──► Calls form.reset() / updates baseline & closes modal

```

---

### Complete Component Example

```js
import React from 'react';
import { z } from 'zod';
import { Loader2, AlertCircle, CheckCircle2 } from 'lucide-react';
import { useFields } from './useFields';
import { useAsyncAction } from './useAsyncAction';

// 1. Validation Schema
const updateWebhookSchema = z.object({
  url: z.string().url('Must be a valid HTTPS webhook URL'),
  secret: z.string().min(8, 'Secret must be at least 8 characters'),
  events: z.enum(['all', 'alerts_only']),
  isActive: z.boolean(),
});

type WebhookFormValues = z.infer<typeof updateWebhookSchema>;

const INITIAL_VALUES: WebhookFormValues = {
  url: 'https://api.example.com/webhooks/orders',
  secret: 'whsec_9948271',
  events: 'all',
  isActive: true,
};

// 2. Async API Service (receives AbortSignal from useAsyncAction)
async function saveWebhookConfig(
  { signal }: { signal: AbortSignal },
  payload: WebhookFormValues
): Promise<{ success: boolean; id: string; updatedAt: string }> {
  const response = await fetch('/api/settings/webhooks', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
    signal,
  });

  if (!response.ok) {
    const errorBody = await response.json().catch(() => ({}));
    throw new Error(errorBody.message || `Server rejected request (${response.status})`);
  }

  return response.json();
}

export const WebhookSettingsCard = ({ onSuccess }: { onSuccess?: () => void }) => {
  // A. Local Form State & Validation
  const form = useFields(INITIAL_VALUES, updateWebhookSchema);
  const { values, setField, errors, isDirty, reset } = form;

  // B. Async Action Handler (Pending, Error, Invalidation)
  const action = useAsyncAction(saveWebhookConfig);
  const { run, isPending, error: networkError, data, reset: resetAction } = action;

  // C. Orchestrated Submit Handler
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // 1. Run form validation
    await form.submit(async (validValues) => {
      try {
        // 2. Dispatch async action with AbortSignal injection
        const result = await run(validValues);
        if (result?.success) {
          // 3. Reset form dirty baseline to the newly saved data
          reset();
          onSuccess?.();
        }
      } catch {
        // run() re-throws genuine API errors (handled by action.error in the UI)
      }
    });
  };

  const handleCancel = () => {
    reset();
    resetAction();
  };

  return (
    <div className="w-full max-w-lg rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
      <div className="flex items-center justify-between border-b pb-4">
        <div>
          <h2 className="text-base font-semibold text-gray-900">Webhook Integration</h2>
          <p className="text-xs text-gray-500">Configure outbound event payload endpoints.</p>
        </div>
        <span
          className={`text-xs px-2.5 py-0.5 rounded-full font-medium ${
            isDirty
              ? 'bg-amber-50 text-amber-700 border border-amber-200'
              : 'bg-gray-100 text-gray-500'
          }`}
        >
          {isDirty ? 'Unsaved edits' : 'Synced'}
        </span>
      </div>

      {/* Network Failure Banner */}
      {networkError instanceof Error && (
        <div className="mt-4 flex items-start gap-2.5 rounded-lg border border-red-200 bg-red-50 p-3 text-xs text-red-700">
          <AlertCircle className="h-4 w-4 shrink-0 text-red-600 mt-0.5" />
          <div className="flex-1">
            <span className="font-semibold">Unable to save configuration:</span>
            <p className="mt-0.5 leading-relaxed">{networkError.message}</p>
          </div>
        </div>
      )}

      {/* Success Notification */}
      {data?.success && !isDirty && (
        <div className="mt-4 flex items-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-xs font-medium text-emerald-800">
          <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
          <span>Settings saved successfully at {new Date(data.updatedAt).toLocaleTimeString()}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="mt-4 space-y-4">
        {/* Endpoint URL */}
        <div>
          <label className="block text-xs font-semibold text-gray-700">Payload URL</label>
          <input
            type="url"
            disabled={isPending}
            value={values.url}
            onChange={(e) => setField('url', e.target.value)}
            className={`mt-1 w-full rounded-md border p-2 text-sm transition focus:outline-hidden disabled:bg-gray-50 disabled:text-gray-400 ${
              errors.url
                ? 'border-red-400 bg-red-50/20 focus:border-red-500'
                : 'border-gray-300 focus:border-indigo-600'
            }`}
          />
          {errors.url && <p className="mt-1 text-xs text-red-600">{errors.url}</p>}
        </div>

        {/* Signing Secret */}
        <div>
          <label className="block text-xs font-semibold text-gray-700">Signing Secret</label>
          <input
            type="text"
            disabled={isPending}
            value={values.secret}
            onChange={(e) => setField('secret', e.target.value)}
            className={`mt-1 w-full rounded-md border p-2 text-sm transition focus:outline-hidden disabled:bg-gray-50 disabled:text-gray-400 ${
              errors.secret
                ? 'border-red-400 bg-red-50/20 focus:border-red-500'
                : 'border-gray-300 focus:border-indigo-600'
            }`}
          />
          {errors.secret && <p className="mt-1 text-xs text-red-600">{errors.secret}</p>}
        </div>

        {/* Events Subscribed */}
        <div>
          <label className="block text-xs font-semibold text-gray-700">Trigger Conditions</label>
          <select
            disabled={isPending}
            value={values.events}
            onChange={(e) => setField('events', e.target.value as WebhookFormValues['events'])}
            className="mt-1 w-full rounded-md border border-gray-300 bg-white p-2 text-sm focus:border-indigo-600 focus:outline-hidden disabled:bg-gray-50"
          >
            <option value="all">Send all webhook events</option>
            <option value="alerts_only">Critical alerts and errors only</option>
          </select>
        </div>

        {/* Status Toggle */}
        <label className="flex items-center gap-2 pt-1 cursor-pointer select-none">
          <input
            type="checkbox"
            disabled={isPending}
            checked={values.isActive}
            onChange={(e) => setField('isActive', e.target.checked)}
            className="h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500 disabled:opacity-50"
          />
          <span className="text-xs font-medium text-gray-700">Enable delivery for this webhook</span>
        </label>

        {/* Footer Actions */}
        <div className="flex items-center justify-end gap-2 border-t pt-4">
          <button
            type="button"
            disabled={isPending || !isDirty}
            onClick={handleCancel}
            className="rounded-lg border border-gray-300 px-3.5 py-2 text-xs font-medium text-gray-700 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
          >
            Reset
          </button>

          <button
            type="submit"
            disabled={isPending || !isDirty}
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-xs font-semibold text-white shadow-xs hover:bg-indigo-700 transition disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isPending && <Loader2 className="h-3.5 w-3.5 animate-spin text-white" />}
            {isPending ? 'Saving...' : 'Save Configuration'}
          </button>
        </div>
      </form>
    </div>
  );
};

```

---

### Key Integration Mechanics

- **Atomic Disabled Condition:** The primary button uses `disabled={isPending || !isDirty}`. Users cannot spam clicks while an API call is in flight, and they cannot submit unmodified forms.
- **Input Lockout During Flight:** Passing `disabled={isPending}` across inputs and selects prevents users from typing mid-flight and creating race conditions between local state and the payload dispatched over HTTP.
- **Validation Gating:** `form.submit` intercepts the submission before `action.run` is reached. If the user leaves the URL blank or types a malformed secret, the network request is never created, keeping unnecessary traffic off your server.
- **Auto-Cancellation:** If the user triggers another submit or updates parameters rapidly, `useAsyncAction`'s internal `controller.abort()` cancels the previous request at the TCP layer, preventing out-of-order writes.
