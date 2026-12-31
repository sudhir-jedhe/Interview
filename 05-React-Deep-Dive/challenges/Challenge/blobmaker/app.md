***app.md***

```js
const outputCode = document.getElementById('css-code');

const sliders = document.querySelectorAll("input[type='range']");
sliders.forEach(function (slider) {
  slider.addEventListener('input', createBlob);
});

const inputs = document.querySelectorAll("input[type='number']");
inputs.forEach(function (inp) {
  inp.addEventListener('change', createBlob);
});

function createBlob() {
  const radiusOne = sliders[0].value;
  const radiusTwo = sliders[1].value;
  const radiusThree = sliders[2].value;
  const radiusFour = sliders[3].value;

  const blobHeight = inputs[0].value;
  const blobWidth = inputs[1].value;

  const borderRadius = `${radiusOne}% ${100 - radiusOne}% ${
    100 - radiusThree
  }% ${radiusThree}% / ${radiusFour}% ${radiusTwo}% ${100 - radiusTwo}% ${100 - radiusFour}%`;

  document.getElementById(
    'blob'
  ).style.cssText = `border-radius: ${borderRadius}; height: ${blobHeight}px; width: ${blobWidth}px`;

  outputCode.value = `border-radius: ${borderRadius};`;
}

document.getElementById('copy').addEventListener('click', function () {
  outputCode.select();
  document.execCommand('copy');
  alert('Code copied!');
});


```

# **React conversion: CSS Blob Generator**

Your vanilla JavaScript application generates an organic blob shape by changing four border-radius values and the blob's height and width.

In React, we should replace direct DOM manipulation with **controlled inputs, state, and declarative CSS styling**.

## **1. Understand the existing functionality**

| Input          | Purpose              |
| -------------- | -------------------- |
| Range slider 1 | Top-left radius      |
| Range slider 2 | Top-right radius     |
| Range slider 3 | Bottom-right radius  |
| Range slider 4 | Bottom-left radius   |
| Number input 1 | Blob height          |
| Number input 2 | Blob width           |
| Copy button    | Copies generated CSS |

The generated CSS uses the eight-value `border-radius` syntax:

```css
border-radius: 40% 60% 70% 30% / 30% 40% 60% 70%;
```

The first four percentages control horizontal radii; the four after `/` control vertical radii.

## **2. React implementation**

```javascript

import { useMemo, useState } from "react";

const initialValues = {
  radiusOne: 40,
  radiusTwo: 40,
  radiusThree: 60,
  radiusFour: 60,
  height: 250,
  width: 250
};

export default function BlobGenerator() {
  const [values, setValues] = useState(initialValues);
  const [copyStatus, setCopyStatus] = useState("");

  const updateValue = (name, value) => {
    setValues(prev => ({
      ...prev,
      [name]: Number(value)
    }));

    setCopyStatus("");
  };

  const borderRadius = useMemo(() => {
    const {
      radiusOne,
      radiusTwo,
      radiusThree,
      radiusFour
    } = values;

    return `${radiusOne}% ${100 - radiusOne}% ${
      100 - radiusThree
    }% ${radiusThree}% / ${
      radiusFour
    }% ${radiusTwo}% ${
      100 - radiusTwo
    }% ${100 - radiusFour}%`;
  }, [
    values.radiusOne,
    values.radiusTwo,
    values.radiusThree,
    values.radiusFour
  ]);

  const cssCode = `border-radius: ${borderRadius};`;

  const blobStyle = {
    borderRadius,
    height: `${values.height}px`,
    width: `${values.width}px`
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(cssCode);
      setCopyStatus("CSS copied successfully!");
    } catch {
      setCopyStatus("Unable to copy. Please copy the CSS manually.");
    }
  };

  const handleReset = () => {
    setValues(initialValues);
    setCopyStatus("");
  };

  return (
    <div className="blob-generator">

      <h2>CSS Blob Generator</h2>

      <div className="blob-preview">
        <div id="blob" style={blobStyle} />
      </div>

      <div className="controls">

        <h3>Border Radius</h3>

        {[
          ["radiusOne", "Radius 1"],
          ["radiusTwo", "Radius 2"],
          ["radiusThree", "Radius 3"],
          ["radiusFour", "Radius 4"]
        ].map(([name, label]) => (
          <div className="control" key={name}>
            <label>{label}: {values[name]}%</label>

            <input
              type="range"
              min="0"
              max="100"
              value={values[name]}
              onChange={e =>
                updateValue(name, e.target.value)
              }
            />
          </div>
        ))}

        <h3>Blob Dimensions</h3>

        <div className="control">
          <label>Height (px)</label>

          <input
            type="number"
            min="1"
            max="1000"
            value={values.height}
            onChange={e =>
              updateValue("height", e.target.value)
            }
          />
        </div>

        <div className="control">
          <label>Width (px)</label>

          <input
            type="number"
            min="1"
            max="1000"
            value={values.width}
            onChange={e =>
              updateValue("width", e.target.value)
            }
          />
        </div>

      </div>

      <div className="output">
        <h3>Generated CSS</h3>

        <textarea
          readOnly
          value={cssCode}
          rows={3}
        />

        <button onClick={handleCopy}>
          Copy CSS
        </button>

        <button onClick={handleReset}>
          Reset
        </button>

        {copyStatus && (
          <p role="status">{copyStatus}</p>
        )}
      </div>

    </div>
  );
}

```

## **3. CSS styling**

```css

.blob-generator {
  max-width: 650px;
  margin: 30px auto;
  padding: 20px;
  font-family: Arial, sans-serif;
}

.blob-preview {
  min-height: 320px;
  display: flex;
  justify-content: center;
  align-items: center;
  background: #f1f1f1;
  border-radius: 12px;
  overflow: hidden;
}

#blob {
  background: linear-gradient(135deg, #667eea, #764ba2);
  transition: border-radius 0.2s ease;
}

.controls {
  margin-top: 25px;
}

.control {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-bottom: 18px;
}

.control input[type="range"] {
  width: 100%;
}

.control input[type="number"] {
  padding: 8px;
}

.output {
  margin-top: 25px;
}

.output textarea {
  width: 100%;
  box-sizing: border-box;
  padding: 12px;
  resize: vertical;
}

button {
  margin: 10px 8px 0 0;
  padding: 10px 18px;
  cursor: pointer;
}

```

## **4. How the React architecture works**

**User changes slider or dimension**

**updateValue()**

Updates React state

**Calculate border-radius**

Derived from four radius values

**Blob preview**

Updates automatically

**CSS output**

Updates automatically

### **Important differences from vanilla JavaScript**

| Vanilla JavaScript       | React               |
| ------------------------ | ------------------- |
| `querySelectorAll()`     | Controlled inputs   |
| `addEventListener()`     | `onChange`          |
| `createBlob()`           | Derived state       |
| `style.cssText`          | JSX `style`         |
| `outputCode.value`       | Controlled textarea |
| `document.execCommand()` | Clipboard API       |
| Manual reset             | Reset React state   |

**Senior-level observation:** The border radius is derived data, so it should not have its own independent state. Store only the six user inputs and calculate the CSS from them. This avoids synchronization bugs.

## **5. Senior React interview questions based on this application**

1. Why should we use controlled inputs instead of `querySelectorAll()`?
2. Why is `borderRadius` derived data instead of separate state?
3. When would `useMemo` be unnecessary in this application?
4. How would you debounce slider updates if generating a complex SVG?
5. How would you add an undo/redo feature for blob configurations?
6. How would you save multiple custom blob shapes?
7. How would you export the generated blob as an SVG?
8. How would you synchronize blob configurations across multiple browser tabs?
9. How would you prevent invalid width and height values?
10. How would you optimize the application if it had 100 sliders and multiple live previews?

## **6. Advanced challenge**

**Scenario: Collaborative visual CSS editor**

Imagine four designers are editing the same blob shape.

- User A changes radius 1.
- User B changes radius 2.
- User C changes width.
- User D changes height.
- Changes synchronize through WebSockets.
- Users can undo and redo.
- Messages can arrive out of order.
- A user can disconnect and reconnect.
- Old configurations must never overwrite newer configurations.

**Interview question:** How would you design the React state, configuration versioning, WebSocket events, conflict resolution, and undo/redo architecture?

This is a useful progression from basic React state management to collaborative application architecture.

# **Senior React interview answers – CSS Blob Generator**

I'll answer each question with the practical implementation approach and the reasoning an interviewer expects from a senior React developer.

## **Part 1: Answers to the 10 questions**

### **1. Why use controlled inputs instead of&#x20;**`querySelectorAll()`**?**

Controlled inputs keep the UI synchronized with React state.

```javascript
const [radius, setRadius] = useState(40);

<input
  type="range"
  value={radius}
  onChange={e => setRadius(Number(e.target.value))}
/>
```

With `querySelectorAll()`, we manually read and modify DOM elements. React does not automatically know about those changes.

**Senior answer:** React state should be the source of truth. This improves predictability, validation, reusability, and testing.

### **2. Why is&#x20;**`borderRadius`**&#x20;derived data instead of separate state?**

Because it can be calculated entirely from the four radius inputs.

```javascript
const borderRadius = `
  ${r1}% ${100-r1}% ${100-r3}% ${r3}%
  /
  ${r4}% ${r2}% ${100-r2}% ${100-r4}%
`;
```

If we store both the four radius values and `borderRadius` in state, we have to keep them synchronized.

That creates unnecessary complexity and potential bugs.

**Senior answer:** Store source data, derive calculated values. This follows the single-source-of-truth principle.

### **3. When is&#x20;**`useMemo`**&#x20;unnecessary?**

In this application, generating one CSS string is inexpensive.

We can simply write:

```javascript
const borderRadius = calculateBorderRadius(values);
```

Use `useMemo` when:

- Calculations are expensive.
- Profiling shows meaningful performance costs.
- Referential stability is needed for memoized children or dependencies.

Do not use it for every variable.

**Senior answer:** `useMemo` is a performance optimization, not a requirement for correct rendering.

### **4. How would you debounce slider updates when generating a complex SVG?**

Separate immediate input state from expensive preview generation.

For example, the slider should update immediately, but the SVG generation should wait until the user stops moving it.

```javascript
function useDebouncedValue(value, delay = 300) {
  const [debouncedValue, setDebouncedValue] =
    useState(value);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => clearTimeout(timer);
  }, [value, delay]);

  return debouncedValue;
}
```

Usage:

```javascript
const previewValues = useDebouncedValue(values, 300);

const svg = useMemo(
  () => generateComplexSvg(previewValues),
  [previewValues]
);
```

This gives responsive controls while reducing expensive SVG generation.

For even more expensive rendering, use a Web Worker or schedule work with `requestAnimationFrame`, depending on the task.

### **5. How would you implement undo and redo?**

Maintain three values:

- `past`: previous configurations.
- `present`: current configuration.
- `future`: configurations available for redo.

```javascript
const initialHistory = {
  past: [],
  present: initialValues,
  future: []
};

function historyReducer(state, action) {
  switch (action.type) {
    case "UPDATE":
      return {
        past: [...state.past, state.present],
        present: {
          ...state.present,
          ...action.payload
        },
        future: []
      };

    case "UNDO":
      if (!state.past.length) return state;

      return {
        past: state.past.slice(0, -1),
        present: state.past[state.past.length - 1],
        future: [state.present, ...state.future]
      };

    case "REDO":
      if (!state.future.length) return state;

      return {
        past: [...state.past, state.present],
        present: state.future[0],
        future: state.future.slice(1)
      };

    default:
      return state;
  }
}
```

Use `useReducer` because history operations involve multiple related state changes.

For a production editor, also consider:

- Maximum history size.
- Grouping continuous slider movement into one undo action.
- Avoiding duplicate history snapshots.
- Persisting history when necessary.

### **6. How would you save multiple custom blob shapes?**

Use an array of configurations with unique IDs.

```javascript
const savedBlobs = [
  {
    id: "blob-1",
    name: "Organic Shape",
    config: {
      radiusOne: 40,
      radiusTwo: 60,
      radiusThree: 50,
      radiusFour: 70,
      width: 250,
      height: 250
    }
  },
  {
    id: "blob-2",
    name: "Rounded Shape",
    config: {
      radiusOne: 50,
      radiusTwo: 50,
      radiusThree: 50,
      radiusFour: 50,
      width: 300,
      height: 200
    }
  }
];
```

Storage choices:

| Storage          | Use case                              |
| ---------------- | ------------------------------------- |
| React state      | Current editing session               |
| localStorage     | Small local saved configurations      |
| IndexedDB        | Larger local projects                 |
| Backend database | User accounts and cross-device access |

Use stable IDs rather than array indexes for React keys.

### **7. How would you export the generated blob as SVG?**

SVG can represent the shape using a rectangle with the same border radius.

```javascript
function BlobSvg({ values, borderRadius }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={values.width}
      height={values.height}
      viewBox={`0 0 ${values.width} ${values.height}`}
    >
      <rect
        width="100%"
        height="100%"
        rx="45%"
        fill="#764ba2"
      />
    </svg>
  );
}
```

However, this example does not reproduce the exact eight-value CSS radius. For an exact export, use an SVG path generated from the CSS border-radius geometry, or export the CSS itself alongside an HTML preview.

For a simple CSS export, generate a downloadable `.css` file using a `Blob` and an object URL.

### **8. How would you synchronize configurations across browser tabs?**

Use:

- `localStorage` or IndexedDB for persistence.
- `BroadcastChannel` for real-time same-origin tab communication.
- A version number to reject stale updates.

Example:

```javascript
useEffect(() => {
  const channel = new BroadcastChannel("blob-editor");

  channel.onmessage = event => {
    const incoming = event.data;

    if (incoming.version > currentVersionRef.current) {
      currentVersionRef.current = incoming.version;
      setValues(incoming.config);
    }
  };

  return () => channel.close();
}, []);
```

This is illustrative: production code should also validate messages, handle version gaps, and update the version ref whenever local changes are committed.

For multiple devices or users, use a backend and WebSockets rather than relying on `BroadcastChannel`.

### **9. How would you prevent invalid width and height values?**

Validate at both the input and business-logic levels.

```javascript
function validateDimension(value) {
  const number = Number(value);

  return (
    Number.isInteger(number) &&
    number >= 1 &&
    number <= 1000
  );
}
```

Also:

```javascript
<input
  type="number"
  min="1"
  max="1000"
  value={width}
  onChange={e => setWidth(e.target.value)}
/>
```

Keep the raw input as a string while the user is typing if you need to support temporarily empty input. Convert and validate it before applying it to the preview.

HTML input constraints improve usability, but they are not a substitute for application-level validation.

### **10. How would you optimize 100 sliders and multiple live previews?**

I would avoid recalculating and rerendering every preview for every slider movement.

My approach:

1. Split sliders into reusable components.
2. Keep state close to the components that need it.
3. Use `React.memo` for expensive preview components where profiling justifies it.
4. Use stable props and callbacks when memoization is useful.
5. Debounce expensive SVG generation.
6. Use Web Workers for CPU-heavy calculations.
7. Render only visible previews if the collection is large.
8. Avoid updating unrelated configuration objects.

For example:

```javascript
const BlobPreview = React.memo(function BlobPreview({
  config
}) {
  const style = {
    width: config.width,
    height: config.height,
    borderRadius: calculateBorderRadius(config)
  };

  return <div style={style} />;
});
```

**Senior answer:** First profile the application, identify the expensive render or calculation, then optimize the specific bottleneck. Adding `React.memo` everywhere can introduce unnecessary complexity.

# **Part 2: Advanced challenge – Collaborative visual CSS editor**

This is a distributed-state-management problem, not just a React state-management problem.

The most important design decision is:

**The backend owns the authoritative configuration. React maintains a confirmed snapshot plus local pending changes.**

## **1. High-level architecture**

**React clients**

Designer A · Designer B · Designer C · Designer D

Confirmed state + pending operations + preview

REST API + WebSocket

**Node.js Collaboration Service**

Authentication · Validation · Conflict resolution · Versioning

**Database**

Configurations · Operations · Revisions · Audit history · Outbox

**WebSocket Event Publisher**

Publishes committed changes to connected designers

## **2. Design the shared configuration model**

Use a document with an overall revision and individual field versions.

```javascript
const blobDocument = {
  documentId: "blob-101",

  revision: 20,

  config: {
    radiusOne: {
      value: 40,
      version: 5
    },

    radiusTwo: {
      value: 60,
      version: 8
    },

    radiusThree: {
      value: 50,
      version: 3
    },

    radiusFour: {
      value: 70,
      version: 4
    },

    width: {
      value: 250,
      version: 2
    },

    height: {
      value: 250,
      version: 2
    }
  }
};
```

Why two types of versions?

| Version           | Responsibility                                     |
| ----------------- | -------------------------------------------------- |
| Document revision | Identifies the complete configuration state        |
| Field version     | Detects conflicting updates to a specific property |

This allows independent edits without unnecessarily rejecting them.

## **3. React state architecture**

Keep three separate concepts:

1. Confirmed server configuration.
2. Pending local operations.
3. Rendered configuration.

```javascript
const [confirmedConfig, setConfirmedConfig] = useState(null);

const [pendingOperations, setPendingOperations] =
  useState([]);

const displayedConfig = useMemo(() => {
  return pendingOperations.reduce(
    (config, operation) => ({
      ...config,
      [operation.field]: operation.value
    }),
    confirmedConfig?.config ?? {}
  );
}, [confirmedConfig, pendingOperations]);
```

This creates an optimistic UI.

When the user moves a slider, the preview can update immediately. The application sends an operation to the backend and later reconciles the confirmed state.

Do not treat optimistic state as committed server state.

## **4. Define an operation contract**

Every update should include an operation ID and expected field version.

Example: User A changes radius 1 from 40 to 55.

```javascript
{
  operationId: "op-101",

  documentId: "blob-101",

  actorId: "user-A",

  field: "radiusOne",

  value: 55,

  expectedFieldVersion: 5
}
```

The backend should:

1. Authenticate the user.
2. Verify edit permission.
3. Validate the field and value.
4. Check whether the operation ID was already processed.
5. Check the expected field version.
6. Atomically update the field and document revision.
7. Store the operation/audit record.
8. Publish a committed event.

Use a unique database constraint for operation IDs within the appropriate document or account scope.

## **5. Handle simultaneous edits**

Consider the four users:

| User | Field    | New value |
| ---- | -------- | --------- |
| A    | Radius 1 | 55        |
| B    | Radius 2 | 75        |
| C    | Width    | 300       |
| D    | Height   | 350       |

These are different fields, so they can be accepted independently if their expected field versions are valid.

Now consider User A and User B both changing `radiusOne`.

**Same-field conflict**

User A submits version 5 → 55

Accepted

User B submits version 5 → 65

Conflict

The field is now version 6. User B's expected version 5 is stale.

Backend conditional update:

```javascript
const result = await Blob.updateOne(
  {
    _id: documentId,
    "config.radiusOne.version": expectedVersion
  },
  {
    $set: {
      "config.radiusOne.value": newValue
    },
    $inc: {
      "config.radiusOne.version": 1,
      revision: 1
    }
  }
);
```

For production, write the operation record and outbox event in the same MongoDB transaction as the configuration update.

**Important distinction:** Different-field updates can be merged, but the complete configuration must still be validated. If a business rule involves multiple fields, update those fields under a shared document-level version or transaction.

## **6. WebSocket event architecture**

After committing a change, the backend publishes an event.

```javascript
{
  eventId: "event-101",

  documentId: "blob-101",

  revision: 21,

  operationId: "op-101",

  field: "radiusOne",

  value: 55,

  fieldVersion: 6,

  actorId: "user-A"
}
```

Each React client tracks its last applied document revision.

```javascript
function applyRemoteEvent(state, event) {
  if (event.revision <= state.revision) {
    return state;
  }

  if (event.revision !== state.revision + 1) {
    return {
      ...state,
      needsResync: true
    };
  }

  return {
    ...state,
    revision: event.revision,
    config: {
      ...state.config,
      [event.field]: {
        value: event.value,
        version: event.fieldVersion
      }
    }
  };
}
```

This is a simplified reducer. Production code should also account for local pending operations, event validation, and duplicate operation acknowledgements.

### **What if events arrive out of order?**

Suppose the server commits:

- Revision 21: radius 1 changes.
- Revision 22: width changes.
- Revision 23: height changes.

But the browser receives:

- Revision 23.
- Revision 21.
- Revision 22.

The client should not apply revision 23 as though revisions 21 and 22 had already been applied.

Instead:

1. Detect the missing revision.
2. Buffer incoming events if useful.
3. Request missing events or a fresh snapshot.
4. Replace the confirmed state with the recovered authoritative state.
5. Reconcile pending local operations.

WebSocket delivery is not a guarantee of ordered, durable event processing.

## **7. Undo and redo in a collaborative editor**

This is one of the most important senior-level topics.

A normal single-user editor can restore an earlier snapshot. A collaborative editor should generally use **compensating operations**.

Suppose:

- User A changes radius 1 from 40 to 55.
- User B changes radius 2 from 60 to 75.
- User A presses Undo.

Undo should revert User A's operation without reverting User B's unrelated change.

Original operation:

```javascript
{
  operationId: "op-101",
  field: "radiusOne",
  oldValue: 40,
  newValue: 55,
  resultingFieldVersion: 6
}
```

Undo operation:

```javascript
{
  operationId: "undo-101",
  originalOperationId: "op-101",
  field: "radiusOne",
  value: 40,
  expectedFieldVersion: 6
}
```

If another user has changed radius 1 since then, the undo must be rejected or explicitly reconciled.

### **Undo/redo rules**

- Undo creates a new committed operation.
- Redo creates another new operation.
- Never delete committed history.
- Undo should be scoped to the original operation.
- Validate the current field version before applying it.

For a continuous slider drag, group many intermediate values into one logical undo entry. Otherwise, a single drag could create hundreds of history entries.

## **8. Handle disconnection and reconnection**

Suppose User D loses connectivity while editing the blob.

When reconnecting:

1. Fetch the latest server snapshot.
2. Get the last known revision.
3. Retrieve missed events or use a fresh snapshot.
4. Identify locally pending operations.
5. Compare their expected field versions.
6. Submit valid operations.
7. Surface conflicts for stale operations.

Example pending operation:

```javascript
{
  operationId: "offline-101",
  field: "height",
  value: 400,
  expectedFieldVersion: 2
}
```

If height is now version 3, do not silently overwrite it.

The user should be shown the latest value and allowed to decide whether to submit a new change.

**Never upload the entire old configuration snapshot to replace the latest server configuration.**

## **9. What if an old browser tab sends a delayed update?**

Suppose:

1. Tab A loads revision 20.
2. Tab B updates the document to revision 21.
3. Tab A remains inactive.
4. Tab A resumes and submits an old update.

The backend checks the expected field version.

If that particular field has changed, the update fails with a conflict.

If another field changed but this field did not, the update can still be valid.

This is why field-level versioning is useful.

For more complex operations involving multiple fields, validate the overall document revision as well.

## **10. Database and event reliability**

For an enterprise application, I would use a transactional outbox.

Within one database transaction:

1. Update the blob document.
2. Increment its revision.
3. Store the operation record.
4. Store an outbox event.

A background publisher sends committed outbox events to the WebSocket infrastructure.

Why?

Without an outbox:

- The database update might succeed.
- The Node.js process might crash before publishing the WebSocket event.
- Other users may never learn about the committed update.

The outbox ensures the event can be retried.

Consumers must still handle duplicate delivery idempotently.

# **Part 3: Complete request lifecycle**

WebSocketDatabaseNode.js APIDesigner BDesigner AWebSocketDatabaseNode.js APIDesigner BDesigner A#chatgpt-mermaid-\_r_k27\_{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";font-size:16px;fill:rgb(13, 13, 13);}@keyframes edge-animation-frame{from{stroke-dashoffset:0;}}@keyframes dash{to{stroke-dashoffset:0;}}#chatgpt-mermaid-\_r_k27\_ .edge-animation-slow{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 50s linear infinite;stroke-linecap:round;}#chatgpt-mermaid-\_r_k27\_ .edge-animation-fast{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 20s linear infinite;stroke-linecap:round;}#chatgpt-mermaid-\_r_k27\_ .error-icon{fill:rgb(243, 243, 243);}#chatgpt-mermaid-\_r_k27\_ .error-text{fill:rgb(13, 13, 13);stroke:rgb(13, 13, 13);}#chatgpt-mermaid-\_r_k27\_ .edge-thickness-normal{stroke-width:1px;}#chatgpt-mermaid-\_r_k27\_ .edge-thickness-thick{stroke-width:3.5px;}#chatgpt-mermaid-\_r_k27\_ .edge-pattern-solid{stroke-dasharray:0;}#chatgpt-mermaid-\_r_k27\_ .edge-thickness-invisible{stroke-width:0;fill:none;}#chatgpt-mermaid-\_r_k27\_ .edge-pattern-dashed{stroke-dasharray:3;}#chatgpt-mermaid-\_r_k27\_ .edge-pattern-dotted{stroke-dasharray:2;}#chatgpt-mermaid-\_r_k27\_ .marker{fill:rgb(143, 143, 143);stroke:rgb(143, 143, 143);}#chatgpt-mermaid-\_r_k27\_ .marker.cross{stroke:rgb(143, 143, 143);}#chatgpt-mermaid-\_r_k27\_ svg{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";font-size:16px;}#chatgpt-mermaid-\_r_k27\_ p{margin:0;}#chatgpt-mermaid-\_r_k27\_ .actor{stroke:rgb(83, 154, 248);fill:rgb(222, 234, 251);stroke-width:1;}#chatgpt-mermaid-\_r_k27\_ rect.actor.outer-path[data-look="neo"]{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_k27\_ rect.note[data-look="neo"]{stroke:rgb(107, 198, 127);fill:rgb(243, 243, 243);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_k27\_ text.actor>tspan{fill:rgb(13, 13, 13);stroke:none;}#chatgpt-mermaid-\_r_k27\_ .actor-line{stroke:rgb(143, 143, 143);}#chatgpt-mermaid-\_r_k27\_ .innerArc{stroke-width:1.5;stroke-dasharray:none;}#chatgpt-mermaid-\_r_k27\_ .messageLine0{stroke-width:1.5;stroke-dasharray:none;stroke:rgb(97, 97, 97);}#chatgpt-mermaid-\_r_k27\_ .messageLine1{stroke-width:1.5;stroke-dasharray:2,2;stroke:rgb(97, 97, 97);}#chatgpt-mermaid-\_r_k27\_ [id$="-arrowhead"] path{fill:rgb(97, 97, 97);stroke:rgb(97, 97, 97);}#chatgpt-mermaid-\_r_k27\_ .sequenceNumber{fill:rgb(252, 252, 252);}#chatgpt-mermaid-\_r_k27\_ [id$="-sequencenumber"]{fill:rgb(97, 97, 97);}#chatgpt-mermaid-\_r_k27\_ [id$="-crosshead"] path{fill:rgb(97, 97, 97);stroke:rgb(97, 97, 97);}#chatgpt-mermaid-\_r_k27\_ .messageText{fill:rgb(13, 13, 13);stroke:none;}#chatgpt-mermaid-\_r_k27\_ .labelBox{stroke:rgba(0, 0, 0, 0.1);fill:rgb(252, 252, 252);filter:none;}#chatgpt-mermaid-\_r_k27\_ .labelText,#chatgpt-mermaid-\_r_k27\_ .labelText>tspan{fill:rgb(13, 13, 13);stroke:none;}#chatgpt-mermaid-\_r_k27\_ .loopText,#chatgpt-mermaid-\_r_k27\_ .loopText>tspan{fill:rgb(13, 13, 13);stroke:none;}#chatgpt-mermaid-\_r_k27\_ .sectionTitle,#chatgpt-mermaid-\_r_k27\_ .sectionTitle>tspan{fill:rgb(13, 13, 13);stroke:none;}#chatgpt-mermaid-\_r_k27\_ .loopLine{stroke-width:2px;stroke-dasharray:2,2;stroke:rgba(0, 0, 0, 0.1);fill:rgba(0, 0, 0, 0.1);}#chatgpt-mermaid-\_r_k27\_ .note{stroke:rgb(107, 198, 127);fill:rgb(243, 243, 243);}#chatgpt-mermaid-\_r_k27\_ .noteText,#chatgpt-mermaid-\_r_k27\_ .noteText>tspan{fill:rgb(13, 13, 13);stroke:none;font-weight:normal;}#chatgpt-mermaid-\_r_k27\_ .activation0{fill:rgb(243, 243, 243);stroke:hsl(0, 0%, 85.2941176471%);}#chatgpt-mermaid-\_r_k27\_ .activation1{fill:rgb(243, 243, 243);stroke:hsl(0, 0%, 85.2941176471%);}#chatgpt-mermaid-\_r_k27\_ .activation2{fill:rgb(243, 243, 243);stroke:hsl(0, 0%, 85.2941176471%);}#chatgpt-mermaid-\_r_k27\_ .actorPopupMenu{position:absolute;}#chatgpt-mermaid-\_r_k27\_ .actorPopupMenuPanel{position:absolute;fill:rgb(222, 234, 251);box-shadow:0px 8px 16px 0px rgba(0,0,0,0.2);filter:drop-shadow(3px 5px 2px rgb(0 0 0 / 0.4));}#chatgpt-mermaid-\_r_k27\_ .actor-man circle,#chatgpt-mermaid-\_r_k27\_ line{fill:rgb(222, 234, 251);stroke-width:2px;}#chatgpt-mermaid-\_r_k27\_ g rect.rect{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));stroke:rgb(83, 154, 248);}#chatgpt-mermaid-\_r_k27\_ .node .neo-node{stroke:rgb(83, 154, 248);}#chatgpt-mermaid-\_r_k27\_ [data-look="neo"].node rect,#chatgpt-mermaid-\_r_k27\_ [data-look="neo"].cluster rect,#chatgpt-mermaid-\_r_k27\_ [data-look="neo"].node polygon{stroke:url(#chatgpt-mermaid-\_r_k27\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_k27\_ [data-look="neo"].swimlane.cluster rect{filter:none;}#chatgpt-mermaid-\_r_k27\_ [data-look="neo"].node path{stroke:url(#chatgpt-mermaid-\_r_k27\_-gradient);stroke-width:1px;}#chatgpt-mermaid-\_r_k27\_ [data-look="neo"].node .outer-path{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_k27\_ [data-look="neo"].node .neo-line path{stroke:rgb(83, 154, 248);filter:none;}#chatgpt-mermaid-\_r_k27\_ [data-look="neo"].node circle{stroke:url(#chatgpt-mermaid-\_r_k27\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_k27\_ [data-look="neo"].node circle .state-start{fill:#000000;}#chatgpt-mermaid-\_r_k27\_ [data-look="neo"].icon-shape .icon{fill:url(#chatgpt-mermaid-\_r_k27\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_k27\_ [data-look="neo"].icon-shape .icon-neo path{stroke:url(#chatgpt-mermaid-\_r_k27\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_k27\_ :root{--mermaid-font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";}Both clients converge on revision 22Update radiusOne (expected v5)Update radiusTwo (expected v8)Validate and commit ARevision 21Validate and commit BRevision 22Publish committed eventsRevision 21 and 22Revision 21 and 22Reconcile confirmed stateReconcile confirmed state

# **Part 4: Recommended technology choices**

| Requirement          | Solution                       |
| -------------------- | ------------------------------ |
| React local state    | `useReducer`                   |
| Server state         | TanStack Query or RTK Query    |
| Real-time updates    | WebSocket / Socket.IO          |
| Concurrency          | Optimistic concurrency control |
| Persistence          | MongoDB                        |
| Reliable events      | Transactional outbox           |
| Undo/redo            | Operation history              |
| Large SVG generation | Web Worker                     |
| Offline recovery     | IndexedDB                      |
| Validation           | Zod or equivalent              |

## **Part 5: Senior interview summary**

A strong answer would be:

> I would model the blob as a shared, versioned document. React would maintain a confirmed server snapshot and a separate list of pending local operations.
>
> Every operation would have a unique ID, actor ID, field name, value, and expected field version.
>
> The backend would use optimistic concurrency control to accept independent field changes while rejecting conflicting updates to the same field.
>
> Every committed update would receive a monotonically increasing document revision. WebSocket messages would carry this revision so clients can detect duplicates, stale events, and missing events.
>
> Undo and redo would use compensating operations rather than restoring the entire old document. Offline operations would be reconciled against the latest server state.
>
> Finally, I would use a transactional outbox to reliably publish committed changes and ensure all connected clients eventually converge on the same authoritative configuration.

# **Part 6: Next challenge – collaborative editing under heavy load**

Advanced distributed systems

Imagine the CSS editor now has **100 designers editing the same blob simultaneously**.

Requirements:

1. Sliders generate updates continuously while dragging.
2. Each update triggers an expensive SVG rendering operation.
3. WebSocket messages arrive at different times.
4. Some users have slow internet connections.
5. The server receives thousands of updates per second.
6. Users must still have reliable undo/redo.
7. No committed update can be lost.
8. All clients must eventually converge to the same configuration.

**Interview question:** How would you design update batching, throttling, event ordering, backpressure, rendering optimization, and reliable persistence without losing committed changes?

This takes the problem from senior React architecture into real-time collaboration system design.

# **Advanced solution: Collaborative CSS editor with 100 simultaneous designers**

This problem combines React performance optimization, real-time collaboration, distributed concurrency, and reliable event processing.

The central design principle is:

**Separate temporary slider movement from committed document changes.**

A slider can generate dozens of intermediate values per second, but not every intermediate value needs to become a permanent database event.

We need two different pipelines:

1. **Preview pipeline:** Fast, temporary, optimized for responsiveness.
2. **Commit pipeline:** Durable, ordered, versioned, and recoverable.

## **1. High-level architecture**

**100 React clients**

Local slider state · SVG preview · Pending operations

**WebSocket Gateway**

Connection management · Authentication · Backpressure

**Collaboration Service**

Operation validation · Conflict detection · Revision assignment

**Durable event pipeline**

Transactional outbox · Event broker · Ordered processing

**Database**

Current document · Operation history · Snapshots

## **2. Separate preview updates from committed updates**

Imagine Designer A drags a slider from 40 to 80.

The browser may generate values:

```plaintext
40 → 42 → 45 → 48 → 52
   → 56 → 60 → 65 → 70 → 75 → 80
```

Persisting every value creates unnecessary load.

Instead:

| Update type                | Handling                    |
| -------------------------- | --------------------------- |
| Intermediate slider values | Local preview               |
| Preview synchronization    | Throttled/coalesced         |
| Final slider value         | Commit operation            |
| Database persistence       | Durable transaction         |
| Undo history               | Logical committed operation |

For example, preview updates can be sent at a controlled frequency, while the final value is explicitly committed when the user releases the slider.

**Important:** Throttling must never silently discard an already accepted committed operation.

## **3. Implement throttling and batching in React**

Use `requestAnimationFrame` for smooth local rendering and a separate throttle for network preview messages.

```javascript
function useSliderPreview(initialValue, sendPreview) {
  const [value, setValue] = useState(initialValue);

  const latestValueRef = useRef(initialValue);
  const frameRef = useRef(null);
  const lastSentRef = useRef(0);

  const updateValue = (nextValue) => {
    latestValueRef.current = nextValue;
    setValue(nextValue);

    if (frameRef.current !== null) return;

    frameRef.current = requestAnimationFrame(() => {
      frameRef.current = null;

      const now = performance.now();

      // At most one preview message every 100 ms.
      if (now - lastSentRef.current >= 100) {
        sendPreview(latestValueRef.current);
        lastSentRef.current = now;
      }
    });
  };

  useEffect(() => {
    return () => {
      if (frameRef.current !== null) {
        cancelAnimationFrame(frameRef.current);
      }
    };
  }, []);

  return { value, updateValue, latestValueRef };
}
```

This is a simplified preview mechanism. A production implementation also needs a trailing flush, pointer-release commit, and handling for disconnected sockets.

The key difference:

- `requestAnimationFrame` controls local rendering.
- Throttling controls preview network traffic.
- Explicit commit controls durable state.

## **4. Design a durable commit protocol**

Every committed operation needs a unique identity and a version precondition.

```javascript
{
  operationId: "op-1001",

  documentId: "blob-101",

  actorId: "designer-A",

  field: "radiusOne",

  value: 80,

  expectedFieldVersion: 5,

  type: "FIELD_UPDATE"
}
```

The server validates the operation and commits it atomically.

A successful acknowledgement might look like:

```javascript
{
  operationId: "op-1001",

  status: "COMMITTED",

  documentRevision: 101,

  fieldVersion: 6
}
```

The client should retain unacknowledged committed-intent operations in a durable local outbox, such as IndexedDB, until it receives a definitive acknowledgement or reconciliation response.

A network timeout is not proof that the operation failed. Retry with the same operation ID.

## **5. Event ordering and consistency**

Use a monotonically increasing document revision assigned by the authoritative server.

Example:

| Event           | Revision |
| --------------- | -------- |
| Radius 1 update | 101      |
| Width update    | 102      |
| Height update   | 103      |
| Radius 2 update | 104      |

Each client tracks:

```javascript
{
  lastAppliedRevision: 102
}
```

If revision 104 arrives before 103:

- Do not apply it as though the stream were complete.
- Buffer it temporarily.
- Request the missing event or a fresh snapshot.
- Resume from the recovered revision.

For multiple server instances, revision assignment must be coordinated by the authoritative document store or a partitioned event processor. A timestamp or random UUID does not establish a reliable total order.

**Scaling consideration:** Partition events by `documentId`, so all operations for one document are processed through the same logical ordering authority.

## **6. Handle backpressure and slow network connections**

Suppose one designer has a slow internet connection while the other 99 designers continue editing.

The system must prevent that client from accumulating an unlimited queue of preview messages.

Use separate queues:

| Queue             | Policy                                      |
| ----------------- | ------------------------------------------- |
| Preview updates   | Keep only the latest value per field        |
| Commit operations | Preserve every operation until acknowledged |
| Server events     | Replay from durable event history           |
| SVG rendering     | Keep the latest requested render            |

### **Example: Preview coalescing**

Instead of sending:

```plaintext
radiusOne = 41
radiusOne = 42
radiusOne = 43
radiusOne = 44
radiusOne = 45
```

Send only:

```plaintext
radiusOne = 45
```

for the preview stream.

But if the user performs three distinct committed operations, those operations must not be silently collapsed if they have separate business meaning or undo history.

### **Backpressure strategy**

1. Monitor the WebSocket buffered amount.
2. Stop sending low-priority previews when the buffer becomes large.
3. Retain only the latest preview value per field.
4. Resume preview transmission when the connection recovers.
5. Keep committed operations in a durable queue.
6. Reconnect and reconcile using the last acknowledged revision.

Illustrative browser-side check:

```javascript
function sendPreview(socket, message) {
  const MAX_BUFFER = 64 * 1024;

  if (socket.readyState !== WebSocket.OPEN) {
    return false;
  }

  if (socket.bufferedAmount > MAX_BUFFER) {
    return false;
  }

  socket.send(JSON.stringify(message));
  return true;
}
```

This deliberately drops a preview when overloaded. It must never be used to discard a committed operation.

On the server, also enforce:

- Per-user rate limits.
- Maximum message size.
- Maximum pending operations.
- Connection limits.
- Slow-consumer detection.
- Bounded queues and controlled disconnection.

## **7. Optimize expensive SVG rendering**

Imagine every update triggers an SVG with hundreds of paths and complex geometry.

Rendering all 100 designers' changes independently at maximum frequency is wasteful.

I would introduce a rendering pipeline.

```plaintext

Slider Input
    |
    v
Local React State
    |
    v
requestAnimationFrame
    |
    v
Latest Configuration Snapshot
    |
    v
Web Worker
    |
    v
SVG Geometry Generation
    |
    v
Version Validation
    |
    v
SVG Preview

```

### **Use a Web Worker**

Move CPU-heavy calculations away from the main UI thread.

```javascript
// svg.worker.js

self.onmessage = (event) => {
  const { renderId, config } = event.data;

  const svg = generateSvg(config);

  self.postMessage({
    renderId,
    svg
  });
};
```

React component:

```javascript
const latestRenderId = useRef(0);

useEffect(() => {
  const renderId = ++latestRenderId.current;

  worker.postMessage({
    renderId,
    config
  });
}, [config]);

useEffect(() => {
  worker.onmessage = (event) => {
    const { renderId, svg } = event.data;

    if (renderId !== latestRenderId.current) {
      return;
    }

    setSvgOutput(svg);
  };

  return () => {
    worker.terminate();
  };
}, [worker]);
```

The example assumes a worker instance managed elsewhere. In production, attach and detach the message listener correctly, and terminate the worker when its owning component or service is disposed.

### **Why use&#x20;**`renderId`**?**

Consider:

1. Render 101 starts.
2. Render 102 starts.
3. Render 102 completes first.
4. Render 101 completes later.

Without version validation, the old SVG could overwrite the latest preview.

The `renderId` ensures that only the latest requested render is accepted.

For even better performance:

- Cache generated geometry for unchanged configuration sections.
- Use SVG layers.
- Avoid rebuilding the entire DOM unnecessarily.
- Keep static SVG elements outside frequently updated components.
- Use `React.memo` selectively.
- Profile before introducing complex optimizations.

## **8. Design reliable persistence**

A critical requirement is:

**No committed update can be lost.**

Use a transactional database update and outbox pattern.

When a user commits an operation, one database transaction should:

1. Check operation idempotency.
2. Validate the expected field version.
3. Update the document.
4. Increment the document revision.
5. Save the operation history.
6. Insert an outbox event.

Conceptually:

```javascript
await session.withTransaction(async () => {
  // 1. Check whether operationId already exists.

  // 2. Validate the expected field version.

  // 3. Update document and increment revision.

  // 4. Store committed operation history.

  // 5. Insert outbox event.
});
```

The publisher reads pending outbox events and sends them to the event broker.

**Why transactional outbox?**

Database committed

Document update and event record exist

Publisher crashes

Event remains in outbox

Publisher retries

Event is delivered later

The event publisher can deliver duplicates. Consumers must deduplicate using event IDs or operation IDs.

Do not claim exactly-once delivery. A more realistic guarantee is:

- At-least-once event delivery.
- Idempotent processing.
- Atomic database commits.
- Durable recovery.

## **9. Undo and redo with 100 users**

Do not implement undo by restoring an old complete configuration.

That could overwrite changes made by other designers.

Instead, maintain an operation history.

Example:

```javascript
{
  operationId: "op-101",
  actorId: "designer-A",
  field: "radiusOne",
  oldValue: 40,
  newValue: 80,
  resultingFieldVersion: 6
}
```

Undo creates a new operation:

```javascript
{
  operationId: "undo-101",
  originalOperationId: "op-101",
  actorId: "designer-A",
  field: "radiusOne",
  value: 40,
  expectedFieldVersion: 6
}
```

The backend checks the current field version before applying the undo.

### **Important concurrency example**

1. Designer A changes radius 1 from 40 to 80.
2. Designer B changes radius 1 from 80 to 90.
3. Designer A presses Undo.

Designer A's undo should not blindly restore 40 because that would erase Designer B's newer edit.

The backend should return a conflict and allow the user to review the current value.

For collaborative editing, undo is an inverse operation subject to current concurrency rules.

## **10. Prevent thousands of updates from overwhelming the server**

I would use a combination of these strategies:

| Layer                 | Optimization                            |
| --------------------- | --------------------------------------- |
| React                 | Local state and selective rendering     |
| Browser               | `requestAnimationFrame`                 |
| Network               | Throttle and coalesce previews          |
| WebSocket gateway     | Backpressure and rate limits            |
| Collaboration service | Batch validation and updates where safe |
| Event broker          | Partition by document ID                |
| Database              | Atomic updates and appropriate indexes  |
| SVG engine            | Worker-based rendering and caching      |

### **Important distinction: batching versus merging**

Suppose a user changes:

```plaintext
radiusOne = 50
radiusOne = 60
radiusOne = 70
```

These can be coalesced into one preview value.

But if three independent users submit committed operations, do not automatically merge them into one arbitrary update. Each operation needs its own validation, outcome, and audit record.

Batching database work is acceptable only if each operation's semantics and idempotency are preserved.

## **11. What if all 100 designers edit the same slider?**

This is the hardest concurrency scenario.

For example, 100 users simultaneously change `radiusOne`.

I would not use unrestricted last-write-wins for committed updates because it silently loses user changes.

Instead, choose an explicit collaboration policy.

| Strategy               | Behavior                                               | Suitable use                        |
| ---------------------- | ------------------------------------------------------ | ----------------------------------- |
| Optimistic concurrency | Conflicting edits receive a conflict response          | Reliable document editing           |
| Field ownership lease  | One user temporarily controls a field                  | Design tools with exclusive editing |
| Last-write-wins        | Latest server-ordered value wins                       | Temporary previews only             |
| CRDT                   | Concurrent operations merge according to defined rules | Specialized collaborative editors   |

**My recommendation:** Use optimistic concurrency for committed values and last-write-wins for temporary previews.

For a highly collaborative editor, show presence information such as:

- Designer A is editing radius 1.
- Designer B is editing width.
- Designer C is editing height.

This helps avoid conflicts but is not a security or correctness mechanism.

A temporary field lease can also reduce contention, but it must have an expiry and fencing/version checks so that an expired editor cannot commit stale changes.

## **12. Guarantee that all clients eventually converge**

Use a combination of:

- Authoritative server snapshot.
- Monotonically increasing document revision.
- Durable event history.
- Idempotent event processing.
- Snapshot recovery.
- Pending-operation reconciliation.

Example:

```plaintext

Client A       Server       Client B
   |              |              |
   |-- Update ---->|              |
   |              |-- Commit     |
   |<-- Revision 101 ------------|
   |              |---- Event -->|
   |              |              |
   |              |<-- Update ---|
   |              |-- Commit     |
   |<-- Revision 102 ------------|
   |              |---- Event -->|
   |              |              |
   |       Both converge         |
   |       on revision 102       |

```

If Client A misses revision 102 because of a network disconnection, it must recover from the event history or request a new snapshot.

Never assume that reconnecting the WebSocket automatically restores missed messages.

### **Snapshot strategy**

For a long-running document, replaying millions of events is inefficient.

Create periodic snapshots:

```javascript
{
  documentId: "blob-101",

  revision: 10000,

  config: {
    radiusOne: 70,
    radiusTwo: 45,
    radiusThree: 60,
    radiusFour: 80,
    width: 300,
    height: 350
  }
}
```

A reconnecting client can:

1. Download the latest snapshot.
2. Read its revision.
3. Request events after that revision.
4. Apply events in sequence.
5. Reconcile pending operations.

# **Part 3: Production architecture and design decisions**

## **Recommended service responsibilities**

| Service               | Responsibility                          |
| --------------------- | --------------------------------------- |
| React editor          | UI and optimistic preview               |
| Preview manager       | Throttle and coalesce temporary changes |
| SVG worker            | Expensive geometry generation           |
| WebSocket gateway     | Connections and live delivery           |
| Collaboration service | Validation and concurrency              |
| Event broker          | Durable event distribution              |
| Persistence service   | Document and operation history          |
| Snapshot service      | Recovery and historical state           |

## **Key guarantees**

| Requirement               | Design                             |
| ------------------------- | ---------------------------------- |
| Responsive slider         | Local state + animation frames     |
| Reduced preview traffic   | Throttling and coalescing          |
| No stale SVG              | Render IDs                         |
| No lost committed updates | Transactional persistence          |
| Duplicate retries         | Idempotency keys                   |
| Out-of-order events       | Revision checks and replay         |
| Concurrent editing        | Field-level optimistic concurrency |
| Reliable undo             | Compensating operations            |
| Slow connections          | Bounded queues and backpressure    |
| Event recovery            | Snapshots + event history          |
| Client convergence        | Authoritative server state         |

## **Part 4: Interview-ready answer**

You can present this in an interview:

> I would separate the collaboration system into a preview pipeline and a durable commit pipeline.
>
> During slider movement, React updates local state immediately. `requestAnimationFrame` controls rendering frequency, while throttling and coalescing reduce preview network traffic. Expensive SVG generation runs in a Web Worker.
>
> When the user commits a change, the client sends an operation with a unique ID and expected field version. The collaboration service validates the operation and uses optimistic concurrency control to prevent stale updates.
>
> Each committed change receives a monotonically increasing document revision. Events are partitioned by document ID, and clients use revision checks to detect duplicates and missing events.
>
> For reliable persistence, I would use a transactional outbox, idempotent consumers, and durable event history. Slow clients would receive bounded queues, with preview messages coalesced and committed operations retained until acknowledged.
>
> Undo and redo would be implemented as compensating operations rather than restoring entire old snapshots. Reconnecting clients would recover from a snapshot and replay missed events.
>
> Finally, I would monitor rendering latency, event-processing lag, queue sizes, conflict rates, and WebSocket disconnections to ensure the system remains reliable under load.

## **Part 5: Additional senior-level production metrics**

These are useful when the interviewer asks how you would monitor the architecture.

| Metric                   | What it identifies             |
| ------------------------ | ------------------------------ |
| Preview latency          | Slow visual feedback           |
| SVG render duration      | Expensive rendering            |
| WebSocket buffered bytes | Slow consumers                 |
| Event processing lag     | Broker or consumer bottlenecks |
| Commit latency           | Database or API performance    |
| Conflict rate            | Excessive concurrent editing   |
| Outbox backlog           | Event publishing failures      |
| Snapshot recovery time   | Reconnection performance       |
| Duplicate operation rate | Retry/network behavior         |

**Final architectural lesson:** Preview traffic can be lossy and coalesced. Committed operations must be durable, idempotent, versioned, and recoverable. That distinction is what makes the system scalable without sacrificing correctness.

# **Next challenge: Multi-document collaboration**

Principal engineer level

Now increase the complexity.

A design organization has:

- 100 designers.
- 500 blob documents.
- 20 designers collaborating on each document.
- Shared reusable components.
- A document can contain multiple SVG layers.
- One layer can be reused by several documents.

**Scenario:**

Designer A updates a shared component. That component is used by 50 documents.

At the same time:

- Designer B edits one of those documents.
- Designer C edits another document.
- Designer D is offline and has an older copy.
- A component update is committed while some document renders are still running.

**Interview question:** How would you design dependency tracking, versioned shared components, cache invalidation, rendering consistency, and atomic publishing so that no document displays a mixture of incompatible component versions?

This introduces dependency graphs, immutable artifacts, version pinning, and distributed cache consistency.
