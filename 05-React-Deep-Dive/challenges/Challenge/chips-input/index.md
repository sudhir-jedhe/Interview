***index.md***

```js
const userInput = document.getElementById('userInput');
const chipTemplate = document.getElementById('chipTemplate');
const chipsDisplay = document.querySelector('.chips-display');
const form = document.querySelector('form');

class Chip {
  constructor(name = '') {
    const chip = chipTemplate.content.cloneNode(true);
    this.chip = chip.querySelector('.chip');
    this.chipName = this.chip.querySelector('.chip-name');
    this.chip.querySelector('.remove').addEventListener('click', this.onRemove);
    chipsDisplay.appendChild(this.chip);
    this.setName(name);
  }

  setName(name) {
    this.chipName.textContent = name;
    name === '' ? (this.chip.style.display = 'none') : (this.chip.style.display = 'inherit');
  }

  finalizeName() {
    this.chip.classList.add('finalized');
  }

  onRemove(e) {
    e.target.parentElement.remove();
  }
}

let chip = new Chip();

userInput.addEventListener('input', e => {
  chip.setName(e.target.value.trim());
});

form.addEventListener('submit', e => {
  userInput.value = '';
  chip.finalizeName();
  chip = new Chip();
  e.preventDefault();
});


```

This is a **Dynamic Chip Input Component** implemented using vanilla JavaScript.

It allows users to type text, preview it as a chip, and press Enter (form submit) to finalize the chip. Users can also remove finalized chips.

Let's understand the implementation, convert it into React, and then explore senior-level interview scenarios.

# **1. Understand the vanilla JavaScript implementation**

[Layout — Shopify Polaris React](https://images.openai.com/static-rsc-4/6qphIJTkgBpRwz3mZRkDwVF7QZObqtpYzELQXqFehvZcuevxdZyCRC_j-cHK7c-_YQaQm1XcXvj79RMMGib8CERC8deJlll94wMdZctyHk0o6wzj38UO8uEQAod3BlAVOn6zREi5GXc1MRm58uWO6yYwx6fQLlY6CVSDtsXHbUk?purpose=inline)

[polaris-react.shopify.com](https://polaris-react.shopify.com/design/layout?utm_source=chatgpt.com)

### **How it works**

1. Initially, an empty `Chip` object is created.
2. When the user types, `setName()` updates the preview chip.
3. When the user submits the form, `finalizeName()` adds the `finalized` class.
4. The input is cleared.
5. A new empty `Chip` is created for the next entry.
6. Clicking the remove button removes the chip from the DOM.

### **Important JavaScript concepts**

| Concept                  | Purpose                    |
| ------------------------ | -------------------------- |
| `class Chip`             | Encapsulates chip behavior |
| `cloneNode(true)`        | Clones the HTML template   |
| `textContent`            | Safely updates chip text   |
| `addEventListener`       | Registers events           |
| `finalizeName()`         | Changes chip state         |
| `parentElement.remove()` | Removes the chip           |

**Potential issue in the original code:** `onRemove(e)` is registered as an event handler, but the method uses `this` nowhere, so it works in this case. However, `e.target.parentElement.remove()` can fail if the user clicks an icon inside the remove button. Using `e.currentTarget.closest('.chip')?.remove()` is safer.

Also, the form should validate empty input and prevent duplicate chips.

# **2. Convert vanilla JavaScript into React**

React should manage chips through state rather than manually creating and removing DOM elements.

### **State architecture**

```plaintext
ChipInput
│
├── Input field
│
├── Current input value
│
└── ChipsDisplay
    ├── Chip
    ├── Chip
    └── Chip
```

### **React implementation**

```javascript

import React, { useState } from "react";
import "./ChipInput.css";

export default function ChipInput() {
  const [input, setInput] = useState("");
  const [chips, setChips] = useState([]);

  function handleInputChange(event) {
    setInput(event.target.value);
  }

  function handleSubmit(event) {
    event.preventDefault();

    const value = input.trim();

    if (!value) return;

    // Prevent duplicate chips
    const alreadyExists = chips.some(
      chip =>
        chip.name.toLowerCase() === value.toLowerCase()
    );

    if (alreadyExists) return;

    const newChip = {
      id: crypto.randomUUID(),
      name: value
    };

    setChips(previous => [...previous, newChip]);

    setInput("");
  }

  function removeChip(id) {
    setChips(previous =>
      previous.filter(chip => chip.id !== id)
    );
  }

  return (
    <div className="chip-container">
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={input}
          onChange={handleInputChange}
          placeholder="Enter a value and press Enter"
        />

        <button type="submit">
          Add
        </button>
      </form>

      <div className="chips-display">
        {chips.map(chip => (
          <div className="chip" key={chip.id}>
            <span className="chip-name">
              {chip.name}
            </span>

            <button
              type="button"
              className="remove"
              aria-label={`Remove ${chip.name}`}
              onClick={() => removeChip(chip.id)}
            >
              ×
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

```

### **CSS**

```css

.chip-container {
  max-width: 500px;
}

.chip-container form {
  display: flex;
  gap: 8px;
}

.chip-container input {
  flex: 1;
  padding: 10px;
}

.chips-display {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 16px;
}

.chip {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 6px 12px;
  border-radius: 20px;
  background: #e0e7ff;
}

.remove {
  border: none;
  cursor: pointer;
  background: transparent;
  font-size: 18px;
}

```

## **3. Important React concepts**

**Why use state instead of direct DOM manipulation?**

In vanilla JavaScript, we manually create, update, and remove DOM elements.

In React, state describes what the UI should display. When state changes, React reconciles the UI.

**Why use a functional state update?**

```javascript
setChips(previous => [...previous, newChip]);
```

This ensures the update uses the latest queued state, which is particularly useful when multiple updates happen close together.

**Why use a unique ID instead of the chip name as a key?**

Because names may be duplicated or edited. A stable ID lets React correctly identify each chip across renders.

# **4. Senior React interview questions**

| #   | Scenario-based question                                 | Concept tested         |
| --- | ------------------------------------------------------- | ---------------------- |
| 1   | How do you prevent duplicate chips?                     | Array validation       |
| 2   | How do you support editing an existing chip?            | State updates          |
| 3   | How do you implement Backspace to remove the last chip? | Keyboard events        |
| 4   | How do you support comma-separated chip creation?       | Input parsing          |
| 5   | How do you handle 10,000 chips?                         | Rendering optimization |
| 6   | How do you validate chips through an API?               | Async validation       |
| 7   | How do you prevent duplicate API requests?              | Request deduplication  |
| 8   | How do you implement undo/redo?                         | State history          |
| 9   | How do you persist chips after refreshing?              | Browser storage/API    |
| 10  | How do you synchronize chips across multiple tabs?      | BroadcastChannel       |

# **5. Advanced real-world scenario**

Imagine this chip input is used in an enterprise banking application for managing customer notification recipients.

Requirements:

1. Users can add thousands of email recipients.
2. Each recipient must be validated through an API.
3. Validation requests can return out of order.
4. Duplicate recipients must be prevented.
5. Users can edit or remove recipients.
6. Users can paste 500 email addresses at once.
7. Users can undo and redo changes.
8. Multiple browser tabs must synchronize recipient changes.
9. API validation results must not overwrite newer edits.
10. The form must remain responsive.

### **Architecture**

```plaintext
RecipientManager
│
├── RecipientInput
├── RecipientList
│   └── RecipientChip
├── ValidationService
├── useRecipientManager
├── useRecipientHistory
└── CrossTabSync
```

### **Important design decisions**

- Store recipients using stable IDs.
- Normalize email addresses before duplicate checks.
- Keep validation status separate from input text.
- Use a request ID or generation number to reject stale validation responses.
- Batch pasted recipients rather than firing hundreds of requests simultaneously.
- Use a bounded concurrency queue for validation.
- Use virtualization for very large recipient lists.
- Maintain undo/redo history as immutable snapshots or operations.
- Use the backend as the source of truth for persisted recipient lists.
- Use BroadcastChannel for same-browser tab notifications.

# **6. Senior-level coding challenge**

Consider this production scenario:

A user pastes 500 email addresses.

1. The frontend starts validating them.
2. The first 100 validations complete.
3. The user removes 20 recipients.
4. The user edits another 10 recipients.
5. Old API responses arrive for those removed and edited recipients.
6. The user clicks Save.
7. Some validation requests are still pending.

**Interview question:**

How would you guarantee that:

- Removed recipients never reappear?
- Old validation responses never overwrite edited recipients?
- Save does not include invalid or unvalidated recipients?
- Duplicate validation requests are avoided?
- The UI remains responsive?

This tests asynchronous state management, request cancellation, race-condition handling, and data consistency—important senior React interview topics.

# **Senior-level solution: Handling 500 email recipients with asynchronous validation**

I would solve this using **stable recipient IDs, per-recipient validation versions, request deduplication, bounded concurrency, and a save-time validation barrier**.

The most important principle is:

> An API response is allowed to update a recipient only if that recipient still exists and the response belongs to the recipient's latest version.

Cancellation helps reduce unnecessary work, but **version checking is the correctness mechanism**. An aborted request may still complete at the server or deliver a response.

## **1. Proposed architecture**

```plaintext
RecipientManager
│
├── RecipientInput
│   └── Paste 500 emails
│
├── RecipientList
│   └── RecipientChip
│
├── RecipientValidationManager
│   ├── Request Deduplication
│   ├── Concurrency Queue
│   ├── AbortController
│   └── Version Validation
│
├── RecipientHistory
│   └── Undo / Redo
│
└── SaveManager
    ├── Wait for validation
    ├── Validate current versions
    └── Submit valid recipients
```

## **2. Design the recipient data model**

Never use the email address itself as the identity of a recipient. An email can be edited, while the recipient's identity should remain stable.

```javascript
{
  id: "recipient-101",
  email: "user@example.com",
  version: 3,
  status: "validating",
  validationRequestId: "request-303",
  error: null
}
```

Possible validation states:

| Status       | Meaning                     |
| ------------ | --------------------------- |
| `pending`    | Waiting for validation      |
| `validating` | API request in progress     |
| `valid`      | Server accepted the address |
| `invalid`    | Server rejected the address |
| `error`      | Validation service failed   |

Every edit increments `version`.

For example:

```plaintext
Recipient R1
Email: old@example.com
Version: 1

User edits email

Recipient R1
Email: new@example.com
Version: 2
```

If the version-1 response arrives later, it must be ignored.

## **3. Handle removed recipients**

Suppose 500 recipients are submitted for validation.

The user removes 20 recipients while requests are running.

The removal operation should:

1. Remove the recipient from state.
2. Abort its active request if possible.
3. Remove its queued validation task.
4. Ensure any late response is ignored.

Example:

```javascript
function removeRecipient(id) {
  const controller = controllers.current.get(id);

  controller?.abort();

  controllers.current.delete(id);

  setRecipients(previous =>
    previous.filter(recipient => recipient.id !== id)
  );
}
```

Even if the API responds after cancellation, the recipient no longer exists in the state.

**Important:** Never recreate a recipient from an API response. Validation responses should only update existing recipients.

## **4. Handle edited recipients and stale API responses**

This is the most important race condition.

Imagine:

```plaintext
T1: Validate old@example.com (version 1)
T2: User edits to new@example.com (version 2)
T3: Validate new@example.com (version 2)
T4: New email validation succeeds
T5: Old email validation succeeds late
```

Without protection, the old response could overwrite the new result.

Use both a recipient version and a request ID.

```javascript
function applyValidationResult(
  recipients,
  recipientId,
  requestVersion,
  requestId,
  result
) {
  return recipients.map(recipient => {
    if (recipient.id !== recipientId) {
      return recipient;
    }

    if (recipient.version !== requestVersion) {
      return recipient;
    }

    if (recipient.validationRequestId !== requestId) {
      return recipient;
    }

    return {
      ...recipient,
      status: result.valid ? "valid" : "invalid",
      error: result.valid ? null : result.message
    };
  });
}
```

When editing:

```javascript
function editRecipient(id, newEmail) {
  controllers.current.get(id)?.abort();

  controllers.current.delete(id);

  setRecipients(previous =>
    previous.map(recipient =>
      recipient.id === id
        ? {
            ...recipient,
            email: newEmail,
            version: recipient.version + 1,
            validationRequestId: null,
            status: "pending",
            error: null
          }
        : recipient
    )
  );
}
```

The new validation request captures the updated version.

**Why use both version and request ID?**

- Version protects against responses for older recipient data.
- Request ID protects against multiple requests for the same version.

The reducer or state update is the final gate. Aborting a request alone is not sufficient.

## **5. Avoid duplicate validation requests**

Consider these recipients:

```plaintext
user@gmail.com
user@gmail.com
USER@gmail.com
```

After normalization, they represent the same email address.

Normalize before checking duplicates:

```javascript
function normalizeEmail(email) {
  return email.trim().toLowerCase();
}
```

Use a `Map` to track validation requests:

```javascript
const inFlight = new Map();

async function validateEmail(email) {
  const normalized = normalizeEmail(email);

  if (inFlight.has(normalized)) {
    return inFlight.get(normalized);
  }

  const request = api.post("/validate-email", {
    email: normalized
  });

  inFlight.set(normalized, request);

  try {
    return await request;
  } finally {
    if (inFlight.get(normalized) === request) {
      inFlight.delete(normalized);
    }
  }
}
```

This is request deduplication.

In production, also consider:

- Cache successful and negative results for a bounded period.
- Include validation policy/version in the cache key.
- Avoid caching temporary network failures as invalid email addresses.
- Handle shared in-flight requests carefully if one recipient is removed while another still depends on the same request.

For simplicity, this example does not implement cancellation of shared requests. A production validation manager should track individual consumers before aborting a shared request.

## **6. Control 500 concurrent validations**

Never launch 500 simultaneous HTTP requests.

Use a bounded concurrency queue.

For example:

```plaintext
500 recipients
      |
      v
Validation Queue
      |
      +---- Worker 1
      +---- Worker 2
      +---- Worker 3
      +---- Worker 4
      +---- Worker 5
      +---- Worker 6
      +---- Worker 7
      +---- Worker 8
      |
      v
Validation API
```

Set a concurrency limit such as 8, then tune it based on API capacity and latency.

A simple worker implementation:

```javascript
async function processBatch(items, limit, worker) {
  let nextIndex = 0;

  async function runWorker() {
    while (true) {
      const index = nextIndex++;

      if (index >= items.length) return;

      await worker(items[index]);
    }
  }

  const workers = Array.from(
    { length: Math.min(limit, items.length) },
    () => runWorker()
  );

  await Promise.all(workers);
}
```

Usage:

```javascript
await processBatch(
  recipientsToValidate,
  8,
  recipient => validateRecipient(recipient)
);
```

This controls concurrency, but a production queue should additionally support cancellation of queued jobs, retry policies, timeouts, and backpressure.

## **7. Handle Save while validation is still running**

This is where many implementations fail.

Suppose:

- 500 recipients were pasted.
- 100 are valid.
- 300 are still validating.
- 50 are invalid.
- 50 have not started validation.
- The user clicks Save.

The frontend must not submit the entire recipient array.

There are two important approaches.

### **Approach A: Disable Save until validation completes**

```javascript
const canSave =
  recipients.length > 0 &&
  recipients.every(
    recipient => recipient.status === "valid"
  );
```

```javascript
<button
  disabled={!canSave}
  onClick={handleSave}
>
  Save
</button>
```

This is simple, but users may have to wait without knowing how much work remains.

### **Approach B: Save with a validation barrier**

When the user clicks Save:

1. Stop accepting new edits temporarily, or establish a consistent snapshot.
2. Ensure all current recipients have completed validation.
3. Recheck recipient versions.
4. Reject invalid recipients.
5. Submit only the current validated snapshot.
6. Let the backend validate again before persisting.

Example:

```javascript
async function handleSave() {
  setIsSaving(true);

  try {
    // Prevent editing while this snapshot is being saved.
    const snapshot = recipientsRef.current.map(
      recipient => ({ ...recipient })
    );

    const pending = snapshot.filter(
      recipient => recipient.status === "pending" ||
                   recipient.status === "validating"
    );

    await validatePendingRecipients(pending);

    const latest = recipientsRef.current;

    const allValid =
      latest.length > 0 &&
      latest.every(
        recipient => recipient.status === "valid"
      );

    if (!allValid) {
      throw new Error(
        "Some recipients are invalid or not validated."
      );
    }

    const payload = latest.map(recipient => ({
      email: recipient.email
    }));

    await api.post("/recipients", {
      recipients: payload
    });

  } finally {
    setIsSaving(false);
  }
}
```

This is conceptual code. `recipientsRef` must be synchronized with the latest state, and editing must actually be disabled while saving.

A more robust implementation uses a reducer or validation manager to expose a promise for each current recipient version. The save operation waits for those exact versions, then verifies that the current collection has not changed.

**My production preference:** Use a save-time snapshot and freeze editing during submission. If editing must remain enabled, use a collection revision and restart the save barrier whenever the revision changes.

The backend must independently validate the submitted list. Frontend validation is never a security or data-integrity boundary.

## **8. Keep the UI responsive**

For 500 recipients, I would use:

| Problem                   | Solution                                          |
| ------------------------- | ------------------------------------------------- |
| 500 simultaneous requests | Bounded concurrency                               |
| Duplicate emails          | Normalize + Set                                   |
| Duplicate API requests    | In-flight request Map                             |
| Large list rendering      | Virtualization                                    |
| Frequent state updates    | Batch updates                                     |
| Expensive validation      | Backend validation                                |
| Repeated renders          | Component memoization where profiling supports it |
| Removed recipients        | Abort + remove from state                         |
| Edited recipients         | Increment version                                 |
| Stale responses           | Version + request ID                              |
| Slow API                  | Loading and progress indicators                   |

For example, show progress:

```plaintext
Recipients: 500

Validated: 100
Invalid: 20
Pending: 380

Validation progress: 20%
```

For a large list, use a virtualized list such as `react-window` or another suitable virtualizer. Only visible recipient chips need to be mounted.

Avoid putting all 500 recipient validation results into a frequently changing global context. Keep state close to the recipient manager, and subscribe individual rows to the data they need if rendering becomes expensive.

# **9. Complete validation state flow**

**Paste 500 email addresses**

**Normalize and remove duplicates**

**Add recipients with stable IDs and version 1**

**Bounded validation queue**

Maximum 8 active requests in this example

**Valid response**

Check ID + version + request ID

**Edit or removal**

Increment version or delete ID

**Save-time consistency check**

**Backend validation and persistence**

# **10. Important production edge cases**

### **Case 1: Removed recipient receives a late response**

Recipient ID no longer exists. Ignore the response. Never recreate the recipient.

### **Case 2: Edited recipient receives an old response**

Version mismatch. Ignore the response.

### **Case 3: Two identical email addresses are pasted**

Normalize and deduplicate before creating validation jobs.

### **Case 4: Validation API returns 500**

Mark the recipient as `error`, not `invalid`. A service failure does not prove the email is invalid.

### **Case 5: User clicks Save twice**

Disable duplicate submissions and use an idempotency key on the backend.

### **Case 6: User closes the browser during validation**

Unfinished validation can be resumed after reload if the recipient draft is persisted. Do not assume in-memory requests will survive a page refresh.

### **Case 7: Email is syntactically valid but cannot receive mail**

Distinguish syntax validation from domain or mailbox verification. Even a successful validation response cannot guarantee future email delivery.

# **11. Senior-level testing scenarios**

I would specifically test these cases:

| Test                            | Expected result                            |
| ------------------------------- | ------------------------------------------ |
| Remove recipient during request | Recipient stays removed                    |
| Edit recipient during request   | Old response ignored                       |
| Two identical emails            | One validation request                     |
| 500 pasted emails               | Concurrency never exceeds limit            |
| API returns out of order        | Latest version wins                        |
| Save with pending validation    | Save waits                                 |
| Save with invalid recipient     | Save rejected                              |
| API returns 500                 | Retryable error, not invalid               |
| Double-click Save               | One logical submission                     |
| Edit while saving               | Blocked or snapshot consistency maintained |

## **12. Interview-ready answer**

A strong answer in an interview would be:

> I would implement a centralized recipient validation manager rather than making every chip component responsible for its own API requests.
>
> Each recipient would have a stable ID, normalized email, version number, validation status, and request ID.
>
> I would use a bounded concurrency queue to process the 500 recipients, with request deduplication based on normalized email addresses.
>
> When a recipient is edited, I would increment its version and invalidate the previous validation request. When it is removed, I would abort its request where possible and remove it from the state.
>
> Every API response would be checked against the current recipient ID, version, and request ID before updating React state. This prevents stale responses from overwriting newer data.
>
> During Save, I would establish a consistent snapshot, wait for all current recipients to finish validation, reject invalid or unvalidated recipients, and submit only the validated snapshot. The backend would validate again and persist the list atomically.
>
> For performance, I would use batched state updates, bounded concurrency, virtualization, and avoid unnecessary component re-renders.

Senior-level takeaway

**Cancellation saves resources. Versioning guarantees correctness. Backend validation guarantees data integrity.**

## **Next advanced challenge**

Imagine the validation API is now distributed across three backend services:

1. Email syntax validation service.
2. Domain verification service.
3. Customer eligibility service.

The services sometimes disagree, return out of order, or become unavailable.

**How would you design a validation orchestration system that guarantees a recipient is saved only when all required validation policies have passed, without allowing stale service responses or partial validation results to corrupt the final recipient list?**
