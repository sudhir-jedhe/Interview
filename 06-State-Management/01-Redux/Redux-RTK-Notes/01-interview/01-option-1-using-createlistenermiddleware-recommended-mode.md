# Option 1: Using createListenerMiddleware (Recommended Modern RTK)

### Option 1: Using `createListenerMiddleware` (Recommended Modern RTK)

Redux Toolkit includes `createListenerMiddleware` out-of-the-box. It provides type safety, cancellation controls, and access to `dispatch` and `getState`.

#### Step 1: Create the Error Handler Listener (`middleware/errorListener.js`)

```javascript
import {
  createListenerMiddleware,
  isRejectedWithValue,
} from "@reduxjs/toolkit";
import { toast } from "react-hot-toast"; // or react-toastify / Sonner

export const errorListenerMiddleware = createListenerMiddleware();

errorListenerMiddleware.startListening({
  // Match any rejected action that contains a payload (from rejectWithValue or RTK Query)
  matcher: isRejectedWithValue,
  effect: async (action, listenerApi) => {
    // 1. Extract error details from payload or error object
    const payload = action.payload;
    const status = payload?.status || action.error?.code;

    // 2. Ignore 401 Unauthorized if handled separately by auth refresh logic
    if (status === 401) {
      return;
    }

    // 3. Extract user-friendly error message
    const errorMessage =
      payload?.data?.message ||
      payload?.message ||
      action.error?.message ||
      "An unexpected error occurred. Please try again.";

    // 4. Trigger Toast Notification
    toast.error(errorMessage, {
      id: `error-${status || "generic"}`, // Prevent duplicate toasts for same status
      duration: 4000,
    });

    // Optional: Log error to monitoring tools like Sentry
    console.error(`[Global API Error] Action: ${action.type}`, payload);
  },
});
```

#### Step 2: Register Listener in Redux Store (`app/store.js`)

```javascript
import { configureStore } from "@reduxjs/toolkit";
import { errorListenerMiddleware } from "./middleware/errorListener";
import rootReducer from "./rootReducer";

export const store = configureStore({
  reducer: rootReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().prepend(errorListenerMiddleware.middleware),
});
```

---

