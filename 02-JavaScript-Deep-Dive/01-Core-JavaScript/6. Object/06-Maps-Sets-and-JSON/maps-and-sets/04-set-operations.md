# Summary of the 7 New Methods

The ES2025 Set Methods specification adds all 7 standard mathematical set operations directly to `Set.prototype`, eliminating the need to convert sets back and forth to arrays with `[...set].filter(...)` or pull in utility libraries like Lodash.

### 1. Summary of the 7 New Methods

| Method                               | Return Type | Mathematical Definition | Equivalent Operation                                      |
| ------------------------------------ | ----------- | ----------------------- | --------------------------------------------------------- |
| **`setA.union(setB)`**               | `Set`       | $A \cup B$              | All unique elements from both `setA` and `setB`           |
| **`setA.intersection(setB)`**        | `Set`       | $A \cap B$              | Only elements present in **both** `setA` and `setB`       |
| **`setA.difference(setB)`**          | `Set`       | $A \setminus B$         | Elements in `setA` that are **not** in `setB`             |
| **`setA.symmetricDifference(setB)`** | `Set`       | $A \triangle B$         | Elements in **either** `setA` or `setB`, but **not both** |
| **`setA.isSubsetOf(setB)`**          | `boolean`   | $A \subseteq B$         | `true` if every element in `setA` is also in `setB`       |
| **`setA.isSupersetOf(setB)`**        | `boolean`   | $A \supseteq B$         | `true` if `setA` contains every element of `setB`         |
| **`setA.isDisjointFrom(setB)`**      | `boolean`   | $A \cap B = \emptyset$  | `true` if `setA` and `setB` share **zero** elements       |

---

### 2. Practical Examples

All returning methods are **non-mutating**—they return a brand-new `Set` instance and leave the original sets untouched.

#### Combining and Filtering Sets (`union`, `intersection`, `difference`, `symmetricDifference`)

```javascript
const frontendDevs = new Set(['Alice', 'Bob', 'Charlie']);
const backendDevs = new Set(['Charlie', 'Diana', 'Evan']);

// 1. Union: All developers across both teams
frontendDevs.union(backendDevs);
// Set(5) { 'Alice', 'Bob', 'Charlie', 'Diana', 'Evan' }

// 2. Intersection: Full-stack developers on both teams
frontendDevs.intersection(backendDevs);
// Set(1) { 'Charlie' }

// 3. Difference: Frontend-only developers (order matters!)
frontendDevs.difference(backendDevs);
// Set(2) { 'Alice', 'Bob' }

// 4. Symmetric Difference: Specialists on only one team (XOR)
frontendDevs.symmetricDifference(backendDevs);
// Set(4) { 'Alice', 'Bob', 'Diana', 'Evan' }

```

#### Relationship Checks (`isSubsetOf`, `isSupersetOf`, `isDisjointFrom`)

```javascript
const requiredPermissions = new Set(['read', 'write']);
const userPermissions = new Set(['read', 'write', 'delete']);
const bannedRoles = new Set(['guest', 'suspended']);

// 5. isSubsetOf: Does the user have at least the required permissions?
requiredPermissions.isSubsetOf(userPermissions); // true

// 6. isSupersetOf: Does userPermissions cover all requiredPermissions?
userPermissions.isSupersetOf(requiredPermissions); // true

// 7. isDisjointFrom: Ensure the user has zero banned roles
userPermissions.isDisjointFrom(bannedRoles); // true

```

---

### 3. Key Technical Details & Quirks

* **Works with Set-like objects (not just `Set`):** The argument passed to any of the 7 methods doesn't strictly have to be a `Set` instance—it only needs to be a **Set-like object** implementing `.size`, `.has()`, and `.keys()`. This means built-in `Map` instances (or custom immutable set wrappers) work directly:

```javascript
const activeIds = new Set([1, 2, 3]);
const userCache = new Map([[2, 'Bob'], [4, 'Diana']]);

activeIds.intersection(userCache); // Set(1) { 2 }

```

* **Plain Arrays do NOT work directly:** Arrays lack `.size` and `.has()`, so passing an Array throws a `TypeError`. Wrap arrays in `new Set(arr)` first:

```javascript
activeIds.union(new Set([3, 4])); // Set(4) { 1, 2, 3, 4 }

```

* **Performance optimization under the hood:** Engines optimize methods like `intersection()` and `isDisjointFrom()` by iterating over the *smaller* collection (`this.size` vs. `other.size`) and performing $O(1)$ `.has()` lookups against the larger one.
* **TypeScript support:** Available natively in TypeScript 5.5+ when `"lib": ["ESNext"]` or `"ES2025"` is configured in `tsconfig.json`.
