# Solution 3: Using reduce()

### **Solution 3: Using **`reduce()`

```javascript
function removeHoles(array) {
    return array.reduce((result, value) => {
        result.push(value);
        return result;
    }, []);
}
```

`reduce()` skips holes but visits explicit `undefined` values.

### **Comparison**

| Approach | Time | Extra space | Readability |
| -------- | ---- | ----------- | ----------- |
| for loop | O(n) | O(n)        | Very good   |
| filter   | O(n) | O(n)        | Very good   |
| reduce   | O(n) | O(n)        | Good        |

**Senior interview point:** `Object.hasOwn(array, index)` specifically checks for an own indexed property. This avoids accidentally treating an inherited indexed property as an actual array element.

## **4. Implement Fisher-Yates shuffle using an injectable random-number function for testing**

### **Problem**

Implement a shuffle function that:

- Returns a shuffled copy.
- Does not modify the original array.
- Uses the Fisher-Yates algorithm.
- Accepts an injectable random-number generator.
- Can produce predictable results in unit tests.

### **Solution**

```javascript
function shuffle(array, random = Math.random) {
    const result = [...array];

    for (let i = result.length - 1; i > 0; i--) {
        const randomValue = random();

        if (
            typeof randomValue !== 'number' ||
            randomValue < 0 ||
            randomValue >= 1 ||
            !Number.isFinite(randomValue)
        ) {
            throw new RangeError(
                'Random function must return a number in [0, 1)'
            );
        }

        const j = Math.floor(randomValue * (i + 1));

        [result[i], result[j]] = [result[j], result[i]];
    }

    return result;
}
```

### **Example 1: Normal shuffle**

```javascript
const numbers = [10, 20, 30, 40, 50];

const result = shuffle(numbers);

console.log(result);
// One possible shuffled result: [30, 50, 10, 40, 20]

console.log(numbers);
// [10, 20, 30, 40, 50]
```

The result varies because `Math.random()` produces different values.

### **Example 2: Predictable unit testing**

Inject a deterministic random function:

```javascript
const values = [0, 0, 0];

let index = 0;

const predictableRandom = () => values[index++];

const result = shuffle(
    [10, 20, 30, 40],
    predictableRandom
);

console.log(result);
// [20, 30, 40, 10]
```

### **Dry run**

Input:

```javascript
[10, 20, 30, 40]
```

Injected random values:

```javascript
[0, 0, 0]
```

| Iteration | i   | Random value | j   | Result             |
| --------- | --- | ------------ | --- | ------------------ |
| 1         | 3   | 0            | 0   | `[40, 20, 30, 10]` |
| 2         | 2   | 0            | 0   | `[30, 20, 40, 10]` |
| 3         | 1   | 0            | 0   | `[20, 30, 40, 10]` |

### **Why does Fisher-Yates work?**

At each iteration:

```javascript
const j = Math.floor(random() * (i + 1));
```

We select one uniformly random index between `0` and `i`, then swap the selected element with the element at position `i`.

After each iteration, the element at position `i` is finalized.

Every permutation has probability:

\\[ P = \frac{1}{n!} \\]

provided the random-number generator selects each index uniformly.

### **Complexity**

- Time: O(n)
- Extra space: O(n) because we copy the input.
- In-place version: O(1) auxiliary space.

### **Alternative: In-place shuffle**

```javascript
function shuffleInPlace(array, random = Math.random) {
    for (let i = array.length - 1; i > 0; i--) {
        const value = random();

        if (
            !Number.isFinite(value) ||
            value < 0 ||
            value >= 1
        ) {
            throw new RangeError('Invalid random value');
        }

        const j = Math.floor(value * (i + 1));

        [array[i], array[j]] = [array[j], array[i]];
    }

    return array;
}
```

This version modifies the original array.

**Interview takeaway:** Dependency injection makes random behavior testable. You can supply a deterministic random generator instead of relying on unpredictable `Math.random()` results.

## **5. Build a React table with 100,000 records, ID-based updates, search, and virtualization**

### **Real-world scenario**

Imagine building a customer-management dashboard with 100,000 customer records.

Requirements:

1. Display 100,000 records.
2. Search by customer name or ID.
3. Update a customer's active status using their ID.
4. Avoid rendering all 100,000 DOM rows.
5. Keep React state immutable.
6. Maintain good scrolling performance.

### **Recommended architecture**

**100,000 customer records**

React state

**Search and filtering**

useDeferredValue + useMemo

**Virtualized list**

Only visible rows are rendered

**ID-based immutable update**

Update only the matching customer object

We'll use `react-window` version 1.x and its `FixedSizeList` API.

### **Step 1: Install the virtualization library**

```bash
npm install react-window@1
```

### **Step 2: Generate 100,000 records**

```javascript
function createUsers(count) {
    return Array.from({ length: count }, (_, index) => ({
        id: index + 1,
        name: `Customer ${index + 1}`,
        email: `customer${index + 1}@example.com`,
        active: index % 2 === 0
    }));
}
```

### **Step 3: Create a memoized virtual row component**

```javascript
import React, { memo } from 'react';

const UserRow = memo(function UserRow({
    index,
    style,
    data
}) {
    const user = data.users[index];

    return (
        <div
            style={{
                ...style,
                display: 'grid',
                gridTemplateColumns: '100px 1fr 2fr 120px',
                alignItems: 'center',
                borderBottom: '1px solid #ddd',
                padding: '0 12px',
                boxSizing: 'border-box'
            }}
        >
            <span>{user.id}</span>

            <span>{user.name}</span>

            <span>{user.email}</span>

            <button
                onClick={() => data.onToggle(user.id)}
            >
                {user.active ? 'Active' : 'Inactive'}
            </button>
        </div>
    );
});

export default UserRow;
```

`React.memo` can prevent unnecessary row renders when the row's props remain unchanged.

### **Step 4: Build the main component**

```javascript
import React, {
    useState,
    useMemo,
    useCallback,
    useDeferredValue
} from 'react';

import { FixedSizeList } from 'react-window';
import UserRow from './UserRow';

function CustomerTable() {
    const [users, setUsers] = useState(
        () => createUsers(100_000)
    );

    const [search, setSearch] = useState('');

    // Keep typing responsive while filtering is deprioritized.
    const deferredSearch = useDeferredValue(search);

    // Filter only when the data or search value changes.
    const filteredUsers = useMemo(() => {
        const query = deferredSearch.trim().toLowerCase();

        if (!query) {
            return users;
        }

        return users.filter(user =>
            user.name.toLowerCase().includes(query) ||
            String(user.id).includes(query)
        );
    }, [users, deferredSearch]);

    // Update a customer by ID.
    const toggleUser = useCallback((id) => {
        setUsers(previous =>
            previous.map(user =>
                user.id === id
                    ? {
                        ...user,
                        active: !user.active
                    }
                    : user
            )
        );
    }, []);

    // Stable data object for the virtualized list.
    const itemData = useMemo(() => ({
        users: filteredUsers,
        onToggle: toggleUser
    }), [filteredUsers, toggleUser]);

    return (
        <div>
            <h2>Customer Management</h2>

            <input
                type="text"
                value={search}
                placeholder="Search by customer name or ID"
                onChange={event =>
                    setSearch(event.target.value)
                }
            />

            <p>
                Showing {filteredUsers.length} customers
            </p>

            <div
                style={{
                    display: 'grid',
                    gridTemplateColumns: '100px 1fr 2fr 120px',
                    padding: '12px',
                    fontWeight: 'bold'
                }}
            >
                <span>ID</span>
                <span>Name</span>
                <span>Email</span>
                <span>Status</span>
            </div>

            <FixedSizeList
                height={500}
                width="100%"
                itemCount={filteredUsers.length}
                itemSize={50}
                itemData={itemData}
                itemKey={(index, data) =>
                    data.users[index].id
                }
            >
                {UserRow}
            </FixedSizeList>
        </div>
    );
}

export default CustomerTable;
```

### **How does virtualization help?**

Without virtualization:

```plaintext
100,000 records
       |
       v
100,000 DOM rows
```

With virtualization:

```plaintext
100,000 records
       |
       v
Virtualized scrolling
       |
       v
Only visible rows + overscan rows
```

For a 500px viewport with 50px rows, approximately 10 rows are visible, plus any overscan rows configured by the library.

### **Step 5: Understand the performance characteristics**

| Operation             | Complexity   | Explanation                       |
| --------------------- | ------------ | --------------------------------- |
| Generate records      | O(n)         | Creates 100,000 objects           |
| Search                | O(n)         | Checks each customer              |
| Update using map      | O(n)         | Creates a new array               |
| Virtualized rendering | O(v)         | Renders visible rows and overscan |
| Lookup using Map      | O(1) average | Finds a record by ID              |

Here, `n` is the number of records and `v` is the number of visible rows plus overscan.

### **Step 6: How would you optimize this further?**

**A. Optimize search**

`useDeferredValue()` keeps typing responsive by allowing React to prioritize urgent updates. It does not eliminate the filtering work.

For more expensive searches:

- Use a Web Worker.
- Debounce search requests when appropriate.
- Use server-side search.
- Maintain search indexes for suitable data structures.

**B. Optimize record updates**

The `map()` implementation copies the array on every update. It is simple and correct, but costs O(n).

For more frequent updates, consider normalized state, an external store with record-level subscriptions, or a persistent data structure.

**C. Optimize data loading**

Do not necessarily load 100,000 records into the browser.

For large enterprise dashboards, consider:

- Server-side pagination.
- Server-side sorting.
- Server-side filtering.
- Fetching only the records required by the current view.

**D. Optimize rendering**

- Use virtualization.
- Use stable keys.
- Use memoized row components where beneficial.
- Avoid unnecessary object and callback recreation.
- Profile before introducing more complex optimizations.

### **Important senior-level interview distinction**

There are three different performance problems:

| Problem                     | Possible solution                     |
| --------------------------- | ------------------------------------- |
| Finding a customer          | Map/index lookup                      |
| Updating customer state     | Immutable updates or normalized state |
| Rendering 100,000 customers | Virtualization                        |

Solving one does not automatically solve the others.

