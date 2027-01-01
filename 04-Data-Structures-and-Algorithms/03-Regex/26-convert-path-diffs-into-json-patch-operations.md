# RFC 6902 Transformation Implementation

Transforming a flat path-diff map into standard **RFC 6902 JSON Patch** operations requires three main steps:

1. Converting dot paths into RFC 6901 JSON Pointer syntax (handling escaped `/` and `~` characters).
2. Inspecting the original base entity to differentiate between `add`, `replace`, and `remove` operations.
3. Sorting operations—specifically ensuring array removals execute in reverse index order so preceding removals don't invalidate subsequent target indices.

---

### RFC 6902 Transformation Implementation

```typescript
export type JsonPatchOperation =
  | { op: "add"; path: string; value: any }
  | { op: "replace"; path: string; value: any }
  | { op: "remove"; path: string };

type DiffMap = Map<string, any> | Record<string, any>;

// Sentinels or undefined values can represent deleted keys
export const REMOVED_FIELD = Symbol("REMOVED_FIELD");

/**
 * Escapes tokens according to RFC 6901:
 * '~' -> '~0'
 * '/' -> '~1'
 */
function escapePointerToken(token: string): string {
  return token.replace(/~/g, "~0").replace(/\//g, "~1");
}

/**
 * Checks if a property exists at a path in the original object.
 */
function hasOriginalProperty(base: any, segments: string[]): boolean {
  let curr = base;
  for (const segment of segments) {
    if (curr === null || typeof curr !== "object" || !(segment in curr)) {
      return false;
    }
    curr = curr[segment];
  }
  return true;
}

/**
 * Transforms a flat path-diff into an RFC 6902 Patch array.
 */
export function diffMapToJsonPatch(
  diffs: DiffMap,
  originalBase: Record<string, any>
): JsonPatchOperation[] {
  const entries = diffs instanceof Map ? Array.from(diffs.entries()) : Object.entries(diffs);
  const operations: JsonPatchOperation[] = [];

  for (const [dotPath, value] of entries) {
    const segments = dotPath.split(".");
    
    // Convert "user.profile.bio" -> "/user/profile/bio"
    const pointerPath = "/" + segments.map(escapePointerToken).join("/");
    const exists = hasOriginalProperty(originalBase, segments);

    if (value === REMOVED_FIELD || value === undefined) {
      if (exists) {
        operations.push({
          op: "remove",
          path: pointerPath,
        });
      }
    } else if (exists) {
      operations.push({
        op: "replace",
        path: pointerPath,
        value,
      });
    } else {
      operations.push({
        op: "add",
        path: pointerPath,
        value,
      });
    }
  }

  // Critical step: Sort array removals descending by index to maintain pointer validity
  return sortPatchOperations(operations);
}

/**
 * Ensures deletions in arrays execute in reverse index order.
 */
function sortPatchOperations(ops: JsonPatchOperation[]): JsonPatchOperation[] {
  return ops.sort((a, b) => {
    // If both are removals, sort descending
    if (a.op === "remove" && b.op === "remove") {
      return b.path.localeCompare(a.path, undefined, { numeric: true });
    }
    // Add / Replace can run standard order
    return a.path.localeCompare(b.path, undefined, { numeric: true });
  });
}

```

---

### Example Usage

```typescript
const originalUser = {
  name: "Jane Doe",
  contact: {
    email: "jane@old.com"
  },
  tags: ["admin", "editor", "viewer"]
};

// User edits email, deletes "viewer" (index 2), and adds a department field
const diffs = new Map<string, any>([
  ["contact.email", "jane@new.com"],
  ["tags.2", REMOVED_FIELD],
  ["profile.department", "Engineering"]
]);

const patches = diffMapToJsonPatch(diffs, originalUser);

console.log(patches);

```

#### Generated JSON Patch Payload

```json
[
  { "op": "replace", "path": "/contact/email", "value": "jane@new.com" },
  { "op": "add", "path": "/profile/department", "value": "Engineering" },
  { "op": "remove", "path": "/tags/2" }
]

```

---

### Sending to Backend

When submitting, use the standard `application/json-patch+json` content type:

```typescript
async function saveChanges(diffs: Map<string, any>) {
  const patches = diffMapToJsonPatch(diffs, originalUser);

  await fetch(`/api/users/${userId}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json-patch+json",
    },
    body: JSON.stringify(patches),
  });
}

```
