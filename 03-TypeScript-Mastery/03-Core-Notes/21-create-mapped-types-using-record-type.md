# Basic Record with Union Keys (Exhaustive Dictionaries)

TypeScript's built-in **`Record<Keys, Type>`** utility type is a shorthand mapped type that constructs an object type whose property keys are `Keys` and whose property values are `Type`.

Under the hood, TypeScript defines `Record` directly as a mapped type:

```typescript
type Record<K extends keyof any, T> = {
  [P in K]: T;
};

```

---

### 1. Basic `Record` with Union Keys (Exhaustive Dictionaries)

Using a string literal union as `Keys` enforces that **every** key in the union is present and matches the specified value type—preventing missing keys or typos at compile time:

```typescript
type Role = "admin" | "editor" | "viewer";

interface Permissions {
  canRead: boolean;
  canWrite: boolean;
  canDelete: boolean;
}

const rolePermissions: Record<Role, Permissions> = {
  admin: { canRead: true, canWrite: true, canDelete: true },
  editor: { canRead: true, canWrite: true, canDelete: false },
  viewer: { canRead: true, canWrite: false, canDelete: false }
  // Omitting any role (e.g., "viewer") or adding an unknown role throws a compile error
};

```

---

### 2. Combining `Record` with `Partial` for Optional Keys

Because `Record<K, T>` requires **all** keys in `K` to exist, wrap it in `Partial<...>` when only a subset of keys may be defined (such as sparse overrides or optional feature flags):

```typescript
type FeatureFlag = "darkMode" | "betaSearch" | "aiSummary";

// Every key is optional, and any provided key must be a boolean
const userOverrides: Partial<Record<FeatureFlag, boolean>> = {
  darkMode: true
};

```

---

### 3. Dynamic Lookup Maps & Normalized State (`Record<string, T>`)

When keys are dynamic IDs (such as normalized Redux/Zustand entity maps or API lookup dictionaries), pass `string` or `number` as the key type:

```typescript
interface Product {
  id: string;
  name: string;
  price: number;
}

const productsById: Record<string, Product> = {
  "prod-101": { id: "prod-101", name: "Mechanical Keyboard", price: 4500 },
  "prod-102": { id: "prod-102", name: "USB-C Dock", price: 3200 }
};

// Tip: Enable `noUncheckedIndexedAccess` in tsconfig.json so `productsById[id]`
// infers `Product | undefined` instead of blindly assuming `Product`.

```

---

### 4. Deriving Keys Dynamically with `keyof` or `typeof`

Combine `Record` with `keyof` or `as const` arrays to keep lookup tables synchronized with existing types automatically:

```typescript
const HTTP_STATUS = {
  OK: 200,
  NOT_FOUND: 404,
  SERVER_ERROR: 500
} as const;

type StatusName = keyof typeof HTTP_STATUS; // "OK" | "NOT_FOUND" | "SERVER_ERROR"

const statusMessages: Record<StatusName, string> = {
  OK: "Request succeeded",
  NOT_FOUND: "Resource could not be found",
  SERVER_ERROR: "Unexpected server failure"
};

```

---

### 5. `Record` vs. Custom Mapped Types (`[K in Keys]`)

While `Record<K, T>` is ideal for uniform key-to-value mappings, use an explicit mapped type when each property's value depends on its key or needs modifier control (`readonly`, `-?`):

| Use Case                                                  | Use `Record<K, T>`               | Use Custom Mapped Type (`{ [K in Keys]: ... }`)     |
| --------------------------------------------------------- | -------------------------------- | --------------------------------------------------- |
| **All keys share the exact same value type `T**`          | **Yes** (`Record<Role, string>`) | Unnecessary boilerplate                             |
| **Value type depends on each specific key `K**`           | **No**                           | **Yes** (`{ [K in keyof T]: () => T[K] }`)          |
| **Adding/removing `readonly` or `?` modifiers**           | Needs `Readonly<Record<...>>`    | **Yes** (`{ readonly [K in Keys]?: T }`)            |
| **Key remapping with `as` (e.g., `get${Capitalize<K>}`)** | **No**                           | **Yes** (`{ [K in Keys as`get${Capitalize}`]: T }`) |

```typescript
// Example where a custom mapped type goes beyond Record:
type EventMap = {
  login: { userId: string };
  logout: { timestamp: number };
};

// Each key maps to a handler expecting that specific key's payload
type EventHandlers = {
  [K in keyof EventMap as `on${Capitalize<K>}`]: (payload: EventMap[K]) => void;
};
// Result: { onLogin: (payload: { userId: string }) => void; onLogout: ... }

```

lookups from runtime undefined errors?" query="Explain how TypeScript's noUncheckedIndexedAccess compiler option affects Record<string, T> and index signatures with practical examples."/>

vs object vs {} in TypeScript" query="Compare Record<string, unknown>, object, {}, and Record<string, any> in TypeScript and when to use each for typing arbitrary objects."/>

In TypeScript (4.1+), combining **mapped types (`[K in keyof T]`)**, **key remapping (`as`)**, and **template literal types** lets you dynamically transform property names and types at the type level—keeping getters, setters, event emitters, and state actions automatically synchronized with your data models.

---

### 1. Generating Typed Getters and Setters (`get${Capitalize<K>}` / `set${Capitalize<K>}`)

Use `as` with `Capitalize<string & K>` (intersecting `K` with `string` excludes `number` and `symbol` keys) to generate strongly typed accessor methods from any state interface:

```typescript
interface UserState {
  name: string;
  age: number;
  isAdmin: boolean;
}

type Getters<T> = {
  [K in keyof T as `get${Capitalize<string & K>}`]: () => T[K];
};

type Setters<T> = {
  [K in keyof T as `set${Capitalize<string & K>}`]: (value: T[K]) => void;
};

type UserStore = UserState & Getters<UserState> & Setters<UserState>;

// Resulting generated type:
// {
//   name: string;
//   age: number;
//   isAdmin: boolean;
//   getName: () => string;
//   getAge: () => number;
//   getIsAdmin: () => boolean;
//   setName: (value: string) => void;
//   setAge: (value: number) => void;
//   setIsAdmin: (value: boolean) => void;
// }

```

---

### 2. Generating Event Handlers (`on${Capitalize<K>}Change` or `on${Capitalize<K>}`)

When building UI components or pub/sub event emitters, map an event payload dictionary into `on<Event>` callback props:

```typescript
interface PlayerEvents {
  play: { trackId: string; timestamp: number };
  pause: { reason: "user" | "buffer" };
  volumeChange: number;
  ended: void;
}

type EventHandlers<Events> = {
  [K in keyof Events as `on${Capitalize<string & K>}`]?: (
    payload: Events[K]
  ) => void;
};

// Usage in component props:
type AudioPlayerProps = {
  src: string;
} & EventHandlers<PlayerEvents>;

const props: AudioPlayerProps = {
  src: "/track.mp3",
  onPlay: ({ trackId, timestamp }) => console.log(trackId, timestamp),
  onVolumeChange: (vol) => console.log(vol.toFixed(2)),
  onEnded: () => console.log("Finished")
};

```

---

### 3. Filtering Out Keys While Remapping (`as ... extends ... ? ... : never`)

Returning `never` in the `as` clause filters properties out of the mapped type. This is ideal for generating setters only for writable fields (excluding `id` or `readonly` properties) or generating `on*Change` handlers only for non-function fields:

```typescript
interface ProductForm {
  readonly id: string;
  title: string;
  price: number;
  resetForm: () => void;
}

// 1. Generate `on<Field>Change` ONLY for non-function properties
type FieldChangeHandlers<T> = {
  [K in keyof T as T[K] extends Function
    ? never
    : `on${Capitalize<string & K>}Change`]: (newValue: T[K]) => void;
};

// Result:
// {
//   onIdChange: (newValue: string) => void;
//   onTitleChange: (newValue: string) => void;
//   onPriceChange: (newValue: number) => void;
//   (resetForm is excluded!)
// }

```

---

### 4. Extracting Original Property Names Back (`Uncapitalize` + `infer`)

You can reverse the transformation using conditional types with `infer` and `Uncapitalize`—for instance, converting an `EventHandlers` object back into its raw state shape:

```typescript
type StateFromGetters<T> = {
  [K in keyof T as K extends `get${infer Prop}`
    ? Uncapitalize<Prop>
    : never]: T[K] extends () => infer Return ? Return : never;
};

type ExtractedState = StateFromGetters<Getters<UserState>>;
// Result: { name: string; age: number; isAdmin: boolean }

```

---

### 5. Building a Runtime Proxy Factory Backed by the Mapped Type

Pair the mapped type with a small `Proxy` helper so TypeScript enforces every generated getter/setter at compile time without manual boilerplate at runtime:

```typescript
function createReactiveStore<T extends Record<string, unknown>>(initial: T) {
  const state = { ...initial };

  return new Proxy(state, {
    get(target, prop: string) {
      if (prop.startsWith("get") && prop.length > 3) {
        const key = prop[3].toLowerCase() + prop.slice(4);
        if (key in target) return () => target[key];
      }
      if (prop.startsWith("set") && prop.length > 3) {
        const key = prop[3].toLowerCase() + prop.slice(4);
        if (key in target) {
          return (val: unknown) => {
            (target as Record<string, unknown>)[key] = val;
          };
        }
      }
      return target[prop];
    }
  }) as T & Getters<T> & Setters<T>;
}

const store = createReactiveStore({ count: 0, label: "Clicks" });
store.setCount(5);
console.log(store.getCount()); // 5 (fully type-checked!)

```

---

### Key Syntax Building Blocks

| Utility / Keyword     | Role in Key Remapping                                           | Example                                           |
| --------------------- | --------------------------------------------------------------- | ------------------------------------------------- |
| **`as`**              | Renames or filters each mapped key `K`.                         | `[K in keyof T as`get${Capitalize}`]`             |
| **`string & K`**      | Narrows `keyof T` (`string                                      | number                                            | symbol`) to`string` so template literals compile cleanly. | ``on${Capitalize<string & K>}`` |
| **`Capitalize<S>`**   | Uppercases the first character of string literal `S`.           | `Capitalize<"userId">` $\rightarrow$ `"UserId"`   |
| **`Uncapitalize<S>`** | Lowercases the first character of string literal `S`.           | `Uncapitalize<"UserId">` $\rightarrow$ `"userId"` |
| **`never`**           | Drops the key completely from the resulting mapped object type. | `as K extends "id" ? never : K`                   |

In TypeScript (4.1+), combining **mapped types (`[K in keyof T]`)**, **key remapping (`as`)**, and **template literal types** lets you dynamically transform property names and types at the type level—keeping getters, setters, event emitters, and state actions automatically synchronized with your data models.

---

### 1. Generating Typed Getters and Setters (`get${Capitalize<K>}` / `set${Capitalize<K>}`)

Use `as` with `Capitalize<string & K>` (intersecting `K` with `string` excludes `number` and `symbol` keys) to generate strongly typed accessor methods from any state interface:

```typescript
interface UserState {
  name: string;
  age: number;
  isAdmin: boolean;
}

type Getters<T> = {
  [K in keyof T as `get${Capitalize<string & K>}`]: () => T[K];
};

type Setters<T> = {
  [K in keyof T as `set${Capitalize<string & K>}`]: (value: T[K]) => void;
};

type UserStore = UserState & Getters<UserState> & Setters<UserState>;

// Resulting generated type:
// {
//   name: string;
//   age: number;
//   isAdmin: boolean;
//   getName: () => string;
//   getAge: () => number;
//   getIsAdmin: () => boolean;
//   setName: (value: string) => void;
//   setAge: (value: number) => void;
//   setIsAdmin: (value: boolean) => void;
// }

```

---

### 2. Generating Event Handlers (`on${Capitalize<K>}Change` or `on${Capitalize<K>}`)

When building UI components or pub/sub event emitters, map an event payload dictionary into `on<Event>` callback props:

```typescript
interface PlayerEvents {
  play: { trackId: string; timestamp: number };
  pause: { reason: "user" | "buffer" };
  volumeChange: number;
  ended: void;
}

type EventHandlers<Events> = {
  [K in keyof Events as `on${Capitalize<string & K>}`]?: (
    payload: Events[K]
  ) => void;
};

// Usage in component props:
type AudioPlayerProps = {
  src: string;
} & EventHandlers<PlayerEvents>;

const props: AudioPlayerProps = {
  src: "/track.mp3",
  onPlay: ({ trackId, timestamp }) => console.log(trackId, timestamp),
  onVolumeChange: (vol) => console.log(vol.toFixed(2)),
  onEnded: () => console.log("Finished")
};

```

---

### 3. Filtering Out Keys While Remapping (`as ... extends ... ? ... : never`)

Returning `never` in the `as` clause filters properties out of the mapped type. This is ideal for generating setters only for writable fields (excluding `id` or `readonly` properties) or generating `on*Change` handlers only for non-function fields:

```typescript
interface ProductForm {
  readonly id: string;
  title: string;
  price: number;
  resetForm: () => void;
}

// 1. Generate `on<Field>Change` ONLY for non-function properties
type FieldChangeHandlers<T> = {
  [K in keyof T as T[K] extends Function
    ? never
    : `on${Capitalize<string & K>}Change`]: (newValue: T[K]) => void;
};

// Result:
// {
//   onIdChange: (newValue: string) => void;
//   onTitleChange: (newValue: string) => void;
//   onPriceChange: (newValue: number) => void;
//   (resetForm is excluded!)
// }

```

---

### 4. Extracting Original Property Names Back (`Uncapitalize` + `infer`)

You can reverse the transformation using conditional types with `infer` and `Uncapitalize`—for instance, converting an `EventHandlers` object back into its raw state shape:

```typescript
type StateFromGetters<T> = {
  [K in keyof T as K extends `get${infer Prop}`
    ? Uncapitalize<Prop>
    : never]: T[K] extends () => infer Return ? Return : never;
};

type ExtractedState = StateFromGetters<Getters<UserState>>;
// Result: { name: string; age: number; isAdmin: boolean }

```

---

### 5. Building a Runtime Proxy Factory Backed by the Mapped Type

Pair the mapped type with a small `Proxy` helper so TypeScript enforces every generated getter/setter at compile time without manual boilerplate at runtime:

```typescript
function createReactiveStore<T extends Record<string, unknown>>(initial: T) {
  const state = { ...initial };

  return new Proxy(state, {
    get(target, prop: string) {
      if (prop.startsWith("get") && prop.length > 3) {
        const key = prop[3].toLowerCase() + prop.slice(4);
        if (key in target) return () => target[key];
      }
      if (prop.startsWith("set") && prop.length > 3) {
        const key = prop[3].toLowerCase() + prop.slice(4);
        if (key in target) {
          return (val: unknown) => {
            (target as Record<string, unknown>)[key] = val;
          };
        }
      }
      return target[prop];
    }
  }) as T & Getters<T> & Setters<T>;
}

const store = createReactiveStore({ count: 0, label: "Clicks" });
store.setCount(5);
console.log(store.getCount()); // 5 (fully type-checked!)

```

---

### Key Syntax Building Blocks

| Utility / Keyword     | Role in Key Remapping                                           | Example                                           |
| --------------------- | --------------------------------------------------------------- | ------------------------------------------------- |
| **`as`**              | Renames or filters each mapped key `K`.                         | `[K in keyof T as`get${Capitalize}`]`            |
| **`string & K`**      | Narrows `keyof T` (`string                                      | number                                            | symbol`) to`string` so template literals compile cleanly. | ``on${Capitalize<string & K>}`` |
| **`Capitalize<S>`**   | Uppercases the first character of string literal `S`.           | `Capitalize<"userId">` $\rightarrow$ `"UserId"`   |
| **`Uncapitalize<S>`** | Lowercases the first character of string literal `S`.           | `Uncapitalize<"UserId">` $\rightarrow$ `"userId"` |
| **`never`**           | Drops the key completely from the resulting mapped object type. | `as K extends "id" ? never : K`                   |
