# Avoid Contradictory States (State Machines over Flag Soups)

The multi-boolean pattern represents a classic **impossible state bug**—where $n$ independent booleans create $2^n$ theoretical states, even if only 3 or 4 are valid in the real world.

Here is how each of the five state design principles translates into production code and interview evaluation criteria:

---

### 1. Avoid Contradictory States (State Machines over Flag Soups)

When tracking async lifecycles, multiple booleans allow catastrophic edge states: `isSubmitting && isSubmitted` (showing a spinner and a success badge concurrently) or `isSubmitting && isError` (retry attempts showing contradictory alerts).

```js
// ❌ Bug prone: 2^3 = 8 theoretical permutations, 4 of which are invalid
const [isSubmitting, setIsSubmitting] = useState(false);
const [isSubmitted, setIsSubmitted] = useState(false);
const [isError, setIsError] = useState(false);

//  Finite State Machine: Exactly one state at any time
type FormStatus = 'idle' | 'submitting' | 'success' | 'error';
const [status, setStatus] = useState<FormStatus>('idle');

// Discriminated union if metadata depends on status
type FormState =
  | { status: 'idle' }
  | { status: 'submitting' }
  | { status: 'success'; submittedAt: number }
  | { status: 'error'; error: Error };

```

- **Interview Signal:** Strong candidates immediately reach for string literal unions or discriminated unions for async state, eliminating impossible states by design rather than writing defensive `if (!isSubmitting && isError)` guards.

---

### 2. Group Related State Together

When two or more state variables invariably update at the exact same time, treating them as disparate primitives causes synchronization drift and fragmented re-renders.

```js
// ❌ Split state: High risk of updating one and forgetting the other
const [cursorX, setCursorX] = useState(0);
const [cursorY, setCursorY] = useState(0);

//  Grouped domain model
const [coordinates, setCoordinates] = useState<{ x: number; y: number }>({ x: 0, y: 0 });

// For non-trivial state transitions with coordinated business logic:
const [state, dispatch] = useReducer(formReducer, initialFormState);

```

- **Interview Signal:** Look at whether state updates represent atomic business actions (`dispatch({ type: 'SUBMIT_FAILED', error })`) or a waterfall of three separate `setX`, `setY`, `setZ` calls scattered across a callback.

---

### 3. Derive State Instead of Storing It (Single Source of Truth)

Storing computed values in local state creates duplication and synchronization bugs, typically leading to unnecessary `useEffect` calls to keep state in sync.

```js
// ❌ Stored redundant state: requires sync effects, creates stale renders
const [items, setItems] = useState<Item[]>([]);
const [filteredItems, setFilteredItems] = useState<Item[]>([]);
const [totalCount, setTotalCount] = useState(0);

//  Purely derived during render (memoized only if profiling dictates)
const [items, setItems] = useState<Item[]>([]);
const [searchQuery, setSearchQuery] = useState('');

const filteredItems = useMemo(
  () => items.filter((item) => item.name.includes(searchQuery)),
  [items, searchQuery]
);
const totalCount = filteredItems.length;

```

- **Interview Signal:** Redundant state and "syncing effects" (`useEffect(() => setFiltered(items.filter(...)), [items])`) are the clearest signs of brittle state architecture.

---

### 4. Keep State Local Where Possible

Lifting state prematurely is a common architectural misstep. Lifting state to a parent tree forces every child in that tree to re-render whenever the state changes.

```js
// ❌ Premature hoisting: Whole dashboard rerenders on every keystroke
function Dashboard() {
  const [searchFilter, setSearchFilter] = useState(""); // Only used by Table
  return (
    <>
      <Header />
      <AnalyticsChart />
      <DataTable filter={searchFilter} onFilterChange={setSearchFilter} />
    </>
  );
}

//  Co-located state: Push state down to the lowest common ancestor
function Dashboard() {
  return (
    <>
      <Header />
      <AnalyticsChart />
      <DataTable /> {/* Search state lives internally inside DataTable */}
    </>
  );
}
```

- **Interview Signal:** Candidates who default to global stores (Redux, Zustand, Context) for local UI concerns (e.g., accordions, dropdowns, input inputs) signal a lack of re-render and component tree boundary awareness.

---

### 5. Know Who Owns the State: Controlled vs. Uncontrolled

The distinction between who holds the ground truth—the DOM node or the React runtime—dictates performance and API composability.

| Pattern          | Owner                       | When to Use                                                                                         | Trade-off                                                                            |
| ---------------- | --------------------------- | --------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------ |
| **Controlled**   | React State                 | Dynamic input masking, instant validation on every keystroke, conditional multi-field dependencies. | Re-renders component on every keystroke; requires explicit synchronization handlers. |
| **Uncontrolled** | DOM (`useRef` / `FormData`) | Massive large-scale forms, simple submit-and-forget forms, non-real-time validation.                | Zero re-renders during typing; reads values imperatively on submit.                  |

```js
// Uncontrolled Form with FormData (Cleanest for standard forms)
function LoginForm({ onSubmit }: { onSubmit: (data: LoginPayload) => void }) {
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    onSubmit(Object.fromEntries(formData) as unknown as LoginPayload);
  };

  return (
    <form onSubmit={handleSubmit}>
      <input name="email" type="email" required />
      <input name="password" type="password" required />
      <button type="submit">Sign In</button>
    </form>
  );
}

```

- **Interview Signal:** Recognizing that simple forms do not need 15 `useState` hooks for every `<input>` demonstrates real-world balance between idiomatic React and platform standards.

Here is the unified implementation showing all 5 state design decisions working together in production code:

```js
import React, { useState, useReducer, useMemo, useRef } from 'react';

// ============================================================================
// 1. AVOID CONTRADICTORY STATES: Discriminated Union FSM
// ============================================================================
type FormStatus =
  | { status: 'idle' }
  | { status: 'submitting' }
  | { status: 'success'; orderId: string }
  | { status: 'error'; errorMessage: string };

type FormAction =
  | { type: 'SUBMIT_START' }
  | { type: 'SUBMIT_SUCCESS'; orderId: string }
  | { type: 'SUBMIT_FAILURE'; errorMessage: string }
  | { type: 'RESET' };

function formStatusReducer(state: FormStatus, action: FormAction): FormStatus {
  switch (action.type) {
    case 'SUBMIT_START':
      return { status: 'submitting' };
    case 'SUBMIT_SUCCESS':
      return { status: 'success', orderId: action.orderId };
    case 'SUBMIT_FAILURE':
      return { status: 'error', errorMessage: action.errorMessage };
    case 'RESET':
      return { status: 'idle' };
    default:
      return state;
  }
}

// ============================================================================
// 2. GROUP RELATED STATE TOGETHER: Co-locating interdependent fields
// ============================================================================
interface FilterState {
  category: string;
  minPrice: number;
  inStockOnly: boolean;
}

const initialFilters: FilterState = {
  category: 'all',
  minPrice: 0,
  inStockOnly: false,
};

interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  inStock: boolean;
}

interface ProductDashboardProps {
  products: Product[];
  onSubmitOrder: (productId: string, quantity: number) => Promise<{ orderId: string }>;
}

export function ProductDashboard({ products, onSubmitOrder }: ProductDashboardProps) {
  // 1 & 2: Status machine and grouped filter state
  const [submission, dispatchSubmission] = useReducer(formStatusReducer, { status: 'idle' });
  const [filters, setFilters] = useState<FilterState>(initialFilters);

  // ==========================================================================
  // 3. DERIVE STATE INSTEAD OF STORING IT: No redundant state or sync effects
  // ==========================================================================
  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      const matchCat = filters.category === 'all' || p.category === filters.category;
      const matchPrice = p.price >= filters.minPrice;
      const matchStock = !filters.inStockOnly || p.inStock;
      return matchCat && matchPrice && matchStock;
    });
  }, [products, filters]);

  // Derived counts calculated on the fly without extra useState/useEffect hooks
  const totalMatches = filteredProducts.length;
  const inStockMatches = useMemo(
    () => filteredProducts.filter((p) => p.inStock).length,
    [filteredProducts]
  );

  return (
    <div className="dashboard-container">
      {/* 4. KEEP STATE LOCAL: Filter bar controls its local inputs */}
      <FilterToolbar filters={filters} onFilterChange={setFilters} />

      <p className="summary-text">
        Showing {totalMatches} results ({inStockMatches} currently in stock)
      </p>

      {/* 5. CONTROLLED VS UNCONTROLLED: Uncontrolled checkout form */}
      <OrderSubmissionForm
        products={filteredProducts}
        submission={submission}
        onSubmit={async (productId, quantity) => {
          dispatchSubmission({ type: 'SUBMIT_START' });
          try {
            const res = await onSubmitOrder(productId, quantity);
            dispatchSubmission({ type: 'SUBMIT_SUCCESS', orderId: res.orderId });
          } catch (err: any) {
            dispatchSubmission({
              type: 'SUBMIT_FAILURE',
              errorMessage: err.message ?? 'Submission failed',
            });
          }
        }}
        onReset={() => dispatchSubmission({ type: 'RESET' })}
      />
    </div>
  );
}

// ============================================================================
// 4. KEEP STATE LOCAL: Pushing transient input state down
// ============================================================================
interface FilterToolbarProps {
  filters: FilterState;
  onFilterChange: React.Dispatch<React.SetStateAction<FilterState>>;
}

function FilterToolbar({ filters, onFilterChange }: FilterToolbarProps) {
  return (
    <div className="filter-toolbar">
      <select
        value={filters.category}
        onChange={(e) =>
          onFilterChange((prev) => ({ ...prev, category: e.target.value }))
        }
      >
        <option value="all">All Categories</option>
        <option value="electronics">Electronics</option>
        <option value="books">Books</option>
      </select>

      <label>
        Min Price:
        <input
          type="number"
          value={filters.minPrice}
          onChange={(e) =>
            onFilterChange((prev) => ({ ...prev, minPrice: Number(e.target.value) || 0 }))
          }
        />
      </label>

      <label>
        <input
          type="checkbox"
          checked={filters.inStockOnly}
          onChange={(e) =>
            onFilterChange((prev) => ({ ...prev, inStockOnly: e.target.checked }))
          }
        />
        In Stock Only
      </label>
    </div>
  );
}

// ============================================================================
// 5. CONTROLLED VS UNCONTROLLED: Uncontrolled Form with Native FormData
// ============================================================================
interface OrderSubmissionFormProps {
  products: Product[];
  submission: FormStatus;
  onSubmit: (productId: string, quantity: number) => Promise<void>;
  onReset: () => void;
}

function OrderSubmissionForm({
  products,
  submission,
  onSubmit,
  onReset,
}: OrderSubmissionFormProps) {
  const formRef = useRef<HTMLFormElement>(null);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const productId = formData.get('productId') as string;
    const quantity = Number(formData.get('quantity')) || 1;

    if (!productId) return;
    onSubmit(productId, quantity);
  };

  // Render transitions driven cleanly by the finite status machine
  if (submission.status === 'success') {
    return (
      <div className="alert success">
        <h3>Order Placed Successfully!</h3>
        <p>Confirmation Reference: {submission.orderId}</p>
        <button
          type="button"
          onClick={() => {
            formRef.current?.reset();
            onReset();
          }}
        >
          Place Another Order
        </button>
      </div>
    );
  }

  const isSubmitting = submission.status === 'submitting';

  return (
    <form ref={formRef} onSubmit={handleSubmit} className="order-form">
      {submission.status === 'error' && (
        <div className="alert error" role="alert">
          {submission.errorMessage}
        </div>
      )}

      <label htmlFor="productId">Select Product:</label>
      <select id="productId" name="productId" required disabled={isSubmitting}>
        <option value="">Choose item...</option>
        {products.map((p) => (
          <option key={p.id} value={p.id} disabled={!p.inStock}>
            {p.name} (${p.price}) {!p.inStock ? '— Out of Stock' : ''}
          </option>
        ))}
      </select>

      <label htmlFor="quantity">Quantity:</label>
      <input
        id="quantity"
        name="quantity"
        type="number"
        min="1"
        defaultValue="1"
        required
        disabled={isSubmitting}
      />

      <button type="submit" disabled={isSubmitting}>
        {isSubmitting ? 'Processing Order...' : 'Submit Order'}
      </button>
    </form>
  );
}

```
