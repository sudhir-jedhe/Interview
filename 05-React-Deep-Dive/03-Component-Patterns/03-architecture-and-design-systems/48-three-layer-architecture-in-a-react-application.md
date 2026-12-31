This is a good example of **three-layer architecture in a React application**. For a senior React developer interview, the important part is understanding how these layers communicate and ensuring each layer has a single responsibility.

Let's turn your Edit User Profile feature into a practical React + TypeScript implementation.

# **1. Architecture: UI → Logic → Data**

Layer 1

**UI Layer — React Components**

ProfileForm · Input · Button · ErrorMessage

Layer 2

**Business Logic — Custom Hook**

Validation · Form state · Loading · Success · Error

Layer 3

**Data Layer — API Service**

HTTP request · Response handling · Serialization

**Backend → Database**

Authorization · Validation · Persistence

The direction of responsibility is:

- UI asks the hook to save.
- Hook validates and manages the workflow.
- Service communicates with the backend.
- Backend validates permissions and persists data.
- Response travels back through the same layers.

# **2. Suggested folder structure**

```plaintext
src/
└── features/
    └── profile/
        ├── components/
        │   ├── ProfileForm.tsx
        │   ├── ProfileInput.tsx
        │   └── ProfilePicture.tsx
        │
        ├── hooks/
        │   └── useUpdateProfile.ts
        │
        ├── services/
        │   └── profileService.ts
        │
        ├── utils/
        │   └── profileValidation.ts
        │
        ├── types/
        │   └── profile.types.ts
        │
        └── index.ts
```

# **3. Data layer — API service**

The service should know how to communicate with the backend, not how to display loading indicators or form errors.

```typescript
// services/profileService.ts

export interface Profile {
  id: string;
  fullName: string;
  dob: string;
  email: string;
  location: string;
  phone: string;
}

export type UpdateProfileInput = Omit<Profile, "id">;

export async function updateUserProfile(
  id: string,
  payload: UpdateProfileInput,
): Promise<Profile> {
  const response = await fetch(`/api/users/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    credentials: "include",
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    throw new Error(`Profile update failed: ${response.status}`);
  }

  return response.json();
}
```

**Responsibilities:**

- HTTP method and endpoint.
- Request payload.
- Authentication transport.
- Response parsing.
- Network and HTTP errors.

The backend must independently validate all fields and authorize the user to update that particular profile.

# **4. Business logic — Custom hook**

The custom hook manages the feature workflow.

```typescript
// hooks/useUpdateProfile.ts

import { useState } from "react";
import {
  updateUserProfile,
  type UpdateProfileInput,
  type Profile,
} from "../services/profileService";

type Status = "idle" | "saving" | "success" | "error";

export function useUpdateProfile(userId: string) {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);

  async function saveProfile(payload: UpdateProfileInput) {
    setStatus("saving");
    setError(null);

    try {
      const updated = await updateUserProfile(userId, payload);

      setProfile(updated);
      setStatus("success");

      return updated;
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Something went wrong");

      throw err;
    }
  }

  return {
    saveProfile,
    profile,
    status,
    error,
    isSaving: status === "saving",
  };
}
```

The hook owns the feature's asynchronous state.

For production, also consider:

- Preventing duplicate submissions.
- Handling field-level server validation errors.
- Handling component unmounts and stale responses where relevant.
- Updating or invalidating the profile query cache.
- Distinguishing network errors from validation and authorization errors.

# **5. UI layer — React component**

The UI displays the form and delegates saving to the hook.

```typescript
// components/ProfileForm.tsx

import { useState } from "react";
import { useUpdateProfile } from "../hooks/useUpdateProfile";
import type { UpdateProfileInput } from "../services/profileService";

interface Props {
  userId: string;
}

export function ProfileForm({ userId }: Props) {
  const { saveProfile, isSaving, error, status } =
    useUpdateProfile(userId);

  const [form, setForm] = useState<UpdateProfileInput>({
    fullName: "",
    dob: "",
    email: "",
    location: "",
    phone: ""
  });

  function handleChange(
    event: React.ChangeEvent<HTMLInputElement>
  ) {
    const { name, value } = event.target;

    setForm(prev => ({
      ...prev,
      [name]: value
    }));
  }

  async function handleSubmit(
    event: React.FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    try {
      await saveProfile(form);
    } catch {
      // Error is exposed by the hook.
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        name="fullName"
        placeholder="Full Name"
        value={form.fullName}
        onChange={handleChange}
        required
      />

      <input
        name="dob"
        type="date"
        value={form.dob}
        onChange={handleChange}
      />

      <input
        name="email"
        type="email"
        placeholder="Email"
        value={form.email}
        onChange={handleChange}
        required
      />

      <input
        name="location"
        placeholder="Location"
        value={form.location}
        onChange={handleChange}
      />

      <input
        name="phone"
        placeholder="Phone"
        value={form.phone}
        onChange={handleChange}
      />

      <button type="submit" disabled={isSaving}>
        {isSaving ? "Saving..." : "Save Changes"}
      </button>

      {error && <p role="alert">{error}</p>}

      {status === "success" && (
        <p role="status">Profile updated successfully!</p>
      )}
    </form>
  );
}
```

This is a simplified working foundation. Production forms should also implement explicit validation, accessible field-level errors, and profile-picture upload handling.

# **6. State transitions**

A useful way to design this feature is to model its states explicitly.

**IDLE**

User editing form

**SAVING**

Request in progress · Submit disabled

**SUCCESS**

Show confirmation

**ERROR**

Show error · Allow retry

Success or error can transition back to editing when the user makes another change.

# **7. Senior-level considerations**

The three-layer design is a starting point. In production, I would consider these scenarios:

| Scenario                          | Expected handling                            |
| --------------------------------- | -------------------------------------------- |
| Invalid email                     | Client validation and backend validation     |
| Duplicate email                   | Backend returns field-level conflict         |
| Network failure                   | Show retry option                            |
| Double-click Save                 | Prevent duplicate submissions                |
| User changes profile while saving | Define editing and stale-response behavior   |
| Session expires                   | Handle unauthorized response                 |
| Profile picture upload            | Multipart upload or dedicated upload service |
| Successful update                 | Update/invalidate cached profile data        |
| Concurrent edits                  | Version checking or optimistic concurrency   |

One important architectural distinction:

- **Validation in UI:** Better user experience.
- **Validation in business logic:** Reusable client-side rules.
- **Validation in backend:** Enforces data integrity and security.

Never rely on frontend validation for security.

# **8. Senior React interview questions**

Try these next:

1. Why should API calls not be written directly inside UI components?
2. What is the difference between a custom hook and a service?
3. Should form state live inside a component, Context, Redux or React Hook Form?
4. How would you prevent duplicate profile update requests?
5. What happens if the user clicks Save multiple times?
6. How would you handle server-side validation errors?
7. How would you handle a profile update when the user navigates away before the API responds?
8. How would you implement optimistic updates using TanStack Query?
9. How would you separate profile-picture upload from profile-data updates?
10. How would you test each of the three layers independently?

**The most important senior-level concept:** Separation of concerns does not mean creating three folders and moving code into them. It means each layer owns a clear responsibility, has a well-defined contract, and can be tested independently.

# **10 Senior React Interview Answers: UI, Business Logic and API Layers**

We'll use the **Edit User Profile** feature throughout these answers.

The architecture principle to remember:

- **UI component:** Displays information and handles user interaction.
- **Custom hook:** Manages React state and feature workflows.
- **Service:** Handles API communication.
- **Backend:** Enforces authorization, validation and persistence.

A senior developer should also understand failure scenarios, concurrency, caching and testing—not just where to put the code.

## **1. Why should API calls not be written directly inside UI components?**

**Answer:** API calls inside components tightly couple presentation with data communication, making components harder to maintain, reuse and test.

### **Less maintainable approach**

```typescript
function ProfileForm({ userId }) {
  const [loading, setLoading] = useState(false);

  async function handleSave(data) {
    setLoading(true);

    try {
      const response = await fetch(`/api/users/${userId}`, {
        method: "PUT",
        body: JSON.stringify(data)
      });

      const result = await response.json();
      console.log(result);
    } finally {
      setLoading(false);
    }
  }

  return <button onClick={() => handleSave({})}>Save</button>;
}
```

Problems:

- UI knows the API endpoint and HTTP method.
- Error handling becomes duplicated.
- Harder to reuse API logic.
- Harder to mock API behavior in tests.
- Components become increasingly complex.

### **Better approach**

**Service:**

```typescript
export async function updateProfile(userId, data) {
  const response = await fetch(`/api/users/${userId}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    credentials: "include",
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    throw new Error("Profile update failed");
  }

  return response.json();
}
```

**Component:**

```typescript
function ProfileForm() {
  const { saveProfile, isSaving } = useUpdateProfile();

  return (
    <button
      disabled={isSaving}
      onClick={() => saveProfile(formData)}
    >
      Save
    </button>
  );
}
```

**Senior-level takeaway:** UI components should depend on feature-level operations, not HTTP implementation details.

Direct API calls in small components or simple prototypes aren't inherently wrong. Separation becomes valuable as complexity, reuse and testing requirements grow.

## **2. What is the difference between a custom hook and a service?**

This is an important architectural interview question.

| Custom hook                     | Service                                         |
| ------------------------------- | ----------------------------------------------- |
| Manages React-related behavior  | Handles business-independent data communication |
| Uses React hooks                | Does not depend on React                        |
| Manages loading and error state | Performs HTTP requests                          |
| Manages component lifecycle     | Handles request and response transformation     |
| Used inside React components    | Can be used by hooks, workers or other services |

### **Custom hook**

```typescript
function useUpdateProfile(userId) {
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState(null);

  async function saveProfile(data) {
    setIsSaving(true);
    setError(null);

    try {
      return await profileService.update(userId, data);
    } catch (err) {
      setError(err);
      throw err;
    } finally {
      setIsSaving(false);
    }
  }

  return { saveProfile, isSaving, error };
}
```

### **Service**

```typescript
const profileService = {
  async update(userId, data) {
    const response = await fetch(`/api/users/${userId}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      credentials: "include",
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      throw new Error("Update failed");
    }

    return response.json();
  },
};
```

Notice that the service doesn't call `useState`, `useEffect` or any other React hook.

**Interview takeaway:** A custom hook coordinates React behavior; a service performs an operation independently of React.

## **3. Should form state live inside a component, Context, Redux or React Hook Form?**

**Answer:** It depends on who needs the state and how complex the form is.

**Choosing form state ownership**

**Local component state**

Simple forms with a small number of fields and straightforward validation.

**React Hook Form**

Complex forms with validation, field arrays, touched state and submission handling.

**Context**

Form state shared across multiple deeply nested form sections or steps.

**Redux**

Form data genuinely needs to participate in broader application-wide workflows or persistence.

### **Example: React Hook Form**

```typescript
import { useForm } from "react-hook-form";

function ProfileForm() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting }
  } = useForm({
    defaultValues: {
      fullName: "",
      email: ""
    }
  });

  async function onSubmit(data) {
    await updateProfile(data);
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <input
        {...register("fullName", {
          required: "Name is required"
        })}
      />

      {errors.fullName && (
        <p>{errors.fullName.message}</p>
      )}

      <input
        {...register("email", {
          required: "Email is required",
          pattern: {
            value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
            message: "Invalid email"
          }
        })}
      />

      {errors.email && (
        <p>{errors.email.message}</p>
      )}

      <button disabled={isSubmitting}>
        Save
      </button>
    </form>
  );
}
```

**My recommendation for this profile feature:** Use React Hook Form for complex form state, a custom hook or TanStack Query mutation for the update workflow, and a service for API communication.

Don't put every form in Redux. Form state is generally temporary, feature-specific state.

## **4. How would you prevent duplicate profile update requests?**

There are multiple levels of protection.

### **Level 1: Disable the button**

```typescript
<button disabled={isSubmitting}>
  {isSubmitting ? "Saving..." : "Save"}
</button>
```

This prevents normal repeated clicks while submission is in progress.

### **Level 2: Use a synchronous request lock**

A state update is not a synchronous lock. Two event handlers can execute before React commits the next render.

Use a ref to protect the event handler:

```typescript
function useProfileUpdate(userId) {
  const requestLock = useRef(false);
  const [isSaving, setIsSaving] = useState(false);

  async function save(data) {
    if (requestLock.current) return;

    requestLock.current = true;
    setIsSaving(true);

    try {
      return await profileService.update(userId, data);
    } finally {
      requestLock.current = false;
      setIsSaving(false);
    }
  }

  return { save, isSaving };
}
```

### **Level 3: Backend idempotency**

For important operations, the backend can support idempotency keys.

```http
PUT /api/users/123
Idempotency-Key: profile-update-abc123
```

The backend must define how keys are scoped, stored and reused, including what happens when the same key is received with a different payload.

**Important distinction:**

- Button disabling improves UX.
- Ref locks prevent duplicate submissions within the component instance.
- Backend idempotency protects against retries and duplicate requests across clients or network failures.

For a profile update, also consider optimistic concurrency using a version or ETag.

## **5. What happens if the user clicks Save multiple times?**

Suppose the user clicks Save three times before the first request finishes.

Without protection:

```plaintext
Click 1 → PUT /api/users/123
Click 2 → PUT /api/users/123
Click 3 → PUT /api/users/123

Result: Three requests may reach the backend.
```

Potential consequences:

- Duplicate database updates.
- Out-of-order responses.
- Conflicting success and error messages.
- Unnecessary server load.
- Stale data overwriting newer data.

### **Recommended implementation**

Combine a disabled button with a synchronous request lock.

```typescript
const requestLock = useRef(false);

async function handleSave(data) {
  if (requestLock.current) return;

  requestLock.current = true;

  try {
    await updateProfile(data);
  } finally {
    requestLock.current = false;
  }
}
```

```typescript
<button
  type="submit"
  disabled={isSubmitting}
>
  {isSubmitting ? "Saving..." : "Save Changes"}
</button>
```

For more complex applications, centralize mutation handling using TanStack Query.

**Senior-level distinction:** Preventing duplicate clicks is not the same as guaranteeing exactly-once execution. The backend must handle retries and duplicate operations safely.

## **6. How would you handle server-side validation errors?**

Client-side validation improves user experience, but the backend is the final authority.

For example, the backend might return:

```json
{
  "message": "Validation failed",
  "errors": {
    "email": "Email address is already registered",
    "phone": "Invalid phone number"
  }
}
```

### **Step 1: Define a structured error type**

```typescript
type ValidationErrors = Record<string, string>;

class ApiValidationError extends Error {
  constructor(public fieldErrors: ValidationErrors) {
    super("Please correct the highlighted fields");
  }
}
```

### **Step 2: Handle validation in the service**

```typescript
async function updateProfile(userId, data) {
  const response = await fetch(`/api/users/${userId}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    credentials: "include",
    body: JSON.stringify(data),
  });

  const result = await response.json();

  if (response.status === 422) {
    throw new ApiValidationError(result.errors ?? {});
  }

  if (!response.ok) {
    throw new Error(result.message || "Update failed");
  }

  return result;
}
```

### **Step 3: Map errors to form fields**

Using React Hook Form:

```typescript
const { setError, handleSubmit } = useForm();

async function onSubmit(data) {
  try {
    await updateProfile(userId, data);
  } catch (error) {
    if (error instanceof ApiValidationError) {
      Object.entries(error.fieldErrors).forEach(([field, message]) => {
        setError(field, {
          type: "server",
          message,
        });
      });

      return;
    }

    setError("root.server", {
      type: "server",
      message: "Unable to update profile. Try again.",
    });
  }
}
```

### **Expected behavior**

| Error              | UI behavior                         |
| ------------------ | ----------------------------------- |
| Invalid email      | Show error beside email             |
| Duplicate email    | Show backend validation message     |
| Invalid phone      | Show error beside phone             |
| Unauthorized       | Handle session/authentication flow  |
| Server unavailable | Show general error and retry option |
| Network failure    | Preserve entered form data          |

**Senior-level takeaway:** Use a consistent API error contract. Map field errors to fields, and general errors to a form-level message. Never discard the user's entered data when validation fails.

## **7. How would you handle a profile update when the user navigates away before the API responds?**

This is an asynchronous lifecycle and data consistency problem.

Consider:

```plaintext
User clicks Save
       ↓
API request starts
       ↓
User navigates to Dashboard
       ↓
API response arrives
```

There are two separate concerns:

1. Should the network request continue?
2. Where should the response be handled?

### **Option A: Cancel a request when cancellation is appropriate**

For example, an obsolete search request should generally be cancelled when the user leaves the search screen.

```typescript
useEffect(() => {
  const controller = new AbortController();

  async function loadProfile() {
    const response = await fetch(`/api/users/${userId}`, {
      signal: controller.signal,
    });

    // Process response
  }

  loadProfile().catch((error) => {
    if (error.name !== "AbortError") {
      console.error(error);
    }
  });

  return () => controller.abort();
}, [userId]);
```

This example is for a read request.

### **Option B: Let an important mutation complete**

For a profile update, navigation does not necessarily mean the user wants to cancel the save.

A useful architecture is to manage the mutation outside the screen component, for example with TanStack Query.

```typescript
const queryClient = useQueryClient();

const mutation = useMutation({
  mutationFn: ({ userId, data }) => profileService.update(userId, data),

  onSuccess: (updatedProfile, variables) => {
    queryClient.setQueryData(["profile", variables.userId], updatedProfile);
  },
});
```

The mutation can continue even when the component that started it unmounts.

### **Important edge cases**

- Don't depend on a component-local state update to communicate the result after navigation.
- Don't assume aborting a request means the backend did not process it.
- If the server completed the update but the response was lost, the client may not know the final outcome.
- Use idempotency or version checking where appropriate.
- If the user switches accounts, ensure old-user data is not written into the new user's cache.

**Interview takeaway:** Cancel obsolete reads; decide carefully whether important writes should survive navigation. Network cancellation is not transaction rollback.

## **8. How would you implement optimistic updates using TanStack Query?**

**Answer:** Optimistic updates immediately update the UI before the server confirms the operation. If the request fails, restore the previous data.

Example: The user edits their profile name.

### **Implementation**

```typescript
import { useMutation, useQueryClient } from "@tanstack/react-query";

function useUpdateProfile(userId) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data) => profileService.update(userId, data),

    onMutate: async (newData) => {
      // 1. Stop an ongoing profile fetch
      await queryClient.cancelQueries({
        queryKey: ["profile", userId],
      });

      // 2. Save previous data
      const previousProfile = queryClient.getQueryData(["profile", userId]);

      // 3. Update UI immediately
      queryClient.setQueryData(["profile", userId], (old) =>
        old ? { ...old, ...newData } : old,
      );

      return { previousProfile };
    },

    onError: (error, newData, context) => {
      // 4. Roll back if the request fails
      if (context?.previousProfile) {
        queryClient.setQueryData(["profile", userId], context.previousProfile);
      }
    },

    onSuccess: (updatedProfile) => {
      // 5. Replace optimistic data with server data
      queryClient.setQueryData(["profile", userId], updatedProfile);
    },

    onSettled: () => {
      // 6. Reconcile with server state
      queryClient.invalidateQueries({
        queryKey: ["profile", userId],
      });
    },
  });
}
```

### **Lifecycle**

**User clicks Save**

**Update cache immediately**

User sees updated profile

**Send API request**

**Success**

Use server response

**Failure**

Restore previous data

### **Senior-level edge case: Concurrent mutations**

Imagine:

```plaintext
Update 1: Name = John
Update 2: Name = David
```

If update 1 fails after update 2 succeeds, restoring update 1's old snapshot could overwrite the newer successful value.

Possible solutions:

- Serialize updates for the same profile.
- Use server-side version numbers or ETags.
- Reconcile with the latest server response.
- Avoid snapshot rollback that overwrites newer optimistic changes.

**Interview takeaway:** Optimistic updates improve perceived responsiveness, but rollback and concurrent mutation handling require careful design.

## **9. How would you separate profile-picture upload from profile-data updates?**

I would treat profile-picture upload as a separate operation because it has different requirements from updating normal profile fields.

For example:

- Profile data: name, email, location, phone.
- Profile picture: binary file, upload progress, file validation, storage and image URL.

### **Recommended architecture**

## **Profile update workflow**

**Profile UI**

Profile form + Picture uploader

**Profile service**

JSON update

**Upload service**

Multipart / signed URL

**Profile API**

**File storage**

**Final profile references the uploaded image**

### **Step 1: Upload service**

```typescript
async function uploadProfilePicture(file: File) {
  const formData = new FormData();

  formData.append("file", file);

  const response = await fetch("/api/uploads/profile-picture", {
    method: "POST",
    credentials: "include",
    body: formData,
  });

  if (!response.ok) {
    throw new Error("Image upload failed");
  }

  return response.json() as Promise<{
    imageId: string;
    imageUrl: string;
  }>;
}
```

Don't manually set the multipart `Content-Type`; the browser supplies the required boundary.

### **Step 2: Update profile**

```typescript
async function saveProfile(userId, data) {
  return profileService.update(userId, {
    ...data,
    profileImageId: data.profileImageId,
  });
}
```

### **Step 3: Coordinate both operations**

```typescript
async function handleSave(formData, selectedFile) {
  let profileImageId = formData.profileImageId;

  if (selectedFile) {
    const uploaded = await uploadProfilePicture(selectedFile);
    profileImageId = uploaded.imageId;
  }

  return saveProfile(userId, {
    ...formData,
    profileImageId,
  });
}
```

### **Why separate the operations?**

| Profile data       | Picture upload                   |
| ------------------ | -------------------------------- |
| Small JSON payload | Binary file                      |
| Usually quick      | Can take longer                  |
| Simple validation  | File type and size validation    |
| Normal API request | Upload progress and cancellation |
| Database update    | Object/file storage              |

**Production considerations:**

- Validate file content and size on the server.
- Use authorized upload endpoints or signed URLs.
- Track upload progress.
- Handle failed uploads and orphaned files.
- Avoid replacing the existing picture until the new upload succeeds.
- Consider image resizing and thumbnail generation.

**Interview takeaway:** Separate file storage concerns from profile persistence, and coordinate the operations through a feature-level workflow.

## **10. How would you test each of the three layers independently?**

I would use different testing strategies for each layer.

| Layer            | Testing approach                | Tools                 |
| ---------------- | ------------------------------- | --------------------- |
| UI               | Component and interaction tests | React Testing Library |
| Business logic   | Hook tests                      | React Testing Library |
| Data/API         | Unit tests with mocked HTTP     | Vitest / Jest / MSW   |
| Complete feature | Integration / E2E tests         | Playwright / Cypress  |

### **A. UI layer testing**

Verify:

- Form fields render.
- User can enter data.
- Validation messages appear.
- Save button becomes disabled during submission.
- Success and error messages appear.

Example:

```typescript
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { vi, expect, test } from "vitest";

test("submits profile form", async () => {
  const user = userEvent.setup();

  const onSave = vi.fn().mockResolvedValue(undefined);

  render(<ProfileForm onSave={onSave} />);

  await user.type(
    screen.getByLabelText(/full name/i),
    "John"
  );

  await user.click(
    screen.getByRole("button", {
      name: /save changes/i
    })
  );

  expect(onSave).toHaveBeenCalled();
});
```

For this test, the component should accept an `onSave` dependency or the hook should be mocked.

### **B. Business logic testing**

Test the custom hook independently.

```typescript
import { renderHook, act } from "@testing-library/react";
import { vi, expect, test } from "vitest";

test("updates profile successfully", async () => {
  const mockUpdate = vi.fn().mockResolvedValue({
    id: "123",
    fullName: "John",
  });

  const { result } = renderHook(() => useUpdateProfile("123", mockUpdate));

  await act(async () => {
    await result.current.saveProfile({
      fullName: "John",
    });
  });

  expect(result.current.status).toBe("success");
});
```

The hook should accept an injected service or use a mocked service module.

Test scenarios:

- Successful update.
- API failure.
- Duplicate submission.
- Validation failure.
- Loading state.
- Error recovery.

### **C. Data/API service testing**

Mock the HTTP boundary rather than calling the real backend.

With MSW, you can intercept requests and return controlled responses.

```typescript
import { http, HttpResponse } from "msw";
import { setupServer } from "msw/node";

const server = setupServer(
  http.put("/api/users/123", async ({ request }) => {
    const body = await request.json();

    return HttpResponse.json({
      id: "123",
      ...body,
    });
  }),
);

beforeAll(() => server.listen());
afterEach(() => server.resetHandlers());
afterAll(() => server.close());
```

Test:

- Correct HTTP method.
- Correct endpoint.
- Correct request payload.
- Successful response parsing.
- HTTP 400/401/422/500 handling.
- Network failure.
- Abort behavior where supported.

### **D. End-to-end testing**

Finally, verify the complete user journey:

```plaintext
Open profile
    ↓
Edit full name and email
    ↓
Upload profile picture
    ↓
Click Save
    ↓
Backend processes request
    ↓
Success message appears
    ↓
Reload page
    ↓
Updated profile is displayed
```

An E2E test verifies that the UI, API and backend work together.

**Senior-level takeaway:** Test each layer independently to isolate failures, then use integration and E2E tests to verify the complete feature.

# **Final revision: All 10 interview questions**

| #   | Question                       | Main concept                            |
| --- | ------------------------------ | --------------------------------------- |
| 1   | Why not API calls inside UI?   | Separation of concerns                  |
| 2   | Custom hook vs service?        | React behavior vs API communication     |
| 3   | Where should form state live?  | State ownership                         |
| 4   | Prevent duplicate requests?    | Request locks and idempotency           |
| 5   | Multiple Save clicks?          | Concurrency control                     |
| 6   | Server validation errors?      | Structured error handling               |
| 7   | Navigation during API request? | Request lifecycle                       |
| 8   | Optimistic updates?            | Cache update and rollback               |
| 9   | Separate picture upload?       | Independent data workflows              |
| 10  | Test three layers?             | Unit, component and integration testing |

## **What a senior developer should demonstrate**

A strong interview answer should cover these five dimensions:

1. **Architecture:** Where does the responsibility belong?
2. **Implementation:** How would you build it?
3. **Reliability:** What happens when something fails?
4. **Performance:** How do you avoid unnecessary work?
5. **Testing:** How do you prove it works?

The next useful exercise is to implement this entire feature with **React + TypeScript + React Hook Form + TanStack Query + MSW**, including validation, duplicate-request protection, optimistic updates, image uploads and automated tests.

### A Real React Refactoring: 80 Lines → 30 Lines

- Same feature. Cleaner code. Separated concerns.
- Less code. More clarity. Easier to maintain.

**Before — 80 Lines (`UserProfile.jsx`)**

- **Issues highlighted:**
- Data fetching, state init and form setup all in one place
- Update logic mixed with UI code
- Too much boilerplate
- Long, hard to read and reuse

- **Code (`UserProfile.jsx`):**

```jsx
import React, { useEffect, useState } from "react";
import axios from "axios";

export default function UserProfile() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [form, setForm] = useState({ name: "", email: "", bio: "" });
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setLoading(true);
    axios
      .get("/api/user/me")
      .then((res) => {
        setUser(res.data);
        setForm({
          name: res.data.name || "",
          email: res.data.email || "",
          bio: res.data.bio || "",
        });
        setLoading(false);
      })
      .catch((err) => {
        setError("Failed to load profile");
        setLoading(false);
      });
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await axios.put("/api/user/me", form);
      setUser(res.data);
      setSaving(false);
    } catch (err) {
      setError("Failed to update profile");
      setSaving(false);
    }
  };

  if (loading) return <div className="p-4">Loading...</div>;
  if (error) return <div className="p-4 text-red-500">{error}</div>;

  return (
    <form onSubmit={handleSubmit} className="space-y-4 p-4">
      <input
        name="name"
        value={form.name}
        onChange={handleChange}
        placeholder="Name"
        className="input"
      />
      <input
        name="email"
        value={form.email}
        onChange={handleChange}
        placeholder="Email"
        className="input"
      />
      <button type="submit" disabled={saving} className="btn">
        {saving ? "Saving..." : "Save Changes"}
      </button>
    </form>
  );
}
```

**After — 30 Lines (`UserProfile.jsx`)**

- **Improvements highlighted:**
- Custom hook handles data and state
- Component focuses only on rendering
- UI extracted into reusable component

- **Code (`UserProfile.jsx`):**

```jsx
import React from "react";
import { useUserProfile } from "@/hooks/useUserProfile";
import {
  ProfileForm,
  ProfileSkeleton,
  ProfileError,
} from "@/components/profile";

export default function UserProfile() {
  const { user, form, loading, error, saving, handleChange, handleSubmit } =
    useUserProfile();

  if (loading) return <ProfileSkeleton />;
  if (error) return <ProfileError message={error} />;

  return (
    <ProfileForm
      form={form}
      onChange={handleChange}
      onSubmit={handleSubmit}
      saving={saving}
    />
  );
}
```

**Extracted Modules**

- **`useUserProfile.js` (excerpt):**

```js
import { useEffect, useState } from "react";
import { getProfile, updateProfile } from "@/services/user";

export function useUserProfile() {
  const [user, setUser] = useState(null);
  const [form, setForm] = useState({ name: "", email: "", bio: "" });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    load();
  }, []);

  const load = async () => {
    try {
      setLoading(true);
      const data = await getProfile();
      setUser(data);
      setForm({ name: data.name, email: data.email, bio: data.bio });
    } catch (err) {
      setError("Failed to load profile");
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setSaving(true);
      const updated = await updateProfile(form);
      setUser(updated);
    } catch (err) {
      setError("Failed to update profile");
    } finally {
      setSaving(false);
    }
  };

  // ...
}
```

- **`user.service.js` (excerpt):**

```js
import api from "@/lib/api";

export const getProfile = async () => {
  const { data } = await api.get("/user/me");
  return data;
};

export const updateProfile = async (payload) => {
  const { data } = await api.put("/user/me", payload);
  return data;
};
```

**What Improved?**

- ~60% less code
- Easier to read and understand
- Separated concerns
- Reusable hook & components
- Easier to test and maintain
- Scales much better

**Key Takeaway**

- Write code for humans. Refactor for the future.
- Clean Code, Happy Devs | Maintainable Today, Scalable Tomorrow | Small Refactors, Big Impact
