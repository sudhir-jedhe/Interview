# **JavaScript&#x20;**`Intl.ListFormat`**&#x20;– Interview Explanation and Code Review**

Your explanation is good. However, there are a few important technical corrections and interview-level details worth adding.

## **1. What is&#x20;**`Intl.ListFormat`**?**

`Intl.ListFormat` is a JavaScript Internationalization API that formats an array of strings into a human-readable list according to locale-specific grammatical conventions.

Unlike `Array.prototype.join()`, it automatically handles:

- Conjunctions (`and`)
- Disjunctions (`or`)
- Locale-specific separators
- Different formatting styles
- Different grammatical rules across languages

## **2. Syntax**

```javascript
const formatter = new Intl.ListFormat(locale, options);

formatter.format(array);
```

**Important correction:** The method is `format()`, not `formatList()`.

## **3. Options**

| Option  | Values        | Description             |
| ------- | ------------- | ----------------------- |
| `type`  | `conjunction` | Joins using AND         |
|         | `disjunction` | Joins using OR          |
|         | `unit`        | Formats a list of units |
| `style` | `long`        | Full formatting         |
|         | `short`       | Compact formatting      |
|         | `narrow`      | Narrow formatting       |

## **4. Practical Examples**

### **A. Conjunction**

```javascript
const items = ["React", "Angular", "Vue"];

const formatter = new Intl.ListFormat("en-US", {
  type: "conjunction",
  style: "long",
});

console.log(formatter.format(items));

// React, Angular, and Vue
```

### **B. Disjunction**

```javascript
const formatter = new Intl.ListFormat("en-US", {
  type: "disjunction",
  style: "long",
});

console.log(formatter.format(["React", "Angular", "Vue"]));

// React, Angular, or Vue
```

### **C. Different styles**

```javascript
const items = ["React", "Angular", "Vue"];

for (const style of ["long", "short", "narrow"]) {
  const formatter = new Intl.ListFormat("en-US", {
    type: "conjunction",
    style,
  });

  console.log(style, formatter.format(items));
}
```

Note: The exact output depends on the locale's internationalization data. Do not assume `short` always means `&`.

### **D. Different locales**

```javascript
const items = ["uno", "dos", "tres"];

const locales = ["en-US", "es-ES", "fr-FR", "de-DE"];

for (const locale of locales) {
  const formatter = new Intl.ListFormat(locale, {
    type: "conjunction",
    style: "long",
  });

  console.log(locale, formatter.format(items));
}
```

The conjunction and punctuation are selected according to each locale.

## **5. Important Method:&#x20;**`formatToParts()`

This is particularly useful in frontend development.

Instead of returning one string, it returns an array of objects identifying individual elements and literals.

```javascript
const formatter = new Intl.ListFormat("en-US", {
  type: "conjunction",
  style: "long",
});

const result = formatter.formatToParts(["React", "Angular", "Vue"]);

console.log(result);
```

Conceptual output:

```javascript
[
  { type: "element", value: "React" },
  { type: "literal", value: ", " },
  { type: "element", value: "Angular" },
  { type: "literal", value: ", and " },
  { type: "element", value: "Vue" },
];
```

**Real-world use case:** Rendering individual items as clickable React elements while preserving locale-specific separators.

```javascript
function LocalizedList({ items }) {
  const formatter = new Intl.ListFormat("en-US", {
    style: "long",
    type: "conjunction",
  });

  return (
    <span>
      {formatter
        .formatToParts(items)
        .map((part, index) =>
          part.type === "element" ? (
            <strong key={index}>{part.value}</strong>
          ) : (
            <span key={index}>{part.value}</span>
          ),
        )}
    </span>
  );
}
```

## **6. Important Edge Cases**

| Input                         | Behavior                  |
| ----------------------------- | ------------------------- |
| `[]`                          | Empty string              |
| `['React']`                   | `React`                   |
| `['React', 'Vue']`            | `React and Vue`           |
| `['React', 'Vue', 'Angular']` | `React, Vue, and Angular` |
| `['A', 'A']`                  | `A and A`                 |

Additional points:

- It does not remove duplicate values.
- It does not sort items.
- It does not translate the individual items.
- It formats the separators and grammatical connectors.
- It accepts iterable input, not just arrays.

## **7.&#x20;**`join()`**&#x20;vs&#x20;**`Intl.ListFormat`

| Feature          | `join()` | `Intl.ListFormat` |
| ---------------- | -------- | ----------------- |
| Custom separator | Yes      | Locale-controlled |
| AND / OR         | Manual   | Built-in          |
| Localization     | No       | Yes               |
| Oxford comma     | Manual   | Locale-dependent  |
| Unit formatting  | Manual   | Supported         |
| Parts extraction | No       | Yes               |

## **8. Senior JavaScript Interview Questions**

Try these scenarios:

1. What happens when `Intl.ListFormat` receives an empty array?
2. What is the difference between `format()` and `formatToParts()`?
3. Does `Intl.ListFormat` translate item values?
4. Does `Intl.ListFormat` remove duplicate elements?
5. What is the difference between `conjunction`, `disjunction`, and `unit`?
6. Why might `short` and `narrow` produce identical output?
7. How would you implement a localized list of clickable React elements?
8. How would you handle dynamically changing locales in a React application?
9. How would you avoid creating a new formatter on every React render?
10. What happens when an invalid locale or option is provided?

**Interview tip:** Remember that `Intl.ListFormat` is a formatting API, not a translation API. It handles locale-aware list grammar, not the translation of your actual data.

# **Intl.ListFormat – 10 Senior JavaScript Interview Questions and Answers**

## **1. What happens when&#x20;**`Intl.ListFormat`**&#x20;receives an empty array?**

**Answer:** It returns an empty string (`''`).

```javascript
const formatter = new Intl.ListFormat("en-US", {
  type: "conjunction",
});

console.log(formatter.format([]));
// ''

console.log(formatter.format(["React"]));
// 'React'

console.log(formatter.format(["React", "Vue"]));
// 'React and Vue'
```

**Important points:**

- Empty array → empty string.
- Single element → element itself.
- Two elements → locale-specific conjunction.
- Multiple elements → locale-specific list formatting.

**Time complexity:** O(N), where N is the number of elements.

## **2. What is the difference between&#x20;**`format()`**&#x20;and&#x20;**`formatToParts()`**?**

**Answer:**

Both methods format a list according to locale rules, but their return values are different.

| Feature           | format()                | formatToParts()                    |
| ----------------- | ----------------------- | ---------------------------------- |
| Return type       | String                  | Array of objects                   |
| Output            | Complete formatted list | Individual elements and separators |
| Custom rendering  | Limited                 | Flexible                           |
| React integration | Display text            | Render individual elements         |

**Using&#x20;**`format()`**:**

```javascript
const formatter = new Intl.ListFormat("en-US", {
  type: "conjunction",
});

console.log(formatter.format(["React", "Angular", "Vue"]));

// React, Angular, and Vue
```

**Using&#x20;**`formatToParts()`**:**

```javascript
console.log(formatter.formatToParts(["React", "Angular", "Vue"]));
```

Conceptual output:

```javascript
[
  { type: "element", value: "React" },
  { type: "literal", value: ", " },
  { type: "element", value: "Angular" },
  { type: "literal", value: ", and " },
  { type: "element", value: "Vue" },
];
```

**When to use which?**

- `format()` → Normal text display.
- `formatToParts()` → Custom rendering, clickable elements, styling individual values.

## **3. Does&#x20;**`Intl.ListFormat`**&#x20;translate item values?**

**Answer:** No.

It only localizes the grammatical structure and separators.

```javascript
const items = ["Apple", "Banana", "Orange"];

const formatter = new Intl.ListFormat("es-ES", {
  type: "conjunction",
});

console.log(formatter.format(items));

// Apple, Banana y Orange
```

Notice:

- Apple remains Apple.
- Banana remains Banana.
- Orange remains Orange.
- Only the conjunction changes to Spanish.

If you want translated item values, you need a separate translation mechanism.

**Interview takeaway:** `Intl.ListFormat` handles list formatting, not content translation.

## **4. Does&#x20;**`Intl.ListFormat`**&#x20;remove duplicate elements?**

**Answer:** No.

It preserves duplicates and their original order.

```javascript
const items = ["React", "Vue", "React"];

const formatter = new Intl.ListFormat("en-US", {
  type: "conjunction",
});

console.log(formatter.format(items));

// React, Vue, and React
```

If you want unique elements, use `Set`.

```javascript
const uniqueItems = [...new Set(items)];

console.log(formatter.format(uniqueItems));

// React and Vue
```

**Important:** `Set` removes duplicate primitive values but does not deep-compare objects.

## **5. What is the difference between&#x20;**`conjunction`**,&#x20;**`disjunction`**, and&#x20;**`unit`**?**

These options determine how list items are connected.

### **A. Conjunction**

Used for AND relationships.

```javascript
const formatter = new Intl.ListFormat("en-US", {
  type: "conjunction",
  style: "long",
});

console.log(formatter.format(["HTML", "CSS", "JavaScript"]));

// HTML, CSS, and JavaScript
```

### **B. Disjunction**

Used for OR relationships.

```javascript
const formatter = new Intl.ListFormat("en-US", {
  type: "disjunction",
  style: "long",
});

console.log(formatter.format(["Email", "Phone", "SMS"]));

// Email, Phone, or SMS
```

### **C. Unit**

Used for formatting quantities or measurements.

```javascript
const formatter = new Intl.ListFormat("en-US", {
  type: "unit",
  style: "long",
});

console.log(formatter.format(["5 hours", "30 minutes"]));

// 5 hours, 30 minutes
```

Notice that `unit` does not perform unit conversion or pluralization of your input values. It formats the list using locale-specific unit-list conventions.

| Type        | Purpose      | Example             |
| ----------- | ------------ | ------------------- |
| conjunction | AND          | A, B, and C         |
| disjunction | OR           | A, B, or C          |
| unit        | Measurements | 5 hours, 30 minutes |

## **6. Why might&#x20;**`short`**&#x20;and&#x20;**`narrow`**&#x20;produce identical output?**

**Answer:** Because the output depends on locale-specific internationalization data.

The `style` option requests a formatting style, but it does not guarantee that every style will produce a different result.

```javascript
const items = ["HTML", "CSS", "JavaScript"];

for (const style of ["long", "short", "narrow"]) {
  const formatter = new Intl.ListFormat("en-US", {
    type: "conjunction",
    style,
  });

  console.log(style, formatter.format(items));
}
```

Possible output:

```plaintext
long   HTML, CSS, and JavaScript
short  HTML, CSS, and JavaScript
narrow HTML, CSS, JavaScript
```

The exact output can vary across locales and runtime internationalization data.

**Interview takeaway:** Never assume that `short` always uses `&` or that `narrow` always removes conjunctions.

## **7. How would you implement a localized list of clickable React elements?**

**Answer:** Use `formatToParts()`.

This allows us to distinguish actual list elements from locale-generated separators.

**Implementation:**

```javascript
import React from "react";

function LocalizedList({ items, locale = "en-US", onItemClick }) {
  const formatter = new Intl.ListFormat(locale, {
    type: "conjunction",
    style: "long",
  });

  const parts = formatter.formatToParts(items);

  return (
    <div>
      {parts.map((part, index) => {
        if (part.type === "element") {
          return (
            <button key={index} onClick={() => onItemClick(part.value)}>
              {part.value}
            </button>
          );
        }

        return <React.Fragment key={index}>{part.value}</React.Fragment>;
      })}
    </div>
  );
}

export default LocalizedList;
```

**Usage:**

```javascript
function App() {
  const items = ["React", "Angular", "Vue"];

  const handleClick = (item) => {
    console.log("Selected:", item);
  };

  return (
    <LocalizedList items={items} locale="en-US" onItemClick={handleClick} />
  );
}
```

**Why use&#x20;**`formatToParts()`**?**

Because manually adding commas and conjunctions would break locale-specific grammatical rules.

For production, consider using stable item IDs as React keys when items can change, and use semantic elements appropriate to the interaction.

## **8. How would you handle dynamically changing locales in a React application?**

**Answer:** Store the locale in React state or application-level internationalization context.

Whenever the locale changes, create or retrieve a formatter for the new locale.

```javascript
import React, { useState, useMemo } from "react";

function App() {
  const [locale, setLocale] = useState("en-US");

  const items = ["React", "Angular", "Vue"];

  const formatter = useMemo(() => {
    return new Intl.ListFormat(locale, {
      type: "conjunction",
      style: "long",
    });
  }, [locale]);

  return (
    <div>
      <select value={locale} onChange={(e) => setLocale(e.target.value)}>
        <option value="en-US">English</option>
        <option value="es-ES">Spanish</option>
        <option value="fr-FR">French</option>
        <option value="de-DE">German</option>
      </select>

      <p>{formatter.format(items)}</p>
    </div>
  );
}
```

**Execution flow:**

**User changes locale**

**React updates locale state**

**useMemo creates new formatter**

**Component renders localized list**

**Senior interview consideration:** In a large application, manage locale centrally through Context or an internationalization library rather than passing locale props through many components.

## **9. How would you avoid creating a new formatter on every React render?**

**Answer:** Use `useMemo()`.

Creating an `Intl.ListFormat` instance repeatedly is unnecessary when the locale and options have not changed.

**Without optimization:**

```javascript
function List({ items, locale }) {
  const formatter = new Intl.ListFormat(locale, {
    type: "conjunction",
  });

  return <p>{formatter.format(items)}</p>;
}
```

A new formatter is created on every render.

**With optimization:**

```javascript
import { useMemo } from "react";

function List({ items, locale }) {
  const formatter = useMemo(() => {
    return new Intl.ListFormat(locale, {
      type: "conjunction",
      style: "long",
    });
  }, [locale]);

  return <p>{formatter.format(items)}</p>;
}
```

Now:

- Same locale → reuse formatter.
- Changed locale → create new formatter.
- Changed items → reuse formatter and format the new items.

**Alternative: Shared formatter cache**

For applications with many components and frequently used locales:

```javascript
const formatterCache = new Map();

function getListFormatter(locale, type = "conjunction", style = "long") {
  const key = JSON.stringify([locale, type, style]);

  if (!formatterCache.has(key)) {
    formatterCache.set(key, new Intl.ListFormat(locale, { type, style }));
  }

  return formatterCache.get(key);
}
```

Usage:

```javascript
const formatter = getListFormatter("en-US");

console.log(formatter.format(["React", "Vue"]));
```

**When to use:**

| Approach        | Suitable for                                              |
| --------------- | --------------------------------------------------------- |
| Direct instance | Simple applications                                       |
| `useMemo`       | React components                                          |
| Shared cache    | Large applications with repeated formatter configurations |

## **10. What happens when an invalid locale or option is provided?**

**Answer:** It depends on whether the locale or the options are invalid.

### **A. Invalid locale identifier**

```javascript
new Intl.ListFormat("invalid_locale");
```

Throws:

```plaintext
RangeError
```

### **B. Unsupported but structurally valid locale**

```javascript
const formatter = new Intl.ListFormat("xx-YY");

console.log(formatter.resolvedOptions());
```

This generally falls back to an available locale according to the runtime's locale negotiation.

It does not necessarily throw an error.

### **C. Invalid type**

```javascript
new Intl.ListFormat("en-US", {
  type: "invalid",
});
```

Throws:

```plaintext
RangeError
```

### **D. Invalid style**

```javascript
new Intl.ListFormat("en-US", {
  style: "extra-long",
});
```

Throws:

```plaintext
RangeError
```

### **E. Inspect resolved options**

Use `resolvedOptions()` to inspect the actual configuration selected by the runtime.

```javascript
const formatter = new Intl.ListFormat("en-US", {
  type: "conjunction",
  style: "long",
});

console.log(formatter.resolvedOptions());
```

Example:

```javascript
{
  locale: 'en-US',
  type: 'conjunction',
  style: 'long'
}
```

### **F. Handle errors safely**

```javascript
function createListFormatter(locale, options) {
  try {
    return new Intl.ListFormat(locale, options);
  } catch (error) {
    if (error instanceof RangeError) {
      console.error("Invalid locale or formatting options");
    }

    throw error;
  }
}
```

# **Final Interview Revision**

| #   | Question                         | Key concept                |
| --- | -------------------------------- | -------------------------- |
| 1   | Empty array?                     | Returns `''`               |
| 2   | `format()` vs `formatToParts()`? | String vs structured parts |
| 3   | Does it translate values?        | No                         |
| 4   | Does it remove duplicates?       | No                         |
| 5   | Three types?                     | AND, OR, units             |
| 6   | Identical styles?                | Locale-dependent data      |
| 7   | Clickable React list?            | `formatToParts()`          |
| 8   | Dynamic locale?                  | React state + `useMemo`    |
| 9   | Formatter optimization?          | Memoization / caching      |
| 10  | Invalid locale/options?          | `RangeError`               |

## **Additional advanced interview questions**

These are useful follow-ups for senior JavaScript interviews:

1. What is the difference between `Intl.ListFormat` and `Intl.NumberFormat`?
2. How does locale negotiation work in the JavaScript Internationalization API?
3. What is the difference between `supportedLocalesOf()` and `resolvedOptions()`?
4. How would you implement a reusable `useListFormat()` custom React hook?
5. How would you prevent hydration mismatches when server and browser locales differ?
6. Is an `Intl.ListFormat` instance mutable or immutable?
7. Can `Intl.ListFormat` format generators and other iterables?
8. How would you implement an LRU cache for `Intl.ListFormat` instances?

**Most important senior-level takeaway:** Understand `formatToParts()`, locale negotiation, formatter reuse, and SSR hydration. These demonstrate practical knowledge beyond simply knowing the API syntax.

# **Advanced JavaScript&#x20;**`Intl.ListFormat`**&#x20;– 8 Senior Interview Questions**

These questions cover the deeper concepts behind the JavaScript Internationalization API, including locale negotiation, React integration, SSR hydration, iterables, immutability, and caching.

## **1. What is the difference between&#x20;**`Intl.ListFormat`**&#x20;and&#x20;**`Intl.NumberFormat`**?**

**Answer:** Both belong to the JavaScript Internationalization API, but they solve different formatting problems.

| Feature      | `Intl.ListFormat`           | `Intl.NumberFormat`             |
| ------------ | --------------------------- | ------------------------------- |
| Purpose      | Formats lists               | Formats numbers                 |
| Input        | Iterable of values          | Number or BigInt                |
| Output       | Formatted string            | Formatted string                |
| Localization | List grammar and separators | Number conventions              |
| Common use   | AND / OR lists              | Currency, percentages, decimals |

**Example:&#x20;**`Intl.ListFormat`

```javascript
const formatter = new Intl.ListFormat("en-US", {
  type: "conjunction",
});

console.log(formatter.format(["React", "Vue", "Angular"]));

// React, Vue, and Angular
```

**Example:&#x20;**`Intl.NumberFormat`

```javascript
const formatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

console.log(formatter.format(12345.67));

// $12,345.67
```

**Another example: Different locales**

```javascript
const amount = 12345.67;

console.log(new Intl.NumberFormat("en-US").format(amount));

console.log(new Intl.NumberFormat("de-DE").format(amount));
```

Conceptual output:

```plaintext
12,345.67
12.345,67
```

**Interview takeaway:** `Intl.ListFormat` localizes list grammar, whereas `Intl.NumberFormat` localizes numeric representation.

## **2. How does locale negotiation work in the JavaScript Internationalization API?**

**Answer:** Locale negotiation determines which locale the runtime should use when formatting data.

For example, an application requests `en-GB`, but the runtime may not have an exact matching locale. It attempts to find an appropriate supported locale.

There are two important locale matching strategies:

- `lookup`
- `best fit`

### **A. Lookup matching**

Uses a hierarchical matching process.

For example:

```javascript
const formatter = new Intl.ListFormat(["en-GB", "en-US"], {
  localeMatcher: "lookup",
  type: "conjunction",
});

console.log(formatter.resolvedOptions());
```

The runtime attempts to match the requested locale using the lookup algorithm, progressively considering less-specific locale identifiers.

### **B. Best fit matching**

```javascript
const formatter = new Intl.ListFormat(["en-GB", "en-US"], {
  localeMatcher: "best fit",
  type: "conjunction",
});
```

The runtime chooses the closest suitable match according to its implementation.

`best fit` is the default.

### **C. Locale fallback**

Consider:

```javascript
const formatter = new Intl.ListFormat(["fr-CA", "en-US"]);

console.log(formatter.resolvedOptions());
```

If `fr-CA` cannot be matched, the runtime may select `en-US`, provided it is supported.

### **D. Default locale**

```javascript
const formatter = new Intl.ListFormat();

console.log(formatter.resolvedOptions().locale);
```

When no locale is supplied, the runtime uses its default locale.

**Important:** Locale negotiation does not translate your input values. It determines which localization rules are applied.

## **3. What is the difference between&#x20;**`supportedLocalesOf()`**&#x20;and&#x20;**`resolvedOptions()`**?**

**Answer:** They provide different kinds of information.

| Feature   | `supportedLocalesOf()`        | `resolvedOptions()`                     |
| --------- | ----------------------------- | --------------------------------------- |
| Purpose   | Checks locale support         | Inspects actual formatter configuration |
| Called on | `Intl.ListFormat` constructor | Formatter instance                      |
| Input     | Requested locales             | No arguments                            |
| Output    | Array of supported locales    | Configuration object                    |

### **A.&#x20;**`supportedLocalesOf()`

Checks which requested locales can be supported without falling back to the runtime's default locale.

```javascript
const supported = Intl.ListFormat.supportedLocalesOf([
  "en-US",
  "fr-FR",
  "de-DE",
  "ja-JP",
]);

console.log(supported);
```

Example output:

```javascript
["en-US", "fr-FR", "de-DE", "ja-JP"];
```

Actual results depend on the runtime's locale data.

### **B.&#x20;**`resolvedOptions()`

Returns the effective configuration of a formatter.

```javascript
const formatter = new Intl.ListFormat("en-US", {
  type: "disjunction",
  style: "short",
});

console.log(formatter.resolvedOptions());
```

Example:

```javascript
{
  locale: 'en-US',
  type: 'disjunction',
  style: 'short'
}
```

### **C. Practical difference**

```javascript
const requestedLocales = ["en-US", "fr-FR"];

const supported = Intl.ListFormat.supportedLocalesOf(requestedLocales);

console.log(supported);

const formatter = new Intl.ListFormat(requestedLocales);

console.log(formatter.resolvedOptions());
```

Remember:

- `supportedLocalesOf()` tells you which requested locales are supported.
- `resolvedOptions()` tells you what configuration the created formatter actually uses.

## **4. How would you implement a reusable&#x20;**`useListFormat()`**&#x20;custom React hook?**

**Answer:** Create a custom hook that encapsulates formatter creation and exposes both `format()` and `formatToParts()`.

Requirements:

- Accept dynamic locale.
- Support conjunction, disjunction, and unit.
- Support long, short, and narrow styles.
- Avoid unnecessary formatter creation.
- Support dynamic list values.

### **Implementation**

```javascript
import { useMemo, useCallback } from "react";

function useListFormat({
  locale = "en-US",
  type = "conjunction",
  style = "long",
} = {}) {
  const formatter = useMemo(() => {
    return new Intl.ListFormat(locale, {
      type,
      style,
    });
  }, [locale, type, style]);

  const format = useCallback(
    (items) => {
      return formatter.format(items);
    },
    [formatter],
  );

  const formatToParts = useCallback(
    (items) => {
      return formatter.formatToParts(items);
    },
    [formatter],
  );

  return {
    format,
    formatToParts,
  };
}

export default useListFormat;
```

### **Usage in React**

```javascript
function App() {
  const [locale, setLocale] = React.useState("en-US");

  const items = ["React", "Angular", "Vue"];

  const { format } = useListFormat({
    locale,
    type: "conjunction",
    style: "long",
  });

  return (
    <div>
      <select value={locale} onChange={(e) => setLocale(e.target.value)}>
        <option value="en-US">English</option>
        <option value="es-ES">Spanish</option>
        <option value="fr-FR">French</option>
      </select>

      <p>{format(items)}</p>
    </div>
  );
}
```

### **Why use these hooks?**

| Hook          | Responsibility                                    |
| ------------- | ------------------------------------------------- |
| `useMemo`     | Reuses formatter while configuration is unchanged |
| `useCallback` | Preserves function references                     |
| `useState`    | Manages dynamic locale                            |

**Senior interview follow-up:** What if `items` changes but the locale stays the same?

The formatter does not need to be recreated. Calling `format(items)` with the new array produces the updated output.

## **5. How would you prevent hydration mismatches when server and browser locales differ?**

**Answer:** Ensure the server and browser use the same locale and formatting configuration during initial rendering.

This is especially important in Next.js and other SSR applications.

### **Problem scenario**

Suppose the server uses:

```javascript
const formatter = new Intl.ListFormat("en-US");

formatter.format(["Apple", "Banana", "Orange"]);
```

Server output:

```plaintext
Apple, Banana, and Orange
```

But the browser uses:

```javascript
const formatter = new Intl.ListFormat("en-GB");

formatter.format(["Apple", "Banana", "Orange"]);
```

Browser output:

```plaintext
Apple, Banana and Orange
```

The HTML generated on the server differs from the browser's initial React output.

This can cause a hydration mismatch.

### **Solution 1: Pass the same explicit locale**

Determine the locale on the server and pass it to the client.

```javascript
// Server component / SSR data preparation

const locale = "en-US";

const initialProps = {
  locale,
  items: ["Apple", "Banana", "Orange"],
};
```

Client component:

```javascript
function FruitList({ locale, items }) {
  const formatter = React.useMemo(() => {
    return new Intl.ListFormat(locale, {
      type: "conjunction",
      style: "long",
    });
  }, [locale]);

  return <p>{formatter.format(items)}</p>;
}
```

Both environments use the same locale.

### **Solution 2: Update locale after hydration**

If the browser's preferred locale should override the server-selected locale, update it after the initial hydration.

```javascript
function FruitList({ initialLocale, items }) {
  const [locale, setLocale] = React.useState(initialLocale);

  React.useEffect(() => {
    const browserLocale = navigator.language;

    setLocale(browserLocale);
  }, []);

  const formatter = React.useMemo(() => {
    return new Intl.ListFormat(locale, {
      type: "conjunction",
    });
  }, [locale]);

  return <p>{formatter.format(items)}</p>;
}
```

The initial client render uses `initialLocale`, matching the server.

The browser locale is applied after hydration.

### **Solution 3: Ensure consistent internationalization data**

Even with the same locale, different ICU/CLDR versions in server and browser environments can occasionally produce different formatting.

For highly deterministic SSR applications:

- Use consistent internationalization data.
- Consider a shared polyfill and locale data.
- Pass the resolved locale explicitly.
- Avoid relying on the server's or browser's default locale.

**Recommended SSR rendering flow**

Server determines locale

Locale passed to client

Initial client render uses same locale

Hydration completes consistently

**Interview takeaway:** Never independently determine the default locale on the server and browser during the initial hydration render.

## **6. Is an&#x20;**`Intl.ListFormat`**&#x20;instance mutable or immutable?**

**Answer:** Its formatting configuration is effectively immutable after construction.

For example:

```javascript
const formatter = new Intl.ListFormat("en-US", {
  type: "conjunction",
  style: "long",
});
```

You cannot change its locale or options through public setters.

This does not change its configuration:

```javascript
formatter.locale = "fr-FR";

console.log(formatter.resolvedOptions().locale);

// en-US
```

The assignment does not modify the formatter's internal locale.

To change the configuration, create another instance:

```javascript
const frenchFormatter = new Intl.ListFormat("fr-FR", {
  type: "conjunction",
  style: "long",
});
```

### **Important distinction**

```javascript
console.log(Object.isFrozen(formatter));
// false
```

Do not confuse an effectively immutable formatter configuration with an object that has been frozen using `Object.freeze()`.

**Interview takeaway:** Formatter instances can be reused safely across multiple formatting calls because their configuration does not change.

## **7. Can&#x20;**`Intl.ListFormat`**&#x20;format generators and other iterables?**

**Answer:** Yes.

`format()` and `formatToParts()` accept iterable values, not just arrays.

Examples include:

- Arrays
- Sets
- Generators
- Custom iterable objects

### **A. Array**

```javascript
const formatter = new Intl.ListFormat("en-US");

console.log(formatter.format(["React", "Vue", "Angular"]));
```

### **B. Set**

```javascript
const items = new Set(["React", "Vue", "Angular"]);

console.log(formatter.format(items));

// React, Vue, and Angular
```

### **C. Generator**

```javascript
function* generateItems() {
  yield "React";
  yield "Vue";
  yield "Angular";
}

console.log(formatter.format(generateItems()));

// React, Vue, and Angular
```

### **D. Custom iterable**

```javascript
const customIterable = {
  *[Symbol.iterator]() {
    yield "HTML";
    yield "CSS";
    yield "JavaScript";
  },
};

console.log(formatter.format(customIterable));

// HTML, CSS, and JavaScript
```

### **Important edge case: Generators are consumable**

```javascript
function* generateItems() {
  yield "React";
  yield "Vue";
}

const items = generateItems();

console.log(formatter.format(items));
// React and Vue

console.log(formatter.format(items));
// ''
```

Why?

Generators maintain an internal execution position. Once consumed, they are exhausted.

If you need to reuse the data:

```javascript
const items = [...generateItems()];

console.log(formatter.format(items));
console.log(formatter.format(items));
```

Both calls work because arrays are reusable iterables.

**Senior interview takeaway:** Understand the difference between reusable iterables and one-shot iterators.

## **8. How would you implement an LRU cache for&#x20;**`Intl.ListFormat`**&#x20;instances?**

**Answer:** Use JavaScript `Map`.

An LRU (Least Recently Used) cache removes the least recently accessed formatter when the cache reaches its maximum capacity.

### **Requirements**

1. Reuse existing formatter instances.
2. Support different locales.
3. Support different formatting types.
4. Support different styles.
5. Move recently accessed entries to the newest position.
6. Remove the oldest entry when capacity is exceeded.

### **Implementation**

```javascript
class ListFormatCache {
  constructor(maxSize = 5) {
    this.maxSize = maxSize;
    this.cache = new Map();
  }

  get(locale, options = {}) {
    const key = JSON.stringify([
      Intl.getCanonicalLocales(locale),
      options.type ?? "conjunction",
      options.style ?? "long",
      options.localeMatcher ?? "best fit",
    ]);

    // Cache hit
    if (this.cache.has(key)) {
      const formatter = this.cache.get(key);

      // Move recently accessed entry to the end
      this.cache.delete(key);
      this.cache.set(key, formatter);

      return formatter;
    }

    // Cache miss
    const formatter = new Intl.ListFormat(locale, options);

    this.cache.set(key, formatter);

    // Remove least recently used entry
    if (this.cache.size > this.maxSize) {
      const oldestKey = this.cache.keys().next().value;

      this.cache.delete(oldestKey);
    }

    return formatter;
  }

  clear() {
    this.cache.clear();
  }

  get size() {
    return this.cache.size;
  }
}
```

### **Usage**

```javascript
const cache = new ListFormatCache(3);

const formatter1 = cache.get("en-US", {
  type: "conjunction",
  style: "long",
});

const formatter2 = cache.get("fr-FR", {
  type: "conjunction",
  style: "long",
});

const formatter3 = cache.get("de-DE", {
  type: "disjunction",
  style: "short",
});

// Cache hit: reuse formatter1
const formatter4 = cache.get("en-US", {
  type: "conjunction",
  style: "long",
});

console.log(formatter1 === formatter4);
// true

console.log(cache.size);
// 3
```

### **How LRU eviction works**

Suppose the maximum cache size is 3.

**Step 1: Insert three formatters**

**en-US**

Oldest

**fr-FR**

**de-DE**

Newest

**Step 2: Access en-US again**

**fr-FR**

Oldest

**de-DE**

**en-US**

Newest

**Step 3: Insert es-ES**

**de-DE**

**en-US**

**es-ES**

Newest

fr-FR is evicted because it was least recently used.

### **Complexity analysis**

| Operation           | Time complexity |
| ------------------- | --------------- |
| Cache lookup        | O(1) average    |
| Cache insertion     | O(1) average    |
| Update access order | O(1) average    |
| LRU eviction        | O(1) average    |
| Clear cache         | O(N)            |

**Production considerations:**

- Validate `maxSize` as a positive integer.
- Normalize locale identifiers before constructing cache keys.
- Include every configuration option in the cache key.
- Limit cache size to avoid unbounded memory usage.
- Avoid caching invalid configurations.
- A shared cache can be reused across React components.

# **Final Senior Interview Summary**

| #   | Topic                      | Most important concept                             |
| --- | -------------------------- | -------------------------------------------------- |
| 1   | ListFormat vs NumberFormat | Different formatting responsibilities              |
| 2   | Locale negotiation         | Lookup and best fit                                |
| 3   | Locale support methods     | `supportedLocalesOf()` vs `resolvedOptions()`      |
| 4   | React custom hook          | `useMemo` and `useCallback`                        |
| 5   | SSR hydration              | Consistent server/client locale                    |
| 6   | Immutability               | Configuration cannot be changed after construction |
| 7   | Iterables                  | Arrays, Sets, generators, custom iterables         |
| 8   | LRU cache                  | Map insertion order and eviction                   |

## **Additional coding challenges**

Try implementing these without referring to the solutions:

1. Implement `useListFormat()` with support for dynamic options.
2. Implement a generic `useIntlFormatter()` supporting `NumberFormat`, `DateTimeFormat`, and `ListFormat`.
3. Implement an LRU cache shared between multiple React components.
4. Implement a localized list of clickable links using `formatToParts()`.
5. Handle server-side rendering with different server and browser locales.
6. Implement a formatter cache with a configurable maximum size and cache statistics.
7. Handle generators, empty iterables, duplicate elements, and invalid locale configurations.

**Important senior-level distinction:** `Intl.ListFormat` itself is relatively simple. The deeper interview topics are locale negotiation, deterministic SSR, iterable consumption, caching strategy, and React performance.

# **Advanced JavaScript Internationalization – 7 Practical Implementations**

We'll approach these as senior React/JavaScript interview exercises, with production-oriented implementations, edge cases, complexity analysis, and interview follow-ups.

The implementations will use:

- React hooks for formatter lifecycle management.
- JavaScript `Intl` APIs for localization.
- `Map` for shared LRU caching.
- `formatToParts()` for custom React rendering.
- Explicit locale management for SSR.
- Input validation and iterable handling.

# **1. Implement&#x20;**`useListFormat()`**&#x20;with support for dynamic options**

**Problem statement**

Build a reusable React hook that formats arrays according to the selected locale and dynamically changing options.

**Requirements:**

- Support `conjunction`, `disjunction`, and `unit`.
- Support `long`, `short`, and `narrow`.
- Support dynamic locale changes.
- Support `format()` and `formatToParts()`.
- Avoid unnecessary formatter recreation.

### **Implementation**

```javascript
import { useMemo, useCallback } from "react";

export function useListFormat({
  locale = "en-US",
  type = "conjunction",
  style = "long",
  localeMatcher = "best fit",
} = {}) {
  const formatter = useMemo(() => {
    return new Intl.ListFormat(locale, {
      type,
      style,
      localeMatcher,
    });
  }, [locale, type, style, localeMatcher]);

  const format = useCallback((items) => formatter.format(items), [formatter]);

  const formatToParts = useCallback(
    (items) => formatter.formatToParts(items),
    [formatter],
  );

  return {
    format,
    formatToParts,
    resolvedOptions: formatter.resolvedOptions(),
  };
}
```

### **Usage**

```javascript
import React, { useState } from "react";
import { useListFormat } from "./useListFormat";

function App() {
  const [locale, setLocale] = useState("en-US");
  const [type, setType] = useState("conjunction");
  const [style, setStyle] = useState("long");

  const { format } = useListFormat({
    locale,
    type,
    style,
  });

  const items = ["React", "Angular", "Vue"];

  return (
    <div>
      <select value={locale} onChange={(e) => setLocale(e.target.value)}>
        <option value="en-US">English</option>
        <option value="fr-FR">French</option>
        <option value="es-ES">Spanish</option>
        <option value="de-DE">German</option>
      </select>

      <select value={type} onChange={(e) => setType(e.target.value)}>
        <option value="conjunction">AND</option>
        <option value="disjunction">OR</option>
        <option value="unit">Unit</option>
      </select>

      <select value={style} onChange={(e) => setStyle(e.target.value)}>
        <option value="long">Long</option>
        <option value="short">Short</option>
        <option value="narrow">Narrow</option>
      </select>

      <p>{format(items)}</p>
    </div>
  );
}
```

### **Complexity**

| Operation             | Complexity                            |
| --------------------- | ------------------------------------- |
| Formatter creation    | Depends on runtime                    |
| Formatter reuse       | O(1) reference access                 |
| Formatting N items    | O(N)                                  |
| React memo comparison | O(1) for these primitive dependencies |

**Interview follow-up:** What happens if only `items` changes?

The formatter is reused. Only `format(items)` executes with the new data.

# **2. Implement a generic&#x20;**`useIntlFormatter()`

**Problem statement**

Instead of creating separate hooks for every Intl API, create one reusable hook supporting:

1. `Intl.NumberFormat`
2. `Intl.DateTimeFormat`
3. `Intl.ListFormat`

### **Design**

**useIntlFormatter(type, locale, options)**

**Number**

format(number)

**Date**

format(date)

**List**

format(items)

### **Implementation**

```javascript
import { useMemo, useCallback } from "react";

const FORMATTERS = {
  number: Intl.NumberFormat,
  date: Intl.DateTimeFormat,
  list: Intl.ListFormat,
};

export function useIntlFormatter({ type, locale = "en-US", options = {} }) {
  const Formatter = FORMATTERS[type];

  if (!Formatter) {
    throw new RangeError(`Unsupported formatter: ${type}`);
  }

  // This example expects serializable formatter options.
  const optionsKey = JSON.stringify(options);

  const formatter = useMemo(() => {
    return new Formatter(locale, options);
  }, [Formatter, locale, optionsKey]);

  const format = useCallback((value) => formatter.format(value), [formatter]);

  const formatToParts = useCallback(
    (value) => {
      if (typeof formatter.formatToParts !== "function") {
        throw new TypeError("formatToParts is not supported by this formatter");
      }

      return formatter.formatToParts(value);
    },
    [formatter],
  );

  return {
    format,
    formatToParts,
    resolvedOptions: formatter.resolvedOptions(),
  };
}
```

### **Usage examples**

**Number formatter**

```javascript
const { format } = useIntlFormatter({
  type: "number",
  locale: "en-US",
  options: {
    style: "currency",
    currency: "USD",
  },
});

format(25000);

// $25,000.00
```

**Date formatter**

```javascript
const { format } = useIntlFormatter({
  type: "date",
  locale: "en-GB",
  options: {
    dateStyle: "long",
  },
});

format(new Date("2027-01-01T12:00:00Z"));
```

**List formatter**

```javascript
const { format } = useIntlFormatter({
  type: "list",
  locale: "en-US",
  options: {
    type: "conjunction",
    style: "long",
  },
});

format(["React", "Vue", "Angular"]);
```

### **Important production consideration**

`JSON.stringify(options)` is a convenient dependency key for ordinary JSON-compatible options, but it is not a universal solution.

For production:

- Normalize supported option objects.
- Avoid mutating options.
- Consider a stable serialization function.
- Do not silently omit function-valued or special object options.
- Ensure formatter options are valid for the selected formatter.

Also, `formatToParts()` is not available on every formatter type in every API, so the hook checks for its existence.

# **3. Implement an LRU cache shared between multiple React components**

**Problem statement**

Imagine a large React application with 100 components using `Intl.ListFormat`.

Creating a formatter repeatedly is unnecessary. We want a shared cache so different components can reuse formatter instances.

### **Architecture**

**Component A — useListFormat()**

**Component B — useListFormat()**

**Component C — useListFormat()**

**Shared Formatter Cache**

One cache instance per JavaScript module instance

**Reusable Intl.ListFormat instances**

### **Step 1: Create a shared cache**

Create `intlCache.js`.

```javascript
class LRUCache {
  constructor(maxSize = 50) {
    if (!Number.isInteger(maxSize) || maxSize <= 0) {
      throw new RangeError("maxSize must be a positive integer");
    }

    this.maxSize = maxSize;
    this.cache = new Map();

    this.stats = {
      hits: 0,
      misses: 0,
      evictions: 0,
    };
  }

  get(key) {
    if (!this.cache.has(key)) {
      this.stats.misses++;
      return undefined;
    }

    const value = this.cache.get(key);

    // Move recently accessed item to the end.
    this.cache.delete(key);
    this.cache.set(key, value);

    this.stats.hits++;

    return value;
  }

  set(key, value) {
    if (this.cache.has(key)) {
      this.cache.delete(key);
    }

    this.cache.set(key, value);

    if (this.cache.size > this.maxSize) {
      const oldestKey = this.cache.keys().next().value;

      this.cache.delete(oldestKey);
      this.stats.evictions++;
    }

    return value;
  }

  clear() {
    this.cache.clear();

    this.stats = {
      hits: 0,
      misses: 0,
      evictions: 0,
    };
  }

  getStats() {
    const { hits, misses, evictions } = this.stats;
    const total = hits + misses;

    return {
      hits,
      misses,
      evictions,
      size: this.cache.size,
      maxSize: this.maxSize,
      hitRate: total ? hits / total : 0,
    };
  }
}

export const intlCache = new LRUCache(50);
```

### **Step 2: Create formatter factory**

Create `formatterFactory.js`.

```javascript
import { intlCache } from "./intlCache";

const FORMATTERS = {
  number: Intl.NumberFormat,
  date: Intl.DateTimeFormat,
  list: Intl.ListFormat,
};

function stableStringify(value) {
  if (value === null || typeof value !== "object") {
    return JSON.stringify(value);
  }

  if (Array.isArray(value)) {
    return `[${value.map(stableStringify).join(",")}]`;
  }

  const keys = Object.keys(value).sort();

  return `{${keys
    .map((key) => `${JSON.stringify(key)}:${stableStringify(value[key])}`)
    .join(",")}}`;
}

export function getIntlFormatter({ type, locale = "en-US", options = {} }) {
  const Formatter = FORMATTERS[type];

  if (!Formatter) {
    throw new RangeError(`Unsupported formatter: ${type}`);
  }

  // Canonicalize locale identifiers.
  const canonicalLocales = Intl.getCanonicalLocales(locale);

  const key = stableStringify({
    type,
    locale: canonicalLocales,
    options,
  });

  const cached = intlCache.get(key);

  if (cached) {
    return cached;
  }

  const formatter = new Formatter(locale, options);

  intlCache.set(key, formatter);

  return formatter;
}
```

The cache uses the following key:

```javascript
{
  type: 'list',
  locale: ['en-US'],
  options: {
    type: 'conjunction',
    style: 'long'
  }
}
```

**Important:** This serializer is intended for ordinary Intl options containing JSON-compatible primitive values and nested plain objects/arrays. For a general-purpose serializer, validate the input types and handle unsupported values explicitly.

### **Step 3: Use the shared cache in React**

```javascript
import { useMemo, useCallback } from "react";
import { getIntlFormatter } from "./formatterFactory";

export function useCachedListFormat({
  locale = "en-US",
  type = "conjunction",
  style = "long",
} = {}) {
  const formatter = useMemo(() => {
    return getIntlFormatter({
      type: "list",
      locale,
      options: {
        type,
        style,
      },
    });
  }, [locale, type, style]);

  const format = useCallback((items) => formatter.format(items), [formatter]);

  return {
    format,
    formatter,
  };
}
```

Now multiple components can request the same configuration and receive the same formatter instance.

### **Complexity**

| Operation          | Average complexity |
| ------------------ | ------------------ |
| Cache lookup       | O(1)               |
| Cache insertion    | O(1)               |
| LRU update         | O(1)               |
| Eviction           | O(1)               |
| Formatter creation | Runtime-dependent  |

**Senior interview consideration:** In SSR, module-level caches may be shared across requests in a server process. Keep them bounded, avoid storing user-specific mutable data, and ensure their configuration is safe to share. Formatter instances are suitable for reuse.

# **4. Implement a localized list of clickable links using&#x20;**`formatToParts()`

**Problem statement**

Display a localized list of links:

- React
- Angular
- Vue

The separators must be generated automatically according to the selected locale.

Clicking an item should navigate to its corresponding URL.

### **Why&#x20;**`formatToParts()`**?**

A normal `format()` call returns one complete string.

We cannot reliably identify the boundaries of individual elements by splitting that string on commas because punctuation differs between locales.

`formatToParts()` solves this.

### **Implementation**

```javascript
import React, { useMemo } from "react";

function LocalizedLinks({ items, locale = "en-US" }) {
  const formatter = useMemo(() => {
    return new Intl.ListFormat(locale, {
      type: "conjunction",
      style: "long",
    });
  }, [locale]);

  const parts = formatter.formatToParts(items.map((item) => item.label));

  let itemIndex = 0;

  return (
    <div>
      {parts.map((part, index) => {
        if (part.type === "literal") {
          return (
            <React.Fragment key={`literal-${index}`}>
              {part.value}
            </React.Fragment>
          );
        }

        const item = items[itemIndex++];

        return (
          <a key={item.id} href={item.url}>
            {part.value}
          </a>
        );
      })}
    </div>
  );
}

export default LocalizedLinks;
```

### **Usage**

```javascript
const frameworks = [
  {
    id: 1,
    label: "React",
    url: "/react",
  },
  {
    id: 2,
    label: "Angular",
    url: "/angular",
  },
  {
    id: 3,
    label: "Vue",
    url: "/vue",
  },
];

function App() {
  return <LocalizedLinks items={frameworks} locale="en-US" />;
}
```

Example output:

**English**

React, Angular, and Vue

**Spanish**

React, Angular y Vue

### **Important edge cases**

1. Duplicate labels: Use item IDs, not labels, as React keys.
2. Empty array: Returns an empty list.
3. Single item: No separator is generated.
4. Dynamic locale: Recreate the formatter when locale changes.
5. Dynamic items: Generate parts from the latest items.

**Security consideration:** If URLs come from external data, validate allowed URL schemes and destinations. For ordinary internal navigation, consider React Router's `Link` component instead of an anchor.

# **5. Handle server-side rendering with different server and browser locales**

**Problem statement**

Your application renders on the server using `en-US`, but the browser prefers `en-GB`.

The server and browser might produce different list formatting.

We need to prevent hydration mismatches without losing the ability to update the locale.

### **Recommended approach: Server locale as initial locale**

**Step 1: Determine locale on the server**

For example, use the user's language preference from a cookie or application profile.

```javascript
// Server-side code

function getInitialLocale(request) {
  return request.cookies?.locale || "en-US";
}
```

**Step 2: Pass locale to the React component**

```javascript
function Page({ initialLocale }) {
  const items = ["React", "Angular", "Vue"];

  return <LocalizedList initialLocale={initialLocale} items={items} />;
}
```

**Step 3: Use the same locale during initial hydration**

```javascript
import React, { useEffect, useMemo, useState } from "react";

function LocalizedList({ initialLocale, items }) {
  const [locale, setLocale] = useState(initialLocale);

  const formatter = useMemo(() => {
    return new Intl.ListFormat(locale, {
      type: "conjunction",
      style: "long",
    });
  }, [locale]);

  useEffect(() => {
    // Only update after hydration.
    const browserLocale = navigator.language;

    if (browserLocale) {
      setLocale(browserLocale);
    }
  }, []);

  return (
    <div>
      <p>{formatter.format(items)}</p>
      <p>Current locale: {locale}</p>
    </div>
  );
}
```

### **Execution flow**

**Server determines en-US**

**Server renders en-US**

**Browser hydrates using en-US**

**Hydration completes**

**Browser switches to en-GB**

### **Senior-level edge cases**

**1. ICU/CLDR version differences**

Even with the same locale, server and browser formatting data may differ.

For strict consistency, use compatible internationalization data or serialize the server-generated initial output and ensure the initial client render uses the same result.

**2. Time zone differences**

This is particularly important with `Intl.DateTimeFormat`.

Explicitly provide the same time zone on both environments.

```javascript
new Intl.DateTimeFormat("en-US", {
  timeZone: "UTC",
  dateStyle: "long",
});
```

**3. Avoid using&#x20;**`navigator.language`**&#x20;during initial rendering.**

The `navigator` object is unavailable in a normal Node.js SSR environment.

Use it inside `useEffect` or obtain the locale from request information.

**Interview takeaway:** Initial server rendering and client hydration must use the same inputs and compatible formatting behavior.

# **6. Implement a formatter cache with configurable maximum size and cache statistics**

This extends the LRU implementation from question 3.

**Problem statement**

Build a reusable formatter cache that supports:

- Configurable maximum size.
- Cache hits.
- Cache misses.
- Evictions.
- Hit rate.
- Cache size.
- Runtime capacity changes.
- Cache clearing.

### **Implementation**

```javascript
class FormatterCache {
  constructor(maxSize = 50) {
    this.validateSize(maxSize);

    this.maxSize = maxSize;
    this.cache = new Map();

    this.hits = 0;
    this.misses = 0;
    this.evictions = 0;
  }

  validateSize(size) {
    if (!Number.isInteger(size) || size <= 0) {
      throw new RangeError("Cache size must be a positive integer");
    }
  }

  get(key) {
    if (!this.cache.has(key)) {
      this.misses++;
      return undefined;
    }

    const value = this.cache.get(key);

    this.cache.delete(key);
    this.cache.set(key, value);

    this.hits++;

    return value;
  }

  set(key, value) {
    if (this.cache.has(key)) {
      this.cache.delete(key);
    }

    this.cache.set(key, value);

    this.evictIfNeeded();

    return value;
  }

  evictIfNeeded() {
    while (this.cache.size > this.maxSize) {
      const oldestKey = this.cache.keys().next().value;

      this.cache.delete(oldestKey);
      this.evictions++;
    }
  }

  resize(newSize) {
    this.validateSize(newSize);

    this.maxSize = newSize;
    this.evictIfNeeded();
  }

  getStats() {
    const total = this.hits + this.misses;

    return {
      hits: this.hits,
      misses: this.misses,
      evictions: this.evictions,
      size: this.cache.size,
      maxSize: this.maxSize,
      hitRate: total === 0 ? 0 : Number((this.hits / total).toFixed(4)),
    };
  }

  resetStats() {
    this.hits = 0;
    this.misses = 0;
    this.evictions = 0;
  }

  clear() {
    this.cache.clear();
    this.resetStats();
  }
}
```

### **Usage**

```javascript
const cache = new FormatterCache(3);

cache.set("en-US", "formatter-1");
cache.set("fr-FR", "formatter-2");
cache.set("de-DE", "formatter-3");

cache.get("en-US"); // Cache hit

cache.set("es-ES", "formatter-4");
// fr-FR is evicted

console.log(cache.getStats());
```

Output:

```javascript
{
  hits: 1,
  misses: 0,
  evictions: 1,
  size: 3,
  maxSize: 3,
  hitRate: 1
}
```

### **Test runtime resizing**

```javascript
cache.resize(2);

console.log(cache.getStats());
```

The oldest remaining entry is evicted until the cache contains two entries.

### **Complexity**

| Operation    | Average complexity |
| ------------ | ------------------ |
| `get()`      | O(1)               |
| `set()`      | O(1)               |
| `resize()`   | O(N) in worst case |
| `getStats()` | O(1)               |
| `clear()`    | O(N)               |

### **Interview follow-up: How do you interpret cache hit rate?**

\\[ \text{Hit Rate} = \frac{\text{Hits}}{\text{Hits}+\text{Misses}} \\]

For example:

- 80 hits
- 20 misses

Hit rate = 80%.

A higher hit rate generally means better formatter reuse, although it does not automatically mean the application is faster.

**Important:** The cache in this example is generic. To use it for `Intl` formatters, store actual formatter instances as values and use a canonical configuration key, as implemented in question 3.

# **7. Handle generators, empty iterables, duplicate elements, and invalid locale configurations**

**Problem statement**

Build a robust list-formatting utility that handles real-world input rather than assuming every input is a valid array.

### **Requirements**

| Scenario            | Expected behavior   |
| ------------------- | ------------------- |
| Empty array         | Return `''`         |
| Single item         | Return item         |
| Duplicate elements  | Preserve duplicates |
| Set                 | Format its values   |
| Generator           | Consume and format  |
| Exhausted generator | Return `''`         |
| Null input          | Throw `TypeError`   |
| Non-iterable input  | Throw `TypeError`   |
| Invalid locale      | Throw `RangeError`  |
| Invalid type/style  | Throw `RangeError`  |

### **Implementation**

```javascript
function formatLocalizedList(items, locale = "en-US", options = {}) {
  // Validate input
  if (
    items == null ||
    typeof items === "string" ||
    typeof items[Symbol.iterator] !== "function"
  ) {
    throw new TypeError("Expected an iterable of list items");
  }

  // Validate and canonicalize locale
  const canonicalLocale = Intl.getCanonicalLocales(locale);

  // Validate formatter configuration
  const formatter = new Intl.ListFormat(canonicalLocale, options);

  // Consume iterable once
  const values = Array.from(items);

  // Format empty, single, or multiple items
  return formatter.format(values);
}
```

### **Test 1: Empty array**

```javascript
console.log(formatLocalizedList([]));

// ''
```

### **Test 2: Single item**

```javascript
console.log(formatLocalizedList(["React"]));

// React
```

### **Test 3: Duplicate elements**

```javascript
console.log(formatLocalizedList(["React", "Vue", "React"]));

// React, Vue, and React
```

Duplicates are preserved.

### **Test 4: Set**

```javascript
const items = new Set(["React", "Vue", "Angular"]);

console.log(formatLocalizedList(items));

// React, Vue, and Angular
```

Remember that a `Set` automatically removes duplicate primitive values.

### **Test 5: Generator**

```javascript
function* generateItems() {
  yield "React";
  yield "Vue";
  yield "Angular";
}

console.log(formatLocalizedList(generateItems()));

// React, Vue, and Angular
```

### **Test 6: Exhausted generator**

```javascript
function* generateItems() {
  yield "React";
  yield "Vue";
}

const items = generateItems();

console.log(formatLocalizedList(items));
// React and Vue

console.log(formatLocalizedList(items));
// ''
```

The second call returns an empty string because the generator has already been consumed.

### **Test 7: Invalid locale**

```javascript
formatLocalizedList(["React", "Vue"], "invalid_locale");
```

Throws:

```plaintext
RangeError
```

### **Test 8: Invalid options**

```javascript
formatLocalizedList(["React", "Vue"], "en-US", {
  type: "invalid",
});
```

Throws:

```plaintext
RangeError
```

### **Test 9: Non-iterable input**

```javascript
formatLocalizedList(123);
```

Throws:

```plaintext
TypeError
```

### **Important senior-level consideration: Lazy vs eager iterables**

Our implementation uses:

```javascript
const values = Array.from(items);
```

This eagerly consumes the entire iterable and creates an array.

Advantages:

- Predictable input.
- Can inspect and reuse values.
- Handles generators consistently.

Disadvantages:

- Additional O(N) memory.
- Infinite generators will never finish.
- Large iterables may consume significant memory.

For ordinary UI lists, this is generally acceptable. For potentially unbounded streams, you need a separate bounded-input strategy.

# **Final architecture: Putting everything together**

These seven exercises can be combined into one reusable internationalization utility.

## **Internationalization architecture**

**React Components**

Lists · Currency · Dates · Links

**Custom React Hooks**

useListFormat · useIntlFormatter

**Formatter Factory**

Locale normalization · Options validation

**Shared LRU Cache**

Reuse · Eviction · Statistics

**NumberFormat**

**DateTimeFormat**

**ListFormat**

## **Senior interview checklist**

**Implementation progress**

# **0/7**

Implement useListFormat with dynamic locale and options

Build generic useIntlFormatter

Create a shared LRU formatter cache

Render localized clickable links using formatToParts

Prevent SSR hydration mismatches

Implement cache statistics and runtime resizing

Handle generators, duplicates, empty inputs and invalid configurations

Reset progress

**My recommendation for senior React interviews:** Pay particular attention to questions 2, 3, 5, and 7. They test architecture, performance, SSR correctness, and JavaScript runtime behavior rather than just knowledge of the Intl API.
