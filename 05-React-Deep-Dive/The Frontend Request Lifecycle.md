# **The Frontend Request Lifecycle**

The frontend request lifecycle describes what happens from the moment a user performs an action until the application receives the server response, updates its state and renders the result.

Let's understand it using a real-world example:

**Scenario: A user edits their profile and clicks Save Profile.**

The important senior-level concept is that a request lifecycle is not simply `button click → fetch() → response`. It includes validation, concurrency control, authentication, server processing, cache synchronization, error recovery and UI updates.

## **1. Complete request lifecycle**

## **Save Profile — Request Flow**

1. **User action**

   User clicks Save Profile.

2. **Client validation**

   Validate required fields and input formats.

3. **Loading state**

   Disable duplicate submission and show saving feedback.

4. **API request**

   Custom hook invokes the profile service.

5. **Authentication and transport**

   API client attaches credentials, headers and request metadata.

6. **Backend processing**

   Server authenticates, authorizes and validates the request.

7. **Database operation**

   Server persists the profile update.

8. **Response**

   Backend returns success or a structured error.

9. **Cache synchronization**

   Update or invalidate the relevant TanStack Query cache.

10. **UI update**

    React renders the latest state and displays feedback.

One important correction to the infographic: authentication isn't necessarily a separate step after sending the request. The client attaches credentials before sending; the backend verifies them while processing the request.

Also, database access is conditional: some requests are served from backend caches or other services without directly accessing a database.

## **2. Implement the complete lifecycle**

Let's build this using React, TypeScript and TanStack Query.

### **Step 1: Define the profile type**

```typescript
// features/profile/types.ts

export interface Profile {
  id: string;
  name: string;
  email: string;
}

export interface UpdateProfilePayload {
  name: string;
  email: string;
}
```

### **Step 2: Create the API client**

```typescript
// shared/api/apiClient.ts

export async function apiRequest<T>(
  endpoint: string,
  options: RequestInit = {},
): Promise<T> {
  const response = await fetch(`/api${endpoint}`, {
    ...options,
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
  });

  if (!response.ok) {
    throw new Error(`Request failed: ${response.status}`);
  }

  return response.json() as Promise<T>;
}
```

Here, `credentials: "include"` allows the browser to send eligible cookies. The backend must still configure appropriate cookie and CORS policies.

If using bearer-token authentication instead, the API client can attach the access token from an appropriate secure in-memory authentication mechanism.

### **Step 3: Create the service**

```typescript
// features/profile/profileService.ts

import { apiRequest } from "@/shared/api/apiClient";
import type { Profile, UpdateProfilePayload } from "./types";

export const profileService = {
  getProfile(signal?: AbortSignal) {
    return apiRequest<Profile>("/profile", {
      method: "GET",
      signal,
    });
  },

  updateProfile(payload: UpdateProfilePayload) {
    return apiRequest<Profile>("/profile", {
      method: "PUT",
      body: JSON.stringify(payload),
    });
  },
};
```

The service knows which endpoint performs the operation. It doesn't know anything about React component state.

### **Step 4: Create a custom hook**

Use TanStack Query to manage the request lifecycle.

```typescript
// features/profile/hooks/useProfile.ts

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { profileService } from "../profileService";
import type { UpdateProfilePayload } from "../types";

export const profileKeys = {
  all: ["profile"] as const,
  detail: () => ["profile", "me"] as const,
};

export function useProfile() {
  return useQuery({
    queryKey: profileKeys.detail(),
    queryFn: ({ signal }) => profileService.getProfile(signal),
    staleTime: 60_000,
  });
}

export function useUpdateProfile() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: UpdateProfilePayload) =>
      profileService.updateProfile(payload),

    onSuccess: (updatedProfile) => {
      queryClient.setQueryData(profileKeys.detail(), updatedProfile);
    },
  });
}
```

Notice the responsibilities:

- `profileService` performs the API operation.
- `useUpdateProfile` manages the mutation lifecycle.
- `setQueryData` synchronizes the shared cache.
- Components consume the hook.

For this example, the server returns the complete updated profile, so we can directly update the cache rather than making another GET request.

### **Step 5: Create the UI component**

```typescript
import { useState } from "react";
import { useProfile, useUpdateProfile } from "../hooks/useProfile";

export function ProfileForm() {
  const { data: profile, isPending } = useProfile();
  const updateProfile = useUpdateProfile();

  const [name, setName] = useState("");

  if (isPending) {
    return <p>Loading profile...</p>;
  }

  if (!profile) {
    return <p>Profile unavailable.</p>;
  }

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();

    const trimmedName = name.trim();

    // Client-side validation
    if (!trimmedName) {
      return;
    }

    updateProfile.mutate({
      name: trimmedName,
      email: profile.email
    });
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        value={name}
        onChange={event => setName(event.target.value)}
        placeholder={profile.name}
      />

      <button
        type="submit"
        disabled={updateProfile.isPending}
      >
        {updateProfile.isPending
          ? "Saving..."
          : "Save Profile"}
      </button>

      {updateProfile.isSuccess && (
        <p>Profile updated successfully!</p>
      )}

      {updateProfile.isError && (
        <p>Unable to update profile. Please try again.</p>
      )}
    </form>
  );
}
```

This example demonstrates the basic flow. A production form should initialize its editable fields from the loaded profile, validate all relevant fields, and avoid accidentally replacing existing values with incomplete form data.

## **3. What happens during each request stage?**

Let's examine the six important technical areas.

### **A. Client-side validation**

Validation should happen before sending the request.

```typescript
function validateProfile(name: string) {
  const errors: Record<string, string> = {};

  if (!name.trim()) {
    errors.name = "Name is required";
  }

  if (name.trim().length > 100) {
    errors.name = "Name is too long";
  }

  return errors;
}
```

Why validate on the frontend?

- Immediate feedback.
- Avoid unnecessary requests.
- Better user experience.
- Fewer invalid submissions.

But frontend validation is not security.

A malicious or modified client can bypass it. The backend must independently validate every important field.

### **B. Prevent duplicate requests**

Imagine the user clicks Save five times.

Without protection:

```plaintext
Click 1 → POST /profile
Click 2 → POST /profile
Click 3 → POST /profile
Click 4 → POST /profile
Click 5 → POST /profile
```

For ordinary form updates, disable the submit button while the mutation is pending:

```typescript
<button
  disabled={updateProfile.isPending}
  type="submit"
>
  Save
</button>
```

You can also use a synchronous ref lock for cases where multiple events might occur before React commits the next render.

```typescript
const submittingRef = useRef(false);

async function handleSave() {
  if (submittingRef.current) return;

  submittingRef.current = true;

  try {
    await updateProfile.mutateAsync(payload);
  } finally {
    submittingRef.current = false;
  }
}
```

**Senior-level distinction:** Disabling the button prevents many accidental duplicate submissions, but it does not guarantee exactly-once execution.

For important operations such as payments or order creation, use server-side idempotency keys and appropriate transaction handling.

### **C. Request cancellation with AbortController**

Consider a search screen:

```plaintext
User searches: React
       |
       v
Request A starts

User searches: Redux
       |
       v
Request B starts

Request B finishes first
       |
       v
Request A finishes later
```

If the older response overwrites the newer one, the UI becomes incorrect.

With TanStack Query, pass the supplied signal to `fetch`:

```typescript
useQuery({
  queryKey: ["search", searchTerm],

  queryFn: ({ signal }) =>
    fetch(`/api/search?q=${encodeURIComponent(searchTerm)}`, { signal }).then(
      (response) => {
        if (!response.ok) {
          throw new Error("Search failed");
        }

        return response.json();
      },
    ),

  enabled: Boolean(searchTerm.trim()),
});
```

Each search term has a different query key, so the results are kept separate.

Cancellation can save resources, but it isn't the only protection against stale responses. Correct query keys and response ownership are also essential.

### **D. Retry strategy with exponential backoff**

Temporary network failures can happen.

A simple exponential backoff schedule might be:

**Example retry timeline**

Initial request

0 ms

Retry 1

1 second

Retry 2

2 seconds

Retry 3

4 seconds

TanStack Query supports retry configuration:

```typescript
useQuery({
  queryKey: ["users"],
  queryFn: getUsers,

  retry: 3,

  retryDelay: (attempt) => Math.min(1000 * 2 ** attempt, 30_000),
});
```

However, don't blindly retry every request.

| Error                | Typical approach                      |
| -------------------- | ------------------------------------- |
| Network interruption | Retry selectively                     |
| HTTP 500             | Retry with limits                     |
| HTTP 429             | Respect `Retry-After` where available |
| HTTP 401             | Handle authentication/refresh         |
| HTTP 403             | Usually don't retry                   |
| HTTP 400             | Usually don't retry                   |
| HTTP 404             | Usually don't retry                   |

**Important:** TanStack Query's default retry behavior differs between queries and mutations. Mutations default to no retries. Avoid automatically retrying non-idempotent operations because the server might have completed the operation even if the response was lost.

### **E. Optimistic UI**

Sometimes waiting for the server response makes the application feel slow.

For example, a user changes their profile display name.

Traditional flow:

```plaintext
Click Save
   |
   v
Wait for server
   |
   v
Receive response
   |
   v
Update UI
```

Optimistic flow:

```plaintext
Click Save
   |
   v
Update UI immediately
   |
   v
Send API request
   |
   ├── Success → Confirm server data
   |
   └── Failure → Roll back or reconcile
```

For profile updates, optimistic updates can be implemented using `onMutate`, `onError` and `onSettled`.

But be careful: snapshot rollback can overwrite newer changes when multiple mutations overlap. For concurrent editing, use operation-specific reconciliation or server version checks.

### **F. Cache invalidation and synchronization**

Suppose a user updates their profile.

Several components may depend on the profile:

```plaintext
Profile Page
Dashboard
Header
Notifications
```

If the cache isn't updated or invalidated, some components can display stale data.

For example:

```typescript
queryClient.invalidateQueries({
  queryKey: ["profile"],
});
```

Or, if the mutation response contains the updated profile:

```typescript
queryClient.setQueryData(["profile", "me"], updatedProfile);
```

Choose based on the response:

- `setQueryData`: when you have authoritative updated data.
- `invalidateQueries`: when you want to refetch and reconcile with the server.

## **4. Common production problems and solutions**

| Problem                 | Why it happens                       | Solution                                 |
| ----------------------- | ------------------------------------ | ---------------------------------------- |
| Duplicate requests      | Multiple submissions                 | Pending state, request lock, idempotency |
| Race conditions         | Responses arrive out of order        | Query keys, cancellation, version checks |
| Stale cache             | Cache isn't synchronized             | Update or invalidate queries             |
| Network failure         | Connection interruption              | Bounded retries and clear feedback       |
| Unauthorized request    | Expired credentials                  | Authentication refresh flow              |
| Server validation error | Client and backend rules differ      | Display field-level server errors        |
| Component unmounts      | User navigates away                  | Cancel unnecessary requests              |
| Partial failure         | Some operations succeed, others fail | Explicit transaction/workflow design     |

## **5. Error handling: Error Boundary vs API errors**

This is a very common senior React interview question.

An Error Boundary does not automatically catch normal API errors.

| Error type                   | Appropriate handling          |
| ---------------------------- | ----------------------------- |
| API returns 400              | Form validation/error UI      |
| API returns 401              | Authentication flow           |
| API returns 500              | Query/mutation error UI       |
| Network unavailable          | Retry and connection feedback |
| Component render crashes     | Error Boundary                |
| Lazy component loading fails | Error Boundary                |
| Suspended component waiting  | Suspense fallback             |

For example:

```typescript
const {
  data,
  isPending,
  isError,
  error
} = useUsers();

if (isPending) return <UserSkeleton />;

if (isError) {
  return <ErrorMessage message={error.message} />;
}

return <UserList users={data} />;
```

Use Error Boundaries for rendering failures, not as a replacement for handling expected request failures.

## **6. How to debug a request lifecycle**

For senior developers, knowing how to debug the entire flow is as important as implementing it.

Use this investigation sequence:

1. **Browser Network tab:** Was the request sent? Was it sent more than once?
2. **Request payload:** Were the expected values submitted?
3. **Request headers:** Were credentials and content types correct?
4. **Response status:** Did the server return 2xx, 4xx or 5xx?
5. **Backend logs:** Did the backend receive and process the request?
6. **Database:** Was the intended data persisted?
7. **Query cache:** Did the cache receive the updated data?
8. **React DevTools:** Did the correct component update?
9. **Performance tools:** Was the delay network, server processing or rendering?

A useful production observability setup includes:

- Request/correlation IDs.
- Structured API errors.
- Backend latency metrics.
- Frontend request duration.
- Mutation failure rates.
- Query cache debugging.
- Error monitoring.

Avoid logging access tokens, passwords or sensitive personal information.

## **7. A production-oriented architecture**

Combining the previous topics—service layer, request deduplication, optimistic UI, error boundaries and feature-based architecture—gives us this structure:

```plaintext
src/
│
├── app/
│   ├── providers/
│   │   ├── QueryProvider.tsx
│   │   └── AuthProvider.tsx
│   ├── router/
│   └── App.tsx
│
├── shared/
│   ├── api/
│   │   ├── apiClient.ts
│   │   ├── apiError.ts
│   │   └── authInterceptor.ts
│   ├── components/
│   │   ├── ErrorBoundary.tsx
│   │   ├── Skeleton.tsx
│   │   └── ErrorMessage.tsx
│   └── hooks/
│
├── features/
│   └── profile/
│       ├── components/
│       │   └── ProfileForm.tsx
│       ├── hooks/
│       │   ├── useProfile.ts
│       │   └── useUpdateProfile.ts
│       ├── services/
│       │   └── profileService.ts
│       ├── schemas/
│       │   └── profileSchema.ts
│       └── types.ts
│
└── main.tsx
```

The complete flow becomes:

```plaintext
User Action
    |
    v
Client Validation
    |
    v
React Component
    |
    v
Custom Hook
    |
    v
TanStack Query Mutation
    |
    v
Service Layer
    |
    v
API Client
    |
    v
Backend Authentication + Validation
    |
    v
Database / External Service
    |
    v
API Response
    |
    v
Query Cache Update
    |
    v
React Re-render
```

## **8. Senior-level interview scenarios**

Try thinking through these production situations.

**Request lifecycle challenge**

0/5 answered

**1. The user clicks Save twice, and the first request times out. What if the server actually processed it?**

Send another request without checking

Use an idempotency key and reconcile the operation result

Assume the first request failed

**2. Two search requests finish in reverse order. How do you prevent stale UI?**

Always use the last response received

Use request identity/query keys and cancellation where appropriate

Ignore all API responses

**3. The API returns HTTP 500. Should the Error Boundary catch it automatically?**

Yes

No, handle it through query or mutation error state

Only when using Redux

**4. A profile update succeeds but the header still displays the old name. What should you investigate?**

CSS only

Whether the shared profile cache was updated or invalidated

Browser screen resolution

**5. Should every failed POST request be retried automatically?**

Yes, always

No, check idempotency and whether the operation may already have succeeded

Only after five seconds

Check answers

## **9. Interview-ready answer**

"When a user triggers an API operation, I manage the complete request lifecycle. First, I validate the input and prevent accidental duplicate submissions. Then a custom hook invokes the service layer, which uses a centralized API client to communicate with the backend. The backend authenticates and authorizes the request, validates the payload and performs the required operation.

On receiving the response, I update or invalidate the TanStack Query cache so all relevant components stay synchronized. I handle failures with structured errors, appropriate retry policies and user feedback. For search and navigation scenarios, I use cancellation and request identity to prevent stale responses. For suitable interactions, I use optimistic updates with rollback or reconciliation."

**The most important principle:**

A production-ready request lifecycle must handle both outcomes—not only what happens when an API succeeds, but also what happens when requests fail, overlap, time out, get repeated or return out of order.
