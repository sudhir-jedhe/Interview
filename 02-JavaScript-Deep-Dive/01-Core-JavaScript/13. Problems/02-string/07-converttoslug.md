Your implementation works for the basic examples, but it has a few edge cases:

- Multiple spaces create multiple hyphens.
- Leading/trailing spaces create leading/trailing hyphens.
- Tabs and newlines are not handled.
- Special characters are not removed.
- Empty or whitespace-only strings should return `""`.

## **1. Improved implementation**

```javascript
export const convertToSlug = (inputText) => {
  return inputText.trim().toLowerCase().replace(/\s+/g, "-");
};
```

### **Examples**

```javascript
convertToSlug("This is an example string");
// "this-is-an-example-string"

convertToSlug("  Hello   World  ");
// "hello-world"

convertToSlug("JavaScript Developer");
// "javascript-developer"

convertToSlug("");
// ""

convertToSlug("Hello\nWorld");
// "hello-world"
```

## **2. Production-ready implementation**

If you also want to remove special characters and support accented characters:

```javascript
export const convertToSlug = (inputText) => {
  return inputText
    .normalize("NFKD")
    .toLowerCase()
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
};
```

Examples:

```javascript
convertToSlug("Hello World!");
// "hello-world"

convertToSlug("  React & JavaScript  ");
// "react-javascript"

convertToSlug("Café Développeur");
// "cafe-developpeur"

convertToSlug("Hello---World");
// "hello-world"

convertToSlug("123 ABC");
// "123-abc"
```

## **3. Without regex**

```javascript
export const convertToSlug = (inputText) => {
  const slugCharacters = [];
  let previousWasSeparator = true;

  for (const currentChar of inputText.toLowerCase()) {
    const isAlphaNumeric = /^[a-z0-9]$/.test(currentChar);

    if (isAlphaNumeric) {
      slugCharacters.push(currentChar);
      previousWasSeparator = false;
    } else if (!previousWasSeparator) {
      slugCharacters.push("-");
      previousWasSeparator = true;
    }
  }

  if (slugCharacters[slugCharacters.length - 1] === "-") {
    slugCharacters.pop();
  }

  return slugCharacters.join("");
};
```

## **4. Complexity**

For all three approaches:

- **Time:** O(N), where N is the input length.
- **Space:** O(N), for the resulting slug.

## **5. Senior-level interview follow-up questions**

1. How would you support Unicode characters from different languages?
2. How would you handle emojis?
3. How would you prevent duplicate slugs in a database?
4. How would you handle case-insensitive slug uniqueness?
5. How would you generate a slug from a very large string?
6. How would you preserve SEO-friendly characters such as accented letters?
7. How would you make slug generation deterministic?

**Interview recommendation:** Start with the improved implementation, explain whitespace normalization, then discuss special-character handling and Unicode as additional requirements.

# `convertToSlug`**&#x20;– 7 Senior-Level Interview Follow-ups**

Let's handle each requirement with practical JavaScript implementations, trade-offs, and interview points.

## **1. How would you support Unicode characters from different languages?**

The basic regex `/[^a-z0-9]/g` removes characters outside the English alphabet. That means scripts such as Hindi, Japanese, Arabic, and Chinese are lost.

Use Unicode property escapes:

```javascript
export const convertToSlug = (inputText) => {
  return inputText
    .normalize("NFC")
    .toLowerCase()
    .trim()
    .replace(/[^\p{L}\p{N}]+/gu, "-")
    .replace(/^-+|-+$/g, "");
};
```

**Important Unicode properties:**

- `\p{L}` — any Unicode letter.
- `\p{N}` — any Unicode number.
- `u` — enables Unicode-aware regex behavior.
- `g` — replaces all matches.

Examples:

```javascript
convertToSlug("Hello World");
// "hello-world"

convertToSlug("नमस्ते दुनिया");
// "नमस्ते-दुनिया"

convertToSlug("こんにちは 世界");
// "こんにちは-世界"

convertToSlug("مرحبا بالعالم");
// "مرحبا-بالعالم"
```

`normalize("NFC")` ensures canonically equivalent Unicode text uses a consistent representation.

## **2. How would you handle emojis?**

First, decide the product requirement:

- Remove emojis: `Hello 😀 World` → `hello-world`
- Preserve emojis: `Hello 😀 World` → `hello-😀-world`
- Convert emojis to text: `Hello 😀` → `hello-smiling-face`

For most SEO-oriented slugs, removing emojis is a reasonable default.

The Unicode implementation above already removes most emojis because they are not letters or numbers.

If you want to explicitly remove emoji characters:

```javascript
export const convertToSlug = (inputText) => {
  return inputText
    .normalize("NFC")
    .toLowerCase()
    .replace(/\p{Extended_Pictographic}/gu, " ")
    .replace(/[^\p{L}\p{N}]+/gu, "-")
    .replace(/^-+|-+$/g, "");
};
```

```javascript
convertToSlug("React 😀 Developer 🚀");
// "react-developer"
```

Note: Some emoji sequences contain variation selectors, modifiers, and joiners. `Extended_Pictographic` is useful, but it is not a complete definition of every possible emoji sequence.

## **3. How would you prevent duplicate slugs in a database?**

Two different records can generate the same slug.

For example:

```javascript
"React Developer!";
"React Developer";
"REACT DEVELOPER";
```

All generate:

```plaintext
react-developer
```

**Solution: Generate a unique slug and enforce uniqueness in the database.**

One common strategy is to append a numeric suffix:

```javascript
const generateUniqueSlug = async (title, repository) => {
  const baseSlug = convertToSlug(title);

  let slug = baseSlug;
  let counter = 1;

  while (await repository.exists(slug)) {
    slug = `${baseSlug}-${counter}`;
    counter++;
  }

  return slug;
};
```

Example:

```plaintext
react-developer
react-developer-1
react-developer-2
```

**Important production consideration:** This loop alone is not concurrency-safe. Two requests might both check the same slug before either inserts it.

Use a database unique constraint:

```sql
CREATE UNIQUE INDEX unique_slug ON articles(slug);
```

Then:

1. Generate a candidate slug.
2. Attempt to insert the record.
3. If the database reports a unique-constraint violation, generate another candidate.
4. Retry a limited number of times.

The database constraint is the final protection against duplicates.

## **4. How would you handle case-insensitive slug uniqueness?**

The following should be treated as equivalent:

```plaintext
React-Developer
react-developer
REACT-DEVELOPER
```

A simple approach is to normalize before storing:

```javascript
const slug = convertToSlug(title).toLowerCase();
```

Then enforce uniqueness on the normalized slug.

For PostgreSQL, you can use a case-insensitive unique index:

```sql
CREATE UNIQUE INDEX unique_slug_ci
ON articles (LOWER(slug));
```

Alternatively, store two fields:

```javascript
{
  title: "React Developer",
  slug: "React-Developer",
  slugKey: "react-developer"
}
```

Create a unique index on `slugKey`.

```sql
CREATE UNIQUE INDEX unique_slug_key
ON articles (slug_key);
```

**Interview point:** Application-level lowercase conversion is useful, but database-level uniqueness is essential. For international text, define exactly how case normalization works instead of assuming English lowercase rules are sufficient.

## **5. How would you generate a slug from a very large string?**

For a large input, avoid creating multiple intermediate arrays using:

```javascript
inputText.split(" ")
   .map(...)
   .filter(...)
   .join("-");
```

A single-pass implementation reduces intermediate allocations:

```javascript
export const convertToSlug = (inputText) => {
  let slugText = "";
  let previousWasSeparator = true;

  for (const currentChar of inputText.normalize("NFC").toLowerCase()) {
    const isValidSlugChar = /[\p{L}\p{N}]/u.test(currentChar);

    if (isValidSlugChar) {
      slugText += currentChar;
      previousWasSeparator = false;
    } else if (!previousWasSeparator) {
      slugText += "-";
      previousWasSeparator = true;
    }
  }

  return slugText.endsWith("-") ? slugText.slice(0, -1) : slugText;
};
```

**Complexity:**

- Time: O(N), approximately, for a fixed Unicode-processing implementation.
- Space: O(N) for the output.
- Intermediate arrays: avoided.

For extremely large inputs, consider streaming:

```javascript
async function processChunks(readableStream, writeChunk) {
  let previousWasSeparator = true;

  for await (const chunk of readableStream) {
    for (const currentChar of chunk) {
      const isValidSlugChar = /[\p{L}\p{N}]/u.test(currentChar);

      if (isValidSlugChar) {
        writeChunk(currentChar.toLowerCase());
        previousWasSeparator = false;
      } else if (!previousWasSeparator) {
        writeChunk("-");
        previousWasSeparator = true;
      }
    }
  }
}
```

This is a conceptual streaming example, not a complete Unicode-safe implementation: chunks may split surrogate pairs or combining-character sequences. A production stream processor must preserve those boundaries and handle normalization across chunks.

**Senior-level point:** If the input is already a JavaScript string in memory, streaming the output does not eliminate the memory used by the original input.

## **6. How would you preserve SEO-friendly characters such as accented letters?**

There are two common approaches.

**Approach A: Preserve accented characters**

Use Unicode normalization with NFC and retain letters, combining marks, and numbers.

```javascript
export const convertToSlug = (inputText) => {
  return inputText
    .normalize("NFC")
    .toLowerCase()
    .trim()
    .replace(/[^\p{L}\p{M}\p{N}]+/gu, "-")
    .replace(/^-+|-+$/g, "");
};
```

Examples:

```javascript
convertToSlug("Café Développeur");
// "café-développeur"

convertToSlug("São Paulo");
// "são-paulo"

convertToSlug("नमस्ते दुनिया");
// "नमस्ते-दुनिया"
```

Notice `\p{M}`: it preserves combining marks used by many writing systems.

**Approach B: Transliterate accented characters**

Some websites prefer ASCII-only URLs.

```javascript
const slug = "Café Développeur"
  .normalize("NFD")
  .replace(/[\u0300-\u036f]/g, "")
  .toLowerCase()
  .replace(/[^a-z0-9]+/g, "-")
  .replace(/^-+|-+$/g, "");

// "cafe-developpeur"
```

For broader language support, use a maintained transliteration library rather than manually removing combining marks. Transliteration is language-dependent and cannot reliably convert every script into ASCII.

| Approach         | Output             | Benefit                   |
| ---------------- | ------------------ | ------------------------- |
| Preserve Unicode | `café-développeur` | Retains original spelling |
| Transliterate    | `cafe-developpeur` | ASCII-friendly URLs       |

**Interview point:** Preserving Unicode is not inherently worse for SEO. Choose based on URL compatibility, language requirements, and product conventions.

## **7. How would you make slug generation deterministic?**

Deterministic means:

> The same input and same configuration always produce the same output.

For example:

```javascript
convertToSlug("React Developer");
// "react-developer"

convertToSlug("React Developer");
// "react-developer"
```

A deterministic implementation should define:

1. Unicode normalization: NFC or NFKC.
2. Case conversion rules.
3. Allowed characters.
4. Separator character.
5. Treatment of emojis and punctuation.
6. Transliteration rules, if applicable.
7. Algorithm version.

Example:

```javascript
const SLUG_VERSION = 1;

export const convertToSlug = (inputText) => {
  return inputText
    .normalize("NFC")
    .toLowerCase()
    .replace(/[^\p{L}\p{M}\p{N}]+/gu, "-")
    .replace(/^-+|-+$/g, "");
};
```

For a production system, you can store the algorithm version:

```javascript
{
  title: "Café Developer",
  slug: "café-developer",
  slugVersion: 1
}
```

This helps when slug-generation rules change later.

**Important distinction:**

- Deterministic generation means the same input produces the same slug.
- Unique generation means different database records cannot share a slug.

These are separate requirements. Adding a numeric suffix based on database availability makes the final slug dependent on existing records.

## **Final interview summary**

| Question                    | Recommended solution                                     |
| --------------------------- | -------------------------------------------------------- |
| Unicode support             | Unicode property escapes (`\p{L}`, `\p{M}`, `\p{N}`)     |
| Emoji handling              | Remove, preserve, or transliterate based on requirements |
| Duplicate prevention        | Database unique constraint + retry                       |
| Case-insensitive uniqueness | Normalized slug key + unique index                       |
| Large strings               | Single-pass processing or streaming                      |
| Accented characters         | NFC normalization; optional transliteration              |
| Deterministic output        | Fixed normalization and slug-generation rules            |

## **Additional senior-level follow-up questions**

1. What is the difference between NFC, NFD, NFKC, and NFKD?
2. Why can `toLowerCase()` behave differently from locale-specific case conversion?
3. How would you handle slug changes without breaking existing URLs?
4. How would you design slug generation for a distributed system with multiple application servers?
5. How would you test Unicode slug generation with property-based testing?
6. How would you handle reserved URL characters and URL encoding?
7. Should a slug be generated from a title every time the title changes, or should it remain stable?

**My recommendation:** For a senior JavaScript interview, focus especially on Unicode normalization, database concurrency, deterministic generation, and URL backward compatibility. These demonstrate that you understand more than just string manipulation.

# **Advanced&#x20;**`convertToSlug`**&#x20;– Senior-Level Follow-ups**

These seven questions move beyond string manipulation into Unicode, URL design, database consistency, distributed systems, and testing.

## **1. What is the difference between NFC, NFD, NFKC, and NFKD?**

Unicode allows some characters to be represented in multiple ways.

For example, `é` can be represented as:

- One character: `é` (U+00E9).
- Two characters: `e` + combining acute accent (U+0065 U+0301).

They look identical but have different underlying representations.

Unicode normalization makes equivalent text consistent.

| Form | Meaning                     | Behavior                                             |
| ---- | --------------------------- | ---------------------------------------------------- |
| NFC  | Canonical Composition       | Decomposes, then recomposes where possible           |
| NFD  | Canonical Decomposition     | Decomposes into base characters and combining marks  |
| NFKC | Compatibility Composition   | Applies compatibility decomposition, then recomposes |
| NFKD | Compatibility Decomposition | Applies compatibility decomposition                  |

### **JavaScript example**

```javascript
const precomposedText = "\u00E9"; // é
const decomposedText = "\u0065\u0301"; // e + combining accent

console.log(precomposedText === decomposedText);
// false

console.log(precomposedText.normalize("NFC") === decomposedText.normalize("NFC"));
// true

console.log(precomposedText.normalize("NFD") === decomposedText.normalize("NFD"));
// true
```

### **Compatibility normalization example**

```javascript
const compatibilitySampleText = "① Ａ ﬁ";

console.log(compatibilitySampleText.normalize("NFC"));
// "① Ａ ﬁ"

console.log(compatibilitySampleText.normalize("NFKC"));
// "1 A fi"
```

NFKC converts compatibility characters into their standard equivalents.

**Which should you use for slugs?**

- NFC: Good default when preserving the original spelling matters.
- NFD: Useful when you intentionally want to separate accents from base characters.
- NFKC: Useful when compatibility-equivalent forms should be treated alike.
- NFKD: Useful for compatibility decomposition and some transliteration pipelines.

Be careful: NFKC and NFKD can change distinctions that matter in some languages. Normalization is not the same as transliteration or security sanitization.

## **2. Why can&#x20;**`toLowerCase()`**&#x20;behave differently from locale-specific case conversion?**

JavaScript provides two relevant methods:

```javascript
inputText.toLowerCase();
inputText.toLocaleLowerCase("tr");
```

Some languages have special casing rules.

### **Example: Turkish I**

```javascript
console.log("ISTANBUL".toLowerCase());
// "istanbul"

console.log("ISTANBUL".toLocaleLowerCase("tr"));
// "ıstanbul"
```

In Turkish:

- `I` becomes `ı` (dotless i).
- `İ` becomes `i`.

Other languages can also have contextual casing rules, such as Greek sigma.

### **How to handle it**

If the slug belongs to a known language, use locale-specific conversion:

```javascript
const convertToSlug = (inputText, locale = "en") => {
  return inputText
    .normalize("NFC")
    .toLocaleLowerCase(locale)
    .replace(/[^\p{L}\p{M}\p{N}]+/gu, "-")
    .replace(/^-+|-+$/g, "");
};
```

Example:

```javascript
convertToSlug("ISTANBUL", "tr");
// "ıstanbul"

convertToSlug("HELLO WORLD", "en");
// "hello-world"
```

**Interview point:** Locale should be explicit and consistent. Do not depend on the server's default locale because different servers could produce different results.

## **3. How would you handle slug changes without breaking existing URLs?**

Imagine an article originally has this URL:

```plaintext
/articles/react-basics
```

Later, its title changes and the new slug becomes:

```plaintext
/articles/advanced-react-guide
```

If you simply replace the old slug, existing bookmarks and search-engine links will stop working.

### **Solution: Maintain slug history and redirects**

Database design:

**articles**

```javascript
{
  id: 101,
  title: "Advanced React Guide",
  currentSlug: "advanced-react-guide"
}
```

**article_slug_history**

```javascript
[
  {
    articleId: 101,
    slug: "react-basics",
  },
  {
    articleId: 101,
    slug: "advanced-react-guide",
  },
];
```

When someone visits:

```plaintext
/articles/react-basics
```

The server:

1. Looks up the requested slug.
2. Finds the associated article.
3. Checks whether it is the current slug.
4. If it is an old slug, redirects to the current URL.

Example using Express:

```javascript
app.get("/articles/:slug", async (request, response) => {
  const requestedSlug = request.params.slug;

  const article = await findArticleBySlug(requestedSlug);

  if (!article) {
    return response.status(404).send("Article not found");
  }

  if (requestedSlug !== article.currentSlug) {
    return response.redirect(
      301,
      `/articles/${encodeURIComponent(article.currentSlug)}`,
    );
  }

  return response.json(article);
});
```

Here, `findArticleBySlug()` represents a database lookup across current slugs and historical slugs.

### **Important production considerations**

- Use permanent redirects (301 or 308) when the change is permanent.
- Store historical slugs with a unique constraint.
- Prevent one article from claiming another article's old slug.
- Avoid redirect loops.
- Update canonical URLs and sitemaps.
- Perform the slug update and history insertion transactionally.

**Interview point:** A slug is part of a public URL contract. Changing a title should not automatically invalidate previously published URLs.

## **4. How would you design slug generation for a distributed system with multiple application servers?**

Imagine three application servers receive requests simultaneously:

**Incoming requests**

Same title: React Developer

**Server A**

react-developer

**Server B**

react-developer

**Server C**

react-developer

**Shared database**

**Unique constraint**

Enforced

Only one insert can claim the same normalized slug.

Server A

Success

Server B

Conflict → retry

Server C

Conflict → retry

### **Recommended architecture**

1. Every server uses the same deterministic slug-generation algorithm.
2. Each server generates a candidate slug.
3. The database enforces a unique constraint.
4. If insertion fails due to a duplicate, generate another candidate.
5. Retry a limited number of times.

Example:

```javascript
async function createArticle(title, database) {
  const baseSlug = convertToSlug(title);

  for (let attemptIndex = 0; attemptIndex < 5; attemptIndex++) {
    const slug = attemptIndex === 0 ? baseSlug : `${baseSlug}-${attemptIndex}`;

    try {
      return await database.article.create({
        data: { title, slug },
      });
    } catch (error) {
      if (error.code !== "P2002") {
        throw error;
      }
    }
  }

  throw new Error("Unable to generate a unique slug");
}
```

`P2002` is Prisma's unique-constraint error code. Other database libraries have different error codes.

### **Alternative: Use an ID-based suffix**

```plaintext
react-developer-101
react-developer-102
react-developer-103
```

You can use a database-generated ID or another unique identifier.

**Which approach is better?**

| Approach           | Advantage                   | Trade-off                      |
| ------------------ | --------------------------- | ------------------------------ |
| Numeric suffix     | Readable URLs               | Requires collision handling    |
| Database ID suffix | Naturally unique identifier | Less clean URLs                |
| Random suffix      | Easy to generate            | Less predictable               |
| Distributed ID     | Works across servers        | More implementation complexity |

**Senior-level point:** Redis locks are not a replacement for database uniqueness. The database must remain the final authority.

## **5. How would you test Unicode slug generation with property-based testing?**

Traditional unit tests check specific examples.

Property-based testing generates many random inputs and verifies general rules.

A popular JavaScript library is fast-check.

Install:

```bash
npm install --save-dev fast-check
```

### **Example implementation**

```javascript
export const convertToSlug = (inputText) => {
  return inputText
    .normalize("NFC")
    .toLowerCase()
    .replace(/[^\p{L}\p{M}\p{N}]+/gu, "-")
    .replace(/^-+|-+$/g, "");
};
```

### **Property-based tests**

```javascript
import fastCheck from "fast-check";
import { describe, it, expect } from "vitest";
import { convertToSlug } from "./slug";

describe("convertToSlug", () => {
  it("is deterministic", () => {
    fastCheck.assert(
      fastCheck.property(fastCheck.string(), (inputText) => {
        expect(convertToSlug(inputText)).toBe(convertToSlug(inputText));
      }),
    );
  });

  it("never has leading or trailing hyphens", () => {
    fastCheck.assert(
      fastCheck.property(fastCheck.string(), (inputText) => {
        const slug = convertToSlug(inputText);

        expect(slug).not.toMatch(/^-|-$/);
      }),
    );
  });

  it("never contains consecutive hyphens", () => {
    fastCheck.assert(
      fastCheck.property(fastCheck.string(), (inputText) => {
        const slug = convertToSlug(inputText);

        expect(slug).not.toContain("--");
      }),
    );
  });

  it("contains only allowed characters", () => {
    fastCheck.assert(
      fastCheck.property(fastCheck.string(), (inputText) => {
        const slug = convertToSlug(inputText);

        expect(slug).toMatch(/^[\p{L}\p{M}\p{N}-]*$/u);
      }),
    );
  });

  it("produces the same slug for canonically equivalent text", () => {
    fastCheck.assert(
      fastCheck.property(fastCheck.string(), (inputText) => {
        expect(convertToSlug(inputText.normalize("NFC"))).toBe(
          convertToSlug(inputText.normalize("NFD")),
        );
      }),
    );
  });
});
```

### **Additional test cases**

```javascript
const testCases = [
  ["Hello World", "hello-world"],
  ["  Hello   World  ", "hello-world"],
  ["Café Développeur", "café-développeur"],
  ["नमस्ते दुनिया", "नमस्ते-दुनिया"],
  ["React 😀 Developer", "react-developer"],
  ["Hello---World", "hello-world"],
  ["", ""],
  ["!!!", ""],
];
```

**Important:** Property-based tests should test the intended contract, not just repeat the implementation's assumptions. Add regression tests for any failures discovered by generated inputs.

## **6. How would you handle reserved URL characters and URL encoding?**

URLs have reserved characters with special meanings.

Examples:

| Character | Purpose                         |
| --------- | ------------------------------- |
| `/`       | Separates URL path segments     |
| `?`       | Starts query parameters         |
| `#`       | Starts fragment                 |
| `&`       | Separates query parameters      |
| `%`       | Introduces percent encoding     |
| `=`       | Separates query keys and values |

Suppose the title is:

```plaintext
React & JavaScript: Beginner's Guide!
```

Generate a clean slug:

```javascript
const slug = convertToSlug("React & JavaScript: Beginner's Guide!");

console.log(slug);
// react-javascript-beginner-s-guide
```

### **Use&#x20;**`encodeURIComponent`

When constructing a URL:

```javascript
const url = `/articles/${encodeURIComponent(slug)}`;
```

For a Unicode slug:

```javascript
const slug = "नमस्ते-दुनिया";

console.log(encodeURIComponent(slug));
// Percent-encoded URL segment
```

The browser can display the decoded Unicode URL while transmitting its encoded representation.

### **Important distinction**

```javascript
encodeURIComponent("hello/world");
// "hello%2Fworld"

encodeURI("hello/world");
// "hello/world"
```

- `encodeURIComponent()` encodes reserved characters within an individual URL component.
- `encodeURI()` preserves URL structural characters.

For slugs, generate a safe slug first and encode it as an individual path segment when constructing the URL.

**Senior-level considerations:**

- Never encode an entire URL using `encodeURIComponent()`.
- Decode path parameters only once.
- Avoid allowing `/` to become an unintended path separator.
- Validate slugs on the server.
- Handle malformed percent-encoded input safely.
- Avoid double encoding, such as `%2520` instead of `%20`.

## **7. Should a slug be generated from a title every time the title changes, or should it remain stable?**

This is an important product and architecture decision.

Consider an article:

```javascript
{
  id: 101,
  title: "React Basics",
  slug: "react-basics"
}
```

The title changes:

```plaintext
React Basics → Advanced React Guide
```

Should the slug also change?

There are two approaches.

### **Approach A: Automatically regenerate the slug**

```javascript
const updatedSlug = convertToSlug(newTitle);
```

Result:

```plaintext
/articles/react-basics
```

becomes:

```plaintext
/articles/advanced-react-guide
```

Advantages:

- Slug always reflects the title.
- URLs can remain descriptive.

Disadvantages:

- Existing links may break without redirects.
- Search-engine indexing can be affected.
- Additional redirect management is required.

### **Approach B: Keep the slug stable**

```javascript
{
  id: 101,
  title: "Advanced React Guide",
  slug: "react-basics"
}
```

Advantages:

- Existing URLs remain valid.
- No redirect required.
- Stable links for bookmarks and external references.

Disadvantages:

\- Slug may no longer reflect the latest title.

### **My recommended production approach: Stable by default**

Generate the slug when the article is first published.

After publication:

- Changing the title does not automatically change the slug.
- Allow an explicit slug-change operation.
- Save the previous slug in history.
- Redirect old URLs to the current URL.
- Enforce uniqueness at the database level.

Example:

```javascript
async function updateArticle(articleId, updates, database) {
  const article = await database.article.findUnique({
    where: { id: articleId },
  });

  if (!article) {
    throw new Error("Article not found");
  }

  // Title changes do not automatically change the slug.
  return database.article.update({
    where: { id: articleId },
    data: {
      title: updates.title ?? article.title,
    },
  });
}
```

An explicit slug change should be handled separately in a database transaction, including the history record.

## **Final architecture: Production slug generation**

## **Slug generation lifecycle**

1. **Input title**

   React & JavaScript Developer

2. **Normalize Unicode**

   NFC / locale-aware casing

3. **Generate slug**

   react-javascript-developer

4. **Check database uniqueness**

   Unique constraint + collision retry

5. **Persist article**

   Store stable slug and algorithm version

6. **Handle future changes**

   Slug history + permanent redirects

### **Senior interview revision table**

| Topic               | Key concept                    |
| ------------------- | ------------------------------ |
| Unicode             | NFC, NFD, NFKC, NFKD           |
| Locale              | `toLocaleLowerCase()`          |
| URL history         | Redirects and slug aliases     |
| Distributed systems | Unique constraints and retry   |
| Testing             | Property-based testing         |
| URL safety          | `encodeURIComponent()`         |
| Slug stability      | Stable slug + explicit changes |

### **My suggested interview practice**

Try implementing a reusable slug utility with these requirements:

1. Unicode support.
2. Configurable locale.
3. Optional emoji removal.
4. Configurable separator.
5. Optional transliteration.
6. Maximum slug length.
7. Deterministic output.
8. Unit tests and property-based tests.

One important distinction: **slug generation should be a pure function; slug uniqueness and historical URL management should be separate application/database responsibilities.**

That separation is a particularly strong senior-level design answer.
