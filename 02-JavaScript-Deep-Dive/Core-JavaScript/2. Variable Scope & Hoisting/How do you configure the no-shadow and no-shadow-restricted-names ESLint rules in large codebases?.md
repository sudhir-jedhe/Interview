***How do you configure the no-shadow and no-shadow-restricted-names ESLint rules in large codebases?.md***

In large codebases, configuring variable shadowing rules prevents subtle bugs (like accidentally hiding outer helper functions, global objects, or state variables) while avoiding false positives on common patterns such as enum names, type parameters, and standard callback arguments.

---

### 1. The Two Shadowing Rules Explained

* **`no-shadow-restricted-names` (Zero-Tolerance Security Rule):** Disallows redefining/shadowing global built-ins and restricted keywords (such as `undefined`, `NaN`, `Infinity`, `arguments`, `eval`).
* **`no-shadow` (Scope Collision Rule):** Disallows declaring variables in inner scopes that share names with variables in outer enclosing scopes.

---

### 2. The TypeScript Pitfall (Crucial Prerequisite)

If you use TypeScript, the core ESLint `no-shadow` rule **must be disabled** and replaced with `@typescript-eslint/no-shadow`.

The core rule does not understand TypeScript constructs and will trigger false positives on:

* Enums (e.g., `enum Status { Active, Inactive }`)
* Generics / Type parameters (`<T>`)
* Interface & Type declarations

---

### 3. Production Configuration

#### A. Modern Flat Config (`eslint.config.js` / ESLint v9+)

```javascript
// eslint.config.js
import tsPlugin from '@typescript-eslint/eslint-plugin';
import tsParser from '@typescript-eslint/parser';

export default [
  {
    files: ['**/*.{ts,tsx,js,jsx}'],
    languageOptions: {
      parser: tsParser,
    },
    plugins: {
      '@typescript-eslint': tsPlugin,
    },
    rules: {
      // 1. Enforce strict rejection of overwriting restricted globals
      'no-shadow-restricted-names': 'error',

      // 2. Disable core ESLint rule (prevents TypeScript false positives)
      'no-shadow': 'off',

      // 3. Enable TypeScript-aware shadowing rule with production tuning
      '@typescript-eslint/no-shadow': [
        'error',
        {
          builtinGlobals: true,             // Flag shadowing of globals like 'fetch', 'event', 'status'
          hoist: 'all',                     // Check both functions and variables
          allow: [                          // Allow harmless conventional callback variable names
            'err',
            'error',
            'res',
            'resolve',
            'reject',
            'next',
            'cb',
            'item',
            'index',
          ],
          ignoreTypeValueShadow: true,      // Allow a type and a const to share a name
          ignoreFunctionTypeParameterNameValueShadow: true, // Allow param names in type definitions
        },
      ],
    },
  },
];

```

#### B. Legacy Configuration (`.eslintrc.cjs` / `.eslintrc.json`)

```json
{
  "parser": "@typescript-eslint/parser",
  "plugins": ["@typescript-eslint"],
  "rules": {
    "no-shadow-restricted-names": "error",
    "no-shadow": "off",
    "@typescript-eslint/no-shadow": [
      "error",
      {
        "builtinGlobals": true,
        "hoist": "all",
        "allow": ["err", "error", "res", "resolve", "reject", "next", "cb", "item", "index"],
        "ignoreTypeValueShadow": true,
        "ignoreFunctionTypeParameterNameValueShadow": true
      }
    ]
  }
}

```

---

### 4. Key Configuration Options Breakdown

| Option                                                 | Setting                  | Why It Matters in Large Codebases                                                                                                                                      |
| ------------------------------------------------------ | ------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **`builtinGlobals: true`**                             | **Recommended (`true`)** | Prevents developers from creating local variables named `status`, `name`, `event`, or `history`, which collide with browser/Node.js globals.                           |
| **`allow: [...]`**                                     | **Whitelist array**      | Prevents alert fatigue for standard async handlers (e.g., `new Promise((resolve, reject) => ...)` or `.catch(err => ...)`).                                            |
| **`ignoreTypeValueShadow: true`**                      | **`true` (TS only)**     | Permits the common TypeScript pattern where a Zod schema or interface shares an identifier with an exported type (`export const User = ...; export type User = ...;`). |
| **`ignoreFunctionTypeParameterNameValueShadow: true`** | **`true` (TS only)**     | Permits type signature parameter names like `type Fetcher = (url: string) => void;` without flagging outer `url` variables.                                            |

---

### 5. Migration Strategy for Legacy Monorepos

If enabling `@typescript-eslint/no-shadow` across a large repository produces hundreds of errors, use a phased adoption workflow:

1. **Step 1: Set to `'warn'` initially** in CI to prevent blocking builds while auditing occurrences.
2. **Step 2: Use ESLint Overrides** to enforce `'error'` strictly on new feature directories while grandfathering legacy folders:

```javascript
{
  files: ['src/features/new-module/**/*.ts'],
  rules: {
    '@typescript-eslint/no-shadow': 'error',
  },
}

```

1. **Step 3: Run automated lint fixes** or apply granular `allow` rules for recurring domain terms before switching the entire repo to `'error'`.

*****************

# **Configure&#x20;**`no-shadow`**&#x20;and&#x20;**`no-shadow-restricted-names`**&#x20;in Large JavaScript/TypeScript Codebases**

Your approach is mostly correct. These rules are useful in enterprise React applications because they help prevent accidental variable shadowing, naming collisions, and confusion between local variables and global objects.

There are a few important technical corrections:

1. `no-shadow-restricted-names` is not a general security rule. It prevents declarations using restricted names such as `undefined`, `NaN`, and `Infinity`.
2. `builtinGlobals: true` checks shadowing of built-in global variables, but it does not mean every browser or Node.js global is automatically protected.
3. In TypeScript projects, use `@typescript-eslint/no-shadow` instead of the core `no-shadow` rule for TypeScript files.
4. The `allow` option should be used carefully. Broad whitelists can hide genuine naming problems.

Let's build a practical ESLint 9 Flat Config.

## **1. Understand the two rules**

### **A.&#x20;**`no-shadow`

Prevents an inner-scope variable from reusing the name of a variable in an outer scope.

```
const userName = "Sudhir";

function getUser() {
  const userName = "Developer";

  return userName;
}
```

The inner `userName` shadows the outer `userName`.

**Scope relationship**

Outer scope

`userName = "Sudhir"`

Inner scope

`userName = "Developer"`

Shadows the outer variable.

**Potential naming collision**

The inner variable takes precedence when the identifier is resolved inside `getUser()`.

This is legal JavaScript, but ESLint can flag it because it may be confusing or accidental.

### **B.&#x20;**`no-shadow-restricted-names`

Prevents declarations that use restricted names.

```
const undefined = "some value"; // Error
const NaN = 100;                 // Error
const Infinity = 500;            // Error
```

These names have special significance in JavaScript.

For example:

```
console.log(undefined); // undefined
console.log(NaN);       // NaN
console.log(Infinity);  // Infinity
```

Redeclaring or shadowing these names can make code misleading.

**Important distinction:** `no-shadow-restricted-names` and `no-shadow` solve different problems. Enabling one does not replace the other.

## **2. Understand the difference between shadowing and redeclaration**

These concepts are related but are not the same.

### **Shadowing: same name in nested scopes**

```
const user = "Admin";

function getUser() {
  const user = "Customer"; // Shadowing
  return user;
}
```

This is what `no-shadow` detects.

### **Redeclaration: same name in the same scope**

```
function getUser() {
  const user = "Admin";
  const user = "Customer"; // SyntaxError
}
```

This is a redeclaration problem, not a shadowing problem. ESLint has a separate `no-redeclare` rule.

### **Shadowing a built-in global**

```
function calculate() {
  const Array = "custom array"; // Potentially confusing
  return Array;
}
```

With `builtinGlobals: true`, `no-shadow` reports shadowing built-in globals such as `Array`, `Object`, and `Number`.&#x20;

[image](https://www.google.com/s2/favicons?domain=https://eslint.org\&sz=32)

Pluggable JavaScript Linter+1

## **3. Important correction: restricted names vs. built-in globals**

Your description groups several names together, but ESLint treats them differently.

| Rule                                    | Examples                                                          | Purpose                                            |
| --------------------------------------- | ----------------------------------------------------------------- | -------------------------------------------------- |
| `no-shadow`                             | `user`, `count`, `Array`                                          | Detects names shadowing outer declarations         |
| `no-shadow` with `builtinGlobals: true` | `Array`, `Object`, `Number`                                       | Also detects shadowing built-in globals            |
| `no-shadow-restricted-names`            | `undefined`, `NaN`, `Infinity`, `eval`, `arguments`, `globalThis` | Prevents declarations using restricted identifiers |

For example:

```
// no-shadow-restricted-names

const undefined = 100; // Error
const NaN = 200;        // Error

// no-shadow with builtinGlobals: true

function process() {
  const Array = []; // Error
}
```

A useful distinction:

* `fetch`, `event`, `history`, and `status` are not all ECMAScript built-in globals.
* Some are browser globals, some are environment-specific, and some names may be ordinary application variables.
* To lint environment-specific names, configure the appropriate globals and verify how the selected rule and parser handle them.

Also, `no-shadow-restricted-names` is a naming-correctness rule, not a security rule. ESLint documents `globalThis`, `NaN`, `Infinity`, `undefined`, `eval`, and `arguments` as restricted names.&#x20;

[image](https://www.google.com/s2/favicons?domain=https://eslint.org\&sz=32)

Pluggable JavaScript Linter+1

## **4. Install dependencies**

For a modern ESLint 9 JavaScript + TypeScript project:

```
npm install --save-dev \
  eslint \
  @eslint/js \
  typescript \
  typescript-eslint \
  globals
```

The `typescript-eslint` package provides the parser, plugin, and recommended configurations through a single entry point.&#x20;

[image](https://www.google.com/s2/favicons?domain=https://typescript-eslint.io\&sz=32)

typescript-eslint+1

## **5. Production configuration: ESLint 9 Flat Config**

Create `eslint.config.mjs`:

```
import js from '@eslint/js';
import tseslint from 'typescript-eslint';
import globals from 'globals';

export default [
  // 1. Global ignores
  {
    ignores: [
      'dist/**',
      'build/**',
      'coverage/**',
      'node_modules/**',
    ],
  },

  // 2. JavaScript configuration
  {
    files: ['**/*.{js,jsx,mjs,cjs}'],

    languageOptions: {
      globals: {
        ...globals.browser,
        ...globals.node,
      },
    },

    rules: {
      ...js.configs.recommended.rules,

      // Prevent restricted identifiers
      'no-shadow-restricted-names': 'error',

      // Detect nested variable shadowing
      'no-shadow': [
        'error',
        {
          builtinGlobals: true,
          hoist: 'all',
          allow: [],
        },
      ],
    },
  },

  // 3. TypeScript configuration
  {
    files: ['**/*.{ts,tsx,mts,cts}'],

    extends: [
      js.configs.recommended,
      ...tseslint.configs.recommended,
    ],

    rules: {
      'no-shadow-restricted-names': 'error',

      // Disable core rule for TypeScript
      'no-shadow': 'off',

      // Enable TypeScript-aware rule
      '@typescript-eslint/no-shadow': [
        'error',
        {
          builtinGlobals: true,
          hoist: 'all',
          allow: [],
          ignoreTypeValueShadow: true,
          ignoreFunctionTypeParameterNameValueShadow: true,
        },
      ],
    },
  },
];
```

This configuration intentionally separates JavaScript and TypeScript files.

**Why?**

* JavaScript uses ESLint's core `no-shadow`.
* TypeScript uses `@typescript-eslint/no-shadow`.
* Both use `no-shadow-restricted-names`.
* TypeScript's extension rule understands TypeScript-specific declarations and namespaces.

The typescript-eslint documentation explicitly recommends disabling the core rule when using its extension rule to avoid incorrect reports.&#x20;

[image](https://www.google.com/s2/favicons?domain=https://typescripteslint.com\&sz=32)

typescript-eslint+1

### **Important options explained**

| Option                                       | Configuration | Meaning                                         |
| -------------------------------------------- | ------------- | ----------------------------------------------- |
| `builtinGlobals`                             | `true`        | Also check shadowing of built-in globals        |
| `hoist`                                      | `'all'`       | Check shadowing regardless of declaration order |
| `allow`                                      | `[]`          | No exceptions for specific names                |
| `ignoreTypeValueShadow`                      | `true`        | Ignore permitted type/value namespace overlaps  |
| `ignoreFunctionTypeParameterNameValueShadow` | `true`        | Ignore function-type parameter name overlaps    |

**A note about&#x20;**`hoist: 'all'`**:** This is stricter than the default. It detects shadowing even when the outer declaration appears later in the source. The TypeScript extension also supports additional hoisting modes such as `types` and `functions-and-types`.&#x20;

[image](https://www.google.com/s2/favicons?domain=https://typescripteslint.com\&sz=32)

typescript-eslint+1

## **6. Important TypeScript-specific behavior**

This is where many configurations become confusing.

### **A. Type and value namespaces**

TypeScript allows a type and a value to share a name in certain situations.

```
type User = {
  id: number;
  name: string;
};

const User = {
  id: 1,
  name: 'Sudhir',
};
```

This is valid TypeScript because types and values occupy different namespaces.

With:

```
ignoreTypeValueShadow: true
```

the TypeScript-aware rule ignores this kind of overlap.

This option defaults to `true`, and it is generally reasonable to keep it enabled.&#x20;

[image](https://www.google.com/s2/favicons?domain=https://typescripteslint.com\&sz=32)

typescript-eslint+1

### **B. Function type parameter names**

```
const userId = 100;

type UserFetcher = (
  userId: string
) => typeof userId;
```

The `userId` inside the function type is a parameter binding, not an ordinary nested application variable.

With:

```
ignoreFunctionTypeParameterNameValueShadow: true
```

this naming pattern is ignored.

### **C. Enum members: an important correction**

Your original explanation suggests that TypeScript-aware `no-shadow` prevents false positives on enums.

That needs qualification: the TypeScript rule understands enums, but it can intentionally report enum members that shadow outer variables.

```
const ACTIVE = 100;

enum Status {
  ACTIVE = 1,
  INACTIVE = 2,
}
```

Inside an enum, an unqualified reference to `ACTIVE` can refer to the enum member rather than the outer variable.

This is a meaningful shadowing situation, not necessarily a false positive.

**Interview takeaway:** TypeScript-aware linting understands TypeScript namespaces and syntax; it does not mean every same-name declaration is automatically ignored.&#x20;

[image](https://www.google.com/s2/favicons?domain=https://typescripteslint.com\&sz=32)

typescript-eslint+1

## **7. Should you use the&#x20;**`allow`**&#x20;option?**

The `allow` option provides exceptions for specific names.

For example:

```
'@typescript-eslint/no-shadow': [
  'error',
  {
    allow: [
      'err',
      'error',
      'resolve',
      'reject',
    ],
  },
],
```

This can be useful in a codebase with established naming conventions.

However, I would avoid allowing too many generic names:

```
allow: [
  'item',
  'index',
  'data',
  'user',
  'result',
  'value',
],
```

Why?

Consider:

```
const user = getAuthenticatedUser();

function processOrder() {
  const user = getGuestUser();

  return user;
}
```

If `user` is allowed, this potentially confusing shadowing is no longer reported.

**My recommendation:** Start with an empty `allow` array. Add exceptions only when the team identifies a genuine recurring convention that is worth preserving.

## **8. Legacy ESLint configuration**

For projects still using `.eslintrc.cjs`:

```
module.exports = {
  parser: '@typescript-eslint/parser',

  plugins: [
    '@typescript-eslint',
  ],

  rules: {
    'no-shadow-restricted-names': 'error',

    'no-shadow': 'off',

    '@typescript-eslint/no-shadow': [
      'error',
      {
        builtinGlobals: true,
        hoist: 'all',
        allow: [],
        ignoreTypeValueShadow: true,
        ignoreFunctionTypeParameterNameValueShadow: true,
      },
    ],
  },
};
```

Note that ESLint 9 uses Flat Config by default. Legacy configuration requires the appropriate compatibility setup.

## **9. Migration strategy for large enterprise codebases**

Enabling `no-shadow` across an established monorepo can produce many linting errors.

I recommend a phased migration.

**Recommended migration plan**

1. **Phase 1 — Audit existing violations**

   Start with warning severity and identify existing shadowing patterns.

   ```
   '@typescript-eslint/no-shadow': 'warn'
   ```

2. **Phase 2 — Enforce new code**

   Enable errors for newly developed feature directories.

   ```
   {
     files: ['src/features/new-module/**/*.{ts,tsx}'],
     rules: {
       '@typescript-eslint/no-shadow': 'error',
     },
   }
   ```

3. **Phase 3 — Fix legacy violations**

   Rename confusing variables, review exceptions, and avoid unnecessary whitelist entries.
4. **Phase 4 — Enforce repository-wide**

   Switch the rule to error across the entire codebase and enforce it in CI.

### **Useful commands**

```
# Check TypeScript files
npx eslint "src/**/*.{ts,tsx}"

# Check JavaScript and JSX files
npx eslint "src/**/*.{js,jsx}"

# Automatically fix supported issues
npx eslint src --fix
```

Note: `no-shadow` generally requires manual renaming; do not expect `--fix` to resolve all violations automatically.

## **10. Practical React examples**

### **Example 1: Shadowing React state**

```
function UserProfile() {
  const [user, setUser] = useState(null);

  function updateUser(user) {
    setUser(user);
  }

  return <button onClick={() => updateUser(user)}>Update</button>;
}
```

Here the function parameter `user` shadows the React state variable.

A clearer implementation:

```
function UserProfile() {
  const [user, setUser] = useState(null);

  function updateUser(updatedUser) {
    setUser(updatedUser);
  }

  return (
    <button onClick={() => updateUser(user)}>
      Update
    </button>
  );
}
```

### **Example 2: Shadowing an API response**

```
const response = await fetch('/api/users');

function processUsers(response) {
  return response.data;
}
```

The parameter `response` shadows the outer response variable.

Better:

```
const response = await fetch('/api/users');

function processUsers(apiResponse) {
  return apiResponse.data;
}
```

### **Example 3: Shadowing browser globals**

```
function navigate(history) {
  history.pushState({}, '', '/dashboard');
}
```

Here the parameter `history` shadows the browser's global `history` object.

A better name:

```
function navigate(routerHistory) {
  routerHistory.pushState({}, '', '/dashboard');
}
```

This example illustrates why environment-specific global declarations should be understood when configuring lint rules.

## **11. Common interview questions**

| Interview question                           | Answer                                                                                                   |
| -------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| What is variable shadowing?                  | Declaring a variable in an inner scope with the same name as an outer variable.                          |
| What does `no-shadow` do?                    | Detects nested declarations that shadow outer declarations.                                              |
| What does `no-shadow-restricted-names` do?   | Prevents declarations from using restricted identifiers.                                                 |
| Why disable core `no-shadow` in TypeScript?  | The typescript-eslint extension provides TypeScript-aware handling and avoids incorrect reports.         |
| What does `builtinGlobals` do?               | Includes built-in globals in shadowing checks.                                                           |
| What does `hoist: 'all'` mean?               | Reports shadowing regardless of the declaration order.                                                   |
| What is `ignoreTypeValueShadow`?             | Allows appropriate TypeScript type/value name overlaps.                                                  |
| Does shadowing always cause a runtime error? | No. It is legal JavaScript; ESLint flags it as a code-quality concern.                                   |
| Is shadowing the same as redeclaration?      | No. Shadowing involves nested scopes; redeclaration involves conflicting declarations in the same scope. |
| How do you roll out this rule in a monorepo? | Audit, warn, enforce on new code, fix legacy violations, then enable repository-wide errors.             |

## **12. Interview-ready answer**

> In a large React and TypeScript codebase, I configure `no-shadow` to prevent inner-scope variables from unintentionally hiding outer variables, such as React state, API responses, and shared utility functions.
>
> I also enable `no-shadow-restricted-names` to prevent declarations from using restricted JavaScript identifiers such as `undefined`, `NaN`, and `Infinity`.
>
> For TypeScript files, I disable the core ESLint `no-shadow` rule and enable `@typescript-eslint/no-shadow`, which understands TypeScript-specific constructs and namespaces.
>
> I generally enable `builtinGlobals`, use strict hoisting checks, and keep the exception list small. I also preserve the default TypeScript options for legitimate type/value and function-type parameter overlaps.
>
> For a large monorepo, I introduce the rule gradually, starting with warnings and enforcing errors on new code before applying it across the entire repository. Finally, I add the lint command to CI so shadowing violations are caught during pull requests.

## **13. Test your understanding**

**ESLint interview quiz**

5/5 answered

**1. What does no-shadow detect?**

Duplicate declarations in the same scope

Variables shadowing outer-scope declarations

Unused variables

Incorrect — Shadowing happens when a nested declaration hides an outer declaration.

**2. Why disable core no-shadow for TypeScript files when using typescript-eslint?**

It improves bundle size

The extension rule provides TypeScript-aware analysis

TypeScript does not support shadowing

Correct — The TypeScript extension rule understands TypeScript-specific constructs and replaces the core rule.

**3. What does builtinGlobals: true do?**

Prevents all global variable assignments

Checks shadowing of built-in globals

Enables browser globals automatically

Correct — It includes built-in globals such as Array and Object in shadowing checks.

**4. What is the difference between shadowing and redeclaration?**

They are identical

Shadowing occurs in nested scopes; redeclaration occurs in the same scope

Redeclaration only occurs with var

Correct — no-shadow and no-redeclare address different naming problems.

**5. What is a sensible large-codebase migration strategy?**

Disable all lint rules

Enable error severity immediately without auditing

Start with warnings, fix violations, then enforce errors

Correct — A phased rollout reduces disruption while steadily improving code quality.

**Score: 4/5**

Try again

**Recommended next topic:** ESLint rules for `no-use-before-define`, `no-undef`, `no-redeclare`, and `consistent-return` in enterprise React applications.
