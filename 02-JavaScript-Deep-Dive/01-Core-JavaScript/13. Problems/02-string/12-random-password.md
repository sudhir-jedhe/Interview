Your two implementations generate random strings, but there are some important differences and bugs worth understanding for JavaScript interviews.

## **1. Approach 1: Using&#x20;**`Math.random()`**&#x20;and a character set**

Your original code:

```javascript
function generatePassword() {
  let password = "";
  const allowedCharacters =
    "ABCDEFGHIJKLMNOPQRSTUVWXYZ" + "abcdefghijklmnopqrstuvwxyz0123456789@#$";

  for (let index = 1; index <= 8; index++) {
    const randomCharIndex = Math.floor(
      Math.random() * allowedCharacters.length + 1,
    );

    password += allowedCharacters.charAt(randomCharIndex);
  }

  return password;
}
```

### **Issues in your implementation**

**Issue 1: Incorrect random index**

```javascript
Math.floor(Math.random() * allowedCharacters.length + 1);
```

This can generate an index equal to `allowedCharacters.length`, which is outside the valid range.

Correct:

```javascript
Math.floor(Math.random() * allowedCharacters.length);
```

**Issue 2: Loop readability**

Instead of:

```javascript
for (let index = 1; index <= 8; index++)
```

Prefer:

```javascript
for (let index = 0; index < 8; index++)
```

### **Improved implementation**

```javascript
const generateRandomString = (length = 8) => {
  const characters =
    "ABCDEFGHIJKLMNOPQRSTUVWXYZ" +
    "abcdefghijklmnopqrstuvwxyz" +
    "0123456789@#$";

  let password = "";

  for (let index = 0; index < length; index++) {
    const randomIndex = Math.floor(Math.random() * characters.length);

    password += characters[randomIndex];
  }

  return password;
};

console.log(generateRandomString());
```

Improved readability

This is suitable for demonstrating random string generation, but `Math.random()` is not cryptographically secure. Do not use it to generate real account passwords or security tokens.

## **2. Approach 2: Using&#x20;**`Math.random().toString(36)`

Your original implementation:

```javascript
function randomPassword() {
  console.log(
    Math.random().toString(36).slice(2) +
      Math.random().toString(36).toUpperCase().slice(2),
  );
}

randomPassword();
```

### **How it works**

```javascript
Math.random();
```

Generates a pseudo-random decimal between 0 (inclusive) and 1 (exclusive).

```javascript
.toString(36)
```

Converts the number into a base-36 string using digits `0-9` and letters `a-z`.

```javascript
.slice(2)
```

Removes the leading `"0."` portion.

```javascript
.toUpperCase()
```

Converts lowercase letters to uppercase.

### **Improved implementation**

```javascript
const generateRandomToken = () => {
  const lowercaseToken = Math.random().toString(36).slice(2);
  const uppercaseToken = Math.random().toString(36).slice(2).toUpperCase();

  return lowercaseToken + uppercaseToken;
};

console.log(generateRandomToken());
```

Limitations:

- Output length is not guaranteed.
- Special characters are not guaranteed.
- Character distribution is not necessarily uniform.
- It is not cryptographically secure.

## **3. Comparison of both approaches**

| Feature                  | Character set | Base-36 conversion |
| ------------------------ | ------------- | ------------------ |
| Custom characters        | Yes           | Limited            |
| Fixed length             | Yes           | No                 |
| Special characters       | Yes           | No                 |
| Control over output      | High          | Low                |
| Cryptographically secure | No            | No                 |
| Interview usefulness     | High          | Medium             |

## **4. Important:&#x20;**`Math.random()`**&#x20;vs&#x20;**`crypto`

For security-sensitive password generation, use the Web Crypto API rather than `Math.random()`.

```javascript
const generateSecurePassword = (length = 16) => {
  const characters =
    "ABCDEFGHIJKLMNOPQRSTUVWXYZ" +
    "abcdefghijklmnopqrstuvwxyz" +
    "0123456789@#$";

  const randomValues = new Uint32Array(length);

  crypto.getRandomValues(randomValues);

  let password = "";

  for (const randomValue of randomValues) {
    password += characters[randomValue % characters.length];
  }

  return password;
};
```

This uses a cryptographically secure random source, but the modulo operation introduces a small distribution bias.

For an unbiased selection, use rejection sampling:

```javascript
const generateSecurePassword = (length = 16) => {
  const characters =
    "ABCDEFGHIJKLMNOPQRSTUVWXYZ" +
    "abcdefghijklmnopqrstuvwxyz" +
    "0123456789@#$";

  const passwordCharacters = [];
  const characterSetSize = characters.length;
  const maxValidValue =
    Math.floor(0x100000000 / characterSetSize) * characterSetSize;

  while (passwordCharacters.length < length) {
    const randomValues = new Uint32Array(
      Math.max(16, length - passwordCharacters.length),
    );

    crypto.getRandomValues(randomValues);

    for (const randomValue of randomValues) {
      if (randomValue >= maxValidValue) {
        continue;
      }

      const randomIndex = randomValue % characterSetSize;

      passwordCharacters.push(characters[randomIndex]);

      if (passwordCharacters.length === length) {
        break;
      }
    }
  }

  return passwordCharacters.join("");
};

console.log(generateSecurePassword());
```

This provides uniform character selection from the specified character set.

Note: This is a random-string generator, not a complete password policy. It does not guarantee that every character category appears in each output.

## **5. Interview follow-up questions**

Here are some useful variations to practice:

**1. Generate a random string of exactly N characters.**\
Hint: Use a configurable length parameter.

Hide hint

**2. Generate a password containing at least one uppercase, lowercase, digit, and special character.**\
Hint: Guarantee one character from each category, then securely shuffle.

Hide hint

**3. Generate a password without repeating characters.**\
Hint: Track selected characters and validate the requested length.

Hide hint

**4. Generate a random OTP of exactly 6 digits.**\
Hint: Think about leading zeros and cryptographically secure randomness.

Hide hint

**5. Shuffle a string using Fisher-Yates algorithm.**\
Hint: Use a secure random index when security matters.

Hide hint

**6. Generate a URL-safe random token.**\
Hint: Consider Web Crypto API and Base64URL encoding.

Hide hint

**Senior JavaScript interview takeaway:** Understand random index generation, character-set selection, fixed-length generation, modulo bias, cryptographic randomness, and Fisher-Yates shuffling. These are the important concepts behind this problem.

Let's solve all 6 JavaScript variations. We'll use meaningful variable names, reusable functions, edge-case handling, and the **Web Crypto API** for security-sensitive random generation.

# **1. Generate a random string of exactly N characters**

### **Implementation**

```javascript
const generateRandomString = (length = 8) => {
  if (!Number.isInteger(length) || length < 0) {
    throw new RangeError("Length must be a non-negative integer");
  }

  const characters =
    "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";

  const randomValues = new Uint32Array(length);
  crypto.getRandomValues(randomValues);

  let randomString = "";

  for (const randomValue of randomValues) {
    randomString += characters[randomValue % characters.length];
  }

  return randomString;
};

console.log(generateRandomString(12));
console.log(generateRandomString(8));
```

**Complexity:**

- Time: O(N)
- Space: O(N)

Note: The modulo operation introduces a small distribution bias. For unbiased selection, use rejection sampling, as shown in the next example.

# **2. Generate a password containing all four character categories**

Requirements:

- At least one uppercase letter.
- At least one lowercase letter.
- At least one digit.
- At least one special character.

### **Implementation**

```javascript
const generatePassword = (length = 12) => {
  if (!Number.isInteger(length) || length < 4) {
    throw new RangeError("Password length must be at least 4");
  }

  const characterGroups = [
    "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
    "abcdefghijklmnopqrstuvwxyz",
    "0123456789",
    "@#$%&*!",
  ];

  const allCharacters = characterGroups.join("");
  const passwordCharacters = [];

  // Guarantee one character from every category.
  for (const characterGroup of characterGroups) {
    passwordCharacters.push(getSecureRandomCharacter(characterGroup));
  }

  // Fill remaining positions.
  while (passwordCharacters.length < length) {
    passwordCharacters.push(getSecureRandomCharacter(allCharacters));
  }

  // Randomize character positions.
  secureShuffle(passwordCharacters);

  return passwordCharacters.join("");
};

const getSecureRandomCharacter = (characters) => {
  const randomIndex = getSecureRandomIndex(characters.length);
  return characters[randomIndex];
};

const getSecureRandomIndex = (upperBound) => {
  const randomValues = new Uint32Array(1);
  const uint32Range = 0x100000000;
  const rejectionLimit = Math.floor(uint32Range / upperBound) * upperBound;

  let randomValue;

  do {
    crypto.getRandomValues(randomValues);
    randomValue = randomValues[0];
  } while (randomValue >= rejectionLimit);

  return randomValue % upperBound;
};

const secureShuffle = (elements) => {
  for (
    let currentIndex = elements.length - 1;
    currentIndex > 0;
    currentIndex--
  ) {
    const randomIndex = getSecureRandomIndex(currentIndex + 1);

    [elements[currentIndex], elements[randomIndex]] = [
      elements[randomIndex],
      elements[currentIndex],
    ];
  }

  return elements;
};

console.log(generatePassword(16));
```

**Important:** The helper functions use rejection sampling to avoid modulo bias. The shuffle is Fisher-Yates.

Complexity:

- Time: O(N) expected.
- Space: O(N).

# **3. Generate a password without repeating characters**

Every character must appear at most once.

### **Implementation**

```javascript
const generateUniquePassword = (length = 8) => {
  const characters =
    "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789@#$";

  if (!Number.isInteger(length) || length < 0) {
    throw new RangeError("Length must be a non-negative integer");
  }

  if (length > characters.length) {
    throw new RangeError(
      "Requested length exceeds available unique characters",
    );
  }

  const availableCharacters = [...characters];

  secureShuffle(availableCharacters);

  return availableCharacters.slice(0, length).join("");
};
```

This reuses the `secureShuffle()` and `getSecureRandomIndex()` helpers from question 2.

**Example:**

```javascript
console.log(generateUniquePassword(8));
// Example: "A7@kP2#m"
```

### **Why does this work?**

1. Convert the character set into an array.
2. Shuffle the array.
3. Select the first N characters.
4. No character can repeat because the original character set contains unique characters.

Complexity:

- Time: O(K), where K is the character-set size.
- Space: O(K).

**Interview follow-up:** What if the character set itself contains duplicate characters? Deduplicate the source character set first, or validate it.

# **4. Generate a random OTP of exactly 6 digits**

An OTP must:

- Contain exactly six digits.
- Allow leading zeros.
- Use cryptographically secure randomness.

### **Implementation**

```javascript
const generateOTP = () => {
  const otpDigits = new Uint32Array(1);

  const minimum = 0;
  const maximum = 1000000;
  const uint32Range = 0x100000000;
  const rejectionLimit = Math.floor(uint32Range / maximum) * maximum;

  let randomValue;

  do {
    crypto.getRandomValues(otpDigits);
    randomValue = otpDigits[0];
  } while (randomValue >= rejectionLimit);

  const otpNumber = randomValue % maximum;

  return String(otpNumber).padStart(6, "0");
};

console.log(generateOTP());
// Example: "004821"
```

### **Why use&#x20;**`padStart()`**?**

Without it:

```javascript
String(4821);
// "4821"
```

With it:

```javascript
String(4821).padStart(6, "0");
// "004821"
```

**Important interview point:** An OTP should be represented as a string, not a number, because leading zeros are significant.

For a real authentication system, also implement expiration, attempt limits, one-time use, and server-side verification.

# **5. Shuffle a string using Fisher-Yates algorithm**

Fisher-Yates produces an unbiased shuffle when each random index is selected uniformly.

### **Implementation**

```javascript
const shuffleString = (inputText) => {
  const characters = Array.from(inputText);

  for (
    let currentIndex = characters.length - 1;
    currentIndex > 0;
    currentIndex--
  ) {
    const randomIndex = getSecureRandomIndex(currentIndex + 1);

    [characters[currentIndex], characters[randomIndex]] = [
      characters[randomIndex],
      characters[currentIndex],
    ];
  }

  return characters.join("");
};

console.log(shuffleString("JAVASCRIPT"));
// Example: "RIPTACVASJ"
```

### **Dry run**

Input: `"ABC"`

| Step    | Current index | Random index | Array |
| ------- | ------------- | ------------ | ----- |
| Initial | -             | -            | ABC   |
| 1       | 2             | 0            | CBA   |
| 2       | 1             | 0            | BCA   |

Output: `"BCA"`

### **Why Fisher-Yates?**

- Time complexity: O(N).
- Auxiliary space: O(N) for the character array.
- Each permutation has equal probability when the random index is uniform.

For ordinary UI effects, `Math.random()` may be sufficient. For security-sensitive operations, use Web Crypto as above.

# **6. Generate a URL-safe random token**

A URL-safe token should avoid characters that require special URL encoding.

We can generate secure random bytes and encode them using Base64URL.

### **Implementation**

```javascript
const generateUrlSafeToken = (byteLength = 32) => {
  if (!Number.isInteger(byteLength) || byteLength < 1) {
    throw new RangeError("Byte length must be a positive integer");
  }

  const randomBytes = new Uint8Array(byteLength);

  crypto.getRandomValues(randomBytes);

  let binaryString = "";

  for (const byte of randomBytes) {
    binaryString += String.fromCharCode(byte);
  }

  return btoa(binaryString)
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/g, "");
};

console.log(generateUrlSafeToken());
// Example: "uQ2aM5..."
// Actual output is a longer URL-safe token.
```

### **Understanding Base64URL**

Standard Base64 contains:

| Character | Base64URL replacement |
| --------- | --------------------- |
| `+`       | `-`                   |
| `/`       | `_`                   |
| `=`       | Removed               |

This makes the token suitable for URLs.

### **Important security concepts**

- 32 random bytes provide 256 bits of entropy.
- Use secure random bytes, not `Math.random()`.
- Don't expose sensitive tokens in URLs unnecessarily.
- Store authentication tokens securely and use expiration and revocation policies where appropriate.

# **Final comparison**

| Problem                     | Technique                       | Time complexity |
| --------------------------- | ------------------------------- | --------------- |
| 1. Random N characters      | Random character selection      | O(N)            |
| 2. All character categories | Category selection + shuffle    | O(N)            |
| 3. No repeated characters   | Fisher-Yates + slice            | O(K)            |
| 4. Six-digit OTP            | Secure random integer + padding | O(1)            |
| 5. Shuffle string           | Fisher-Yates                    | O(N)            |
| 6. URL-safe token           | Crypto bytes + Base64URL        | O(N)            |

# **Senior JavaScript interview follow-up questions**

**1. Why is Math.random() unsuitable for generating authentication tokens?**

Consider predictability and cryptographic security.

Hide hint

**2. Why does Math.floor(Math.random() \* length) work, but Math.floor(Math.random() \* length + 1) cause an invalid index?**

Consider the inclusive and exclusive bounds.

Hide hint

**3. What is modulo bias, and how does rejection sampling eliminate it?**

Consider a random number range that isn't divisible by the character-set size.

Hide hint

**4. Why does Fisher-Yates produce uniformly distributed permutations?**

Every remaining position must have an equal chance of receiving each remaining element.

Hide hint

**5. How would you generate a password with no repeated characters and at least one character from each category?**

Validate unique capacity, select category characters, then fill and shuffle.

Hide hint

**6. How would you generate a secure token in Node.js?**

Explore node:crypto and randomBytes().

Hide hint

**Key takeaway:** For interviews, understand `Math.random()`, `crypto.getRandomValues()`, rejection sampling, Fisher-Yates, Base64URL, and the difference between random strings and secure authentication tokens.

Let's cover all 6 senior-level JavaScript interview questions with explanations, examples, and implementations.

# **1. Why is&#x20;**`Math.random()`**&#x20;unsuitable for authentication tokens?**

`Math.random()` generates pseudo-random numbers, not cryptographically secure random numbers.

### **Main reasons**

1. **Predictability:** Its output is generated by an algorithm. It is not designed to resist an attacker trying to predict future values.
2. **No cryptographic guarantee:** It does not provide the security properties required for authentication tokens.
3. **Implementation-dependent:** JavaScript does not guarantee a particular cryptographic algorithm or security level for `Math.random()`.

Example:

```javascript
// Not suitable for authentication tokens
const generateToken = () => {
  return Math.random().toString(36).slice(2);
};
```

Use the Web Crypto API in browsers:

```javascript
const generateSecureToken = () => {
  const randomBytes = new Uint8Array(32);

  crypto.getRandomValues(randomBytes);

  return Array.from(randomBytes, (byte) =>
    byte.toString(16).padStart(2, "0"),
  ).join("");
};
```

Recommended

&#x20;Use `crypto.getRandomValues()` in browsers and `crypto.randomBytes()` in Node.js.

**Interview takeaway:** Randomness for games and UI effects is different from randomness for security.

# **2. Why does&#x20;**`Math.floor(Math.random() * length)`**&#x20;work?**

The important concept is that `Math.random()` returns a number in the range:

\\[ 0 \leq x < 1 \\]

Multiplying by `length` gives:

\\[ 0 \leq x \times length < length \\]

Applying `Math.floor()` produces integer indexes from `0` through `length - 1`.

### **Example**

```javascript
const characters = "ABCDE";
const randomIndex = Math.floor(Math.random() * characters.length);

console.log(characters[randomIndex]);
```

**Valid array indexes**

**A**

## **0**

**B**

## **1**

**C**

## **2**

**D**

## **3**

**E**

## **4**

For length = 5, valid indexes are 0, 1, 2, 3, 4.

### **What goes wrong with&#x20;**`+ 1`**?**

```javascript
Math.floor(Math.random() * length + 1);
```

This produces indexes from `1` through `length`.

For an array of length 5:

| Expression                          | Possible indexes |
| ----------------------------------- | ---------------- |
| `Math.floor(Math.random() * 5)`     | 0, 1, 2, 3, 4    |
| `Math.floor(Math.random() * 5 + 1)` | 1, 2, 3, 4, 5    |

Index 5 is invalid, and index 0 is never selected.

**Remember:** Array indexes are zero-based.

# **3. What is modulo bias, and how does rejection sampling eliminate it?**

Suppose we have:

- Random numbers from 0 to 9.
- A character set containing 4 characters.

We want to use:

```javascript
randomNumber % 4;
```

**Modulo distribution example**

Random range: 0–9; character set size: 4

**0**

0, 4, 8

**3/10**

**1**

1, 5, 9

**3/10**

**2**

2, 6

**2/10**

**3**

3, 7

**2/10**

Results 0 and 1 occur 3 times each; results 2 and 3 occur only twice.

This is called **modulo bias**: some indexes are more likely than others.

### **Rejection sampling**

Instead of accepting every random number, reject values outside a range evenly divisible by the character-set size.

For the example:

- Random range: 0–9.
- Character-set size: 4.
- Accept only 0–7.
- Reject 8 and 9.

Now each remainder occurs exactly twice.

### **JavaScript implementation**

```javascript
const getSecureRandomIndex = (upperBound) => {
  if (!Number.isInteger(upperBound) || upperBound < 1 || upperBound > 0x100000000) {
    throw new RangeError("Invalid maximum");
  }

  const uint32Range = 0x100000000;
  const rejectionLimit = Math.floor(uint32Range / upperBound) * upperBound;

  const randomValues = new Uint32Array(1);

  let randomValue;

  do {
    crypto.getRandomValues(randomValues);
    randomValue = randomValues[0];
  } while (randomValue >= rejectionLimit);

  return randomValue % upperBound;
};

console.log(getSecureRandomIndex(10));
```

**Interview takeaway:** Rejection sampling removes modulo bias by discarding values that cannot be distributed equally.

# **4. Why does Fisher-Yates produce uniformly distributed permutations?**

Fisher-Yates shuffles an array by selecting a random remaining position and swapping it into the current position.

### **Implementation**

```javascript
const fisherYatesShuffle = (elements) => {
  const shuffledElements = [...elements];

  for (
    let currentIndex = shuffledElements.length - 1;
    currentIndex > 0;
    currentIndex--
  ) {
    const randomIndex = getSecureRandomIndex(currentIndex + 1);

    [shuffledElements[currentIndex], shuffledElements[randomIndex]] = [
      shuffledElements[randomIndex],
      shuffledElements[currentIndex],
    ];
  }

  return shuffledElements;
};

console.log(fisherYatesShuffle(["A", "B", "C", "D"]));
```

### **How does it work?**

For an array of four elements:

1. Select one of 4 positions for the last element.
2. Select one of the remaining 3 positions for the third element.
3. Select one of the remaining 2 positions for the second element.
4. The first element is determined automatically.

Draw 3 of 4Available2Arrangement341

\\({}^{4}P_4=\frac{4!}{(4-4)!}=24\\)

This run constructs the arrangement 3, 4, 1, and 2. Drawing the same tokens in another order gives a different permutation.

Options

Draws

Give feedback

There are:

\\[ 4 \times 3 \times 2 \times 1 = 24 \\]

possible permutations.

Each permutation corresponds to exactly one sequence of choices. Since each choice is uniform, every permutation has probability:

\\[ P(\text{permutation}) = \frac{1}{4!} = \frac{1}{24} \\]

**Complexity:**

- Time: O(N).
- Space: O(N) because we create a copy.

**Interview takeaway:** Fisher-Yates is uniform when every random index is selected uniformly from the remaining positions.

# **5. Generate a password without repeated characters and with all four categories**

Requirements:

- At least one uppercase character.
- At least one lowercase character.
- At least one digit.
- At least one special character.
- No repeated characters.
- Configurable password length.

### **Implementation**

```javascript
const getSecureRandomIndex = (upperBound) => {
  const uint32Range = 0x100000000;
  const rejectionLimit = Math.floor(uint32Range / upperBound) * upperBound;
  const randomValues = new Uint32Array(1);

  let randomValue;

  do {
    crypto.getRandomValues(randomValues);
    randomValue = randomValues[0];
  } while (randomValue >= rejectionLimit);

  return randomValue % upperBound;
};

const getRandomCharacter = (characters) => {
  return characters[getSecureRandomIndex(characters.length)];
};

const secureShuffle = (elements) => {
  for (let index = elements.length - 1; index > 0; index--) {
    const randomIndex = getSecureRandomIndex(index + 1);

    [elements[index], elements[randomIndex]] = [
      elements[randomIndex],
      elements[index],
    ];
  }

  return elements;
};

const generateUniquePassword = (length = 12) => {
  const characterGroups = [
    "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
    "abcdefghijklmnopqrstuvwxyz",
    "0123456789",
    "@#$%&*!",
  ];

  const allCharacters = characterGroups.join("");

  if (!Number.isInteger(length) || length < 4) {
    throw new RangeError("Password length must be at least 4");
  }

  if (length > allCharacters.length) {
    throw new RangeError("Password length exceeds unique character capacity");
  }

  const selectedCharacters = [];

  // Step 1: Guarantee one character from every category.
  for (const characterGroup of characterGroups) {
    selectedCharacters.push(getRandomCharacter(characterGroup));
  }

  // Step 2: Exclude already selected characters.
  const remainingCharacters = [...allCharacters].filter(
    (character) => !selectedCharacters.includes(character),
  );

  // Step 3: Shuffle the remaining available characters.
  secureShuffle(remainingCharacters);

  // Step 4: Fill the remaining password positions.
  selectedCharacters.push(
    ...remainingCharacters.slice(0, length - selectedCharacters.length),
  );

  // Step 5: Shuffle the complete password.
  secureShuffle(selectedCharacters);

  return selectedCharacters.join("");
};

console.log(generateUniquePassword(12));
```

### **Example output**

```javascript
"A7@kP2#mQ5!x";
```

This example has:

- Uppercase: A, P, Q
- Lowercase: k, m, x
- Digits: 7, 2, 5
- Special characters: @, #, !

No character repeats.

### **Important interview edge cases**

| Input                                           | Expected behavior |
| ----------------------------------------------- | ----------------- |
| `generateUniquePassword(4)`                     | Valid             |
| `generateUniquePassword(12)`                    | Valid             |
| `generateUniquePassword(0)`                     | Throw error       |
| `generateUniquePassword(3)`                     | Throw error       |
| Length greater than available unique characters | Throw error       |
| Negative length                                 | Throw error       |
| Decimal length                                  | Throw error       |

**Complexity:**

- Time: O(K), where K is the size of the available character set.
- Space: O(K).

The implementation uses secure random selection and Fisher-Yates shuffling. It also guarantees all four categories.

# **6. Generate a secure token in Node.js**

Node.js provides the built-in `node:crypto` module.

Use `randomBytes()` to generate cryptographically secure random bytes.

### **Implementation**

```javascript
import { randomBytes } from "node:crypto";

const generateSecureToken = (byteLength = 32) => {
  if (!Number.isInteger(byteLength) || byteLength < 1) {
    throw new RangeError("Byte length must be a positive integer");
  }

  return randomBytes(byteLength).toString("base64url");
};

console.log(generateSecureToken());
```

Example output:

```plaintext
k7JpQx2mN9vL4aBcD8eF...
```

### **How it works**

1. `randomBytes(32)` generates 32 cryptographically secure random bytes.
2. `toString("base64url")` converts them into a URL-safe string.
3. The result contains approximately 43 characters.

**Token generation flow**

`randomBytes(32)`

256 bits of random data

`toString("base64url")`

URL-safe encoding

**Secure random token**

256-bit entropy

### **Node.js alternative: hexadecimal token**

```javascript
import { randomBytes } from "node:crypto";

const generateHexToken = () => {
  return randomBytes(32).toString("hex");
};

console.log(generateHexToken());
```

This produces 64 hexadecimal characters representing 32 random bytes.

### **Security considerations**

For authentication and password-reset tokens:

- Generate tokens using a cryptographically secure random source.
- Set an expiration time.
- Make reset tokens single-use.
- Store a hash of the token rather than the raw token in your database when possible.
- Compare secrets safely and avoid exposing tokens in logs.
- Implement rate limiting.

# **Final interview revision**

| Concept                    | What to remember                                 |
| -------------------------- | ------------------------------------------------ |
| `Math.random()`            | Not cryptographically secure                     |
| `crypto.getRandomValues()` | Browser secure random generation                 |
| `crypto.randomBytes()`     | Node.js secure random generation                 |
| Random index               | `Math.floor(Math.random() * length)`             |
| Modulo bias                | Unequal probability caused by remainder mapping  |
| Rejection sampling         | Discard values outside an evenly divisible range |
| Fisher-Yates               | Uniform O(N) shuffle                             |
| Password categories        | Guarantee one character from each category       |
| Unique password            | Track or exclude previously selected characters  |
| Base64URL                  | URL-safe encoding                                |
| 256-bit token              | 32 cryptographically random bytes                |

## **Additional senior-level challenges**

These are useful next steps for connecting these problems to real-world backend and frontend engineering:

1. Implement a secure password generator with configurable character categories.
2. Implement a cryptographically secure random integer between arbitrary minimum and maximum values.
3. Implement a secure OTP generator with leading zeros.
4. Design a password-reset token flow using Express, Node.js Crypto, and Redis.
5. Explain how to prevent replay attacks when an authentication token is used more than once.

**Most important distinction:** Generating a secure random token is only one part of authentication security. Token storage, expiration, validation, revocation, and replay protection matter just as much.

# **1. Secure password generator with configurable character categories**

We will build a reusable Node.js password generator with:

- Configurable password length.
- Configurable uppercase, lowercase, digits, and special characters.
- At least one character from every required category.
- No repeated characters (optional).
- Cryptographically secure randomness.
- Uniform character selection using rejection sampling.

### **Implementation**

```javascript
import { randomInt } from "node:crypto";

const DEFAULT_CATEGORIES = {
  uppercase: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
  lowercase: "abcdefghijklmnopqrstuvwxyz",
  digits: "0123456789",
  special: "!@#$%^&*()-_=+",
};

const generatePassword = ({
  length = 16,
  categories = ["uppercase", "lowercase", "digits", "special"],
  excludeSimilar = false,
  noRepeats = false,
} = {}) => {
  if (!Number.isInteger(length) || length < 1) {
    throw new RangeError("Password length must be positive");
  }

  if (!Array.isArray(categories) || categories.length === 0) {
    throw new Error("Select at least one character category");
  }

  if (new Set(categories).size !== categories.length) {
    throw new Error("Duplicate categories are not allowed");
  }

  const similarCharacters = "O0Il1";

  const selectedCategories = categories.map((categoryName) => {
    const characterSet = DEFAULT_CATEGORIES[categoryName];

    if (!characterSet) {
      throw new Error(`Unsupported category: ${categoryName}`);
    }

    return excludeSimilar
      ? [...characterSet]
          .filter((character) => !similarCharacters.includes(character))
          .join("")
      : characterSet;
  });

  if (selectedCategories.some((characterSet) => characterSet.length === 0)) {
    throw new Error("A selected category has no available characters");
  }

  const allowedCharacters = [...new Set(selectedCategories.join(""))];

  if (noRepeats && length > allowedCharacters.length) {
    throw new Error("Not enough unique characters for requested length");
  }

  const passwordCharacters = [];

  // Guarantee one character from every selected category.
  for (const characterSet of selectedCategories) {
    const candidateCharacters = noRepeats
      ? [...characterSet].filter(
          (character) => !passwordCharacters.includes(character),
        )
      : [...characterSet];

    if (candidateCharacters.length === 0) {
      throw new Error("Cannot satisfy category and uniqueness requirements");
    }

    passwordCharacters.push(
      candidateCharacters[randomInt(candidateCharacters.length)],
    );
  }

  const remainingCharacters = noRepeats
    ? allowedCharacters.filter(
        (character) => !passwordCharacters.includes(character),
      )
    : allowedCharacters;

  while (passwordCharacters.length < length) {
    passwordCharacters.push(
      remainingCharacters[randomInt(remainingCharacters.length)],
    );

    if (noRepeats) {
      remainingCharacters.splice(
        remainingCharacters.indexOf(passwordCharacters.at(-1)),
        1,
      );
    }
  }

  // Fisher-Yates shuffle.
  for (let index = passwordCharacters.length - 1; index > 0; index--) {
    const randomIndex = randomInt(index + 1);

    [passwordCharacters[index], passwordCharacters[randomIndex]] = [
      passwordCharacters[randomIndex],
      passwordCharacters[index],
    ];
  }

  return passwordCharacters.join("");
};
```

### **Usage**

```javascript
const password = generatePassword({
  length: 16,
  categories: ["uppercase", "lowercase", "digits", "special"],
  excludeSimilar: true,
  noRepeats: true,
});

console.log(password);
```

You can also configure categories:

```javascript
const numericPassword = generatePassword({
  length: 10,
  categories: ["digits"],
  noRepeats: true,
});

const alphanumericPassword = generatePassword({
  length: 20,
  categories: ["uppercase", "lowercase", "digits"],
});
```

**Why use&#x20;**`crypto.randomInt()`**?**

Node.js `randomInt()` generates cryptographically secure integers and avoids modulo bias.

Complexity: O(N + K), where N is password length and K is the available character-set size.

# **2. Cryptographically secure random integer between arbitrary minimum and maximum**

First define the contract:

- Minimum is inclusive.
- Maximum is inclusive.
- Both must be safe integers.
- Minimum must not exceed maximum.

### **Implementation**

```javascript
import { randomInt } from "node:crypto";

const generateSecureRandomInteger = (minimum, maximum) => {
  if (!Number.isSafeInteger(minimum) || !Number.isSafeInteger(maximum)) {
    throw new TypeError("Minimum and maximum must be safe integers");
  }

  if (minimum > maximum) {
    throw new RangeError("Minimum cannot exceed maximum");
  }

  // Node randomInt uses an exclusive upper bound.
  const exclusiveMaximum = maximum + 1;

  if (!Number.isSafeInteger(exclusiveMaximum)) {
    throw new RangeError("Maximum is outside the supported range");
  }

  return randomInt(minimum, exclusiveMaximum);
};

console.log(generateSecureRandomInteger(10, 20));
// Integer between 10 and 20, inclusive.

console.log(generateSecureRandomInteger(0, 9));
// Integer between 0 and 9.
```

### **Dry run**

Input:

```javascript
generateSecureRandomInteger(10, 15);
```

Possible results:

```plaintext
10, 11, 12, 13, 14, 15
```

The important distinction:

```javascript
randomInt(minimum, maximum);
```

The upper bound is exclusive.

Therefore, we add 1 to support an inclusive maximum.

### **Edge cases**

| Input          | Result   |
| -------------- | -------- |
| `(1, 10)`      | Valid    |
| `(5, 5)`       | Always 5 |
| `(10, 5)`      | Error    |
| `(1.5, 10)`    | Error    |
| `(0, 0)`       | Always 0 |
| Unsafe integer | Error    |

**Senior interview point:** Avoid implementing random integer generation using `Math.random()` or naive modulo operations when security matters.

# **3. Secure OTP generator with leading zeros**

Requirements:

- Exactly 6 digits.
- Leading zeros must be preserved.
- Cryptographically secure randomness.
- Uniform probability for every possible OTP.

### **Implementation**

```javascript
import { randomInt } from "node:crypto";

const generateOTP = (length = 6) => {
  if (!Number.isInteger(length) || length < 1 || length > 15) {
    throw new RangeError("OTP length must be between 1 and 15");
  }

  const maximum = 10 ** length;

  return randomInt(maximum).toString().padStart(length, "0");
};

console.log(generateOTP());
// Example: "004821"

console.log(generateOTP(6));
// Example: "092761"

console.log(generateOTP(8));
// Example: "00192847"
```

### **Why return a string?**

Consider:

```javascript
const otp = 4821;
```

The leading zeros are lost.

Instead:

```javascript
const otp = "004821";
```

### **OTP verification**

```javascript
const verifyOTP = (submittedOTP, storedOTP) => {
  if (typeof submittedOTP !== "string" || typeof storedOTP !== "string") {
    return false;
  }

  return submittedOTP === storedOTP;
};
```

For a production authentication system, don't store the OTP as plaintext. Store a secure hash or keyed digest, apply expiration and attempt limits, and consume it atomically after successful verification.

**Security considerations:**

- Short expiration, such as 5 minutes.
- Limit verification attempts.
- Invalidate after successful use.
- Rate-limit OTP generation.
- Bind the OTP to the intended user and operation.

# **4. Password-reset token flow using Express, Node.js Crypto, and Redis**

This is a common backend security interview question.

## **Architecture**

**1. User requests password reset**

POST /auth/forgot-password

**2. Generate secure random token**

crypto.randomBytes(32)

**3. Hash token and store in Redis**

SHA-256 + TTL

**4. Email reset link**

HTTPS link containing raw token

**5. User submits new password**

POST /auth/reset-password

**6. Atomically consume token**

Redis GETDEL

**7. Hash new password and update database**

Password reset completed

## **Step 1. Generate the token**

```javascript
import { randomBytes, createHash } from "node:crypto";

const generateResetToken = () => {
  const rawToken = randomBytes(32).toString("base64url");

  const tokenHash = createHash("sha256").update(rawToken).digest("hex");

  return {
    rawToken,
    tokenHash,
  };
};
```

Why store the hash instead of the raw token?

If Redis data is exposed, an attacker cannot directly use the stored hash as the reset token.

The original random token is sent to the user's email. Only its hash is stored.

## **Step 2. Store the token in Redis**

```javascript
const RESET_TOKEN_TTL = 5 * 60;

const storeResetToken = async (redis, userId) => {
  const { rawToken, tokenHash } = generateResetToken();

  const redisKey = `password-reset:${tokenHash}`;

  await redis.set(redisKey, userId, { EX: RESET_TOKEN_TTL });

  return rawToken;
};
```

Example Redis entry:

```plaintext
KEY:
password-reset:sha256_hash_of_token

VALUE:
user-123

TTL:
300 seconds
```

## **Step 3. Express forgot-password endpoint**

```javascript
app.post("/auth/forgot-password", async (request, response) => {
  try {
    const { email } = request.body;

    const user = await users.findByEmail(email);

    if (user) {
      const rawToken = await storeResetToken(redis, user.id);

      const resetUrl = `https://example.com/reset-password?token=${encodeURIComponent(rawToken)}`;

      await emailService.sendPasswordResetEmail({
        email: user.email,
        resetUrl,
      });
    }

    // Same response whether account exists or not.
    return response.json({
      message: "If the account exists, reset instructions have been sent.",
    });
  } catch (error) {
    return response.status(500).json({
      message: "Unable to process your request.",
    });
  }
});
```

This prevents account enumeration through different success responses.

In production, also rate-limit this endpoint and avoid logging reset tokens or full reset URLs.

## **Step 4. Reset-password endpoint**

First, hash the new password using a password-hashing algorithm such as Argon2id.

```javascript
import argon2 from "argon2";
import { createHash } from "node:crypto";

app.post("/auth/reset-password", async (request, response) => {
  try {
    const { token, newPassword } = request.body;

    if (
      typeof token !== "string" ||
      typeof newPassword !== "string" ||
      newPassword.length < 12
    ) {
      return response.status(400).json({
        message: "Invalid reset request.",
      });
    }

    // Hash the submitted token.
    const tokenHash = createHash("sha256").update(token).digest("hex");

    const redisKey = `password-reset:${tokenHash}`;

    // Atomically retrieve and delete the token.
    const userId = await redis.getDel(redisKey);

    if (!userId) {
      return response.status(400).json({
        message: "Invalid or expired reset token.",
      });
    }

    // Hash the new password.
    const passwordHash = await argon2.hash(newPassword);

    // Update user password in the database.
    await users.updatePassword(userId, passwordHash);

    // Revoke existing sessions or refresh tokens.
    await sessionService.revokeAllSessions(userId);

    return response.json({
      message: "Password successfully reset.",
    });
  } catch (error) {
    return response.status(500).json({
      message: "Unable to reset password.",
    });
  }
});
```

This example assumes Redis 6.2+ for `GETDEL`, an authenticated Redis connection, and application-specific `users` and `sessionService` implementations.

**Important reliability consideration:** The token is consumed before the database update. If the database update fails, the user must request another reset link. For higher reliability, implement a coordinated claim-and-complete workflow with recovery for failed updates. Redis and a relational database do not share a single atomic transaction.

### **Password-reset security checklist**

| Security requirement   | Implementation                                     |
| ---------------------- | -------------------------------------------------- |
| Strong token           | 32 random bytes                                    |
| Token storage          | SHA-256 hash                                       |
| Expiration             | Redis TTL                                          |
| One-time use           | Atomic `GETDEL`                                    |
| Password storage       | Argon2id                                           |
| Account enumeration    | Generic response                                   |
| Brute-force protection | Rate limiting                                      |
| Session security       | Revoke existing sessions                           |
| Transport              | HTTPS                                              |
| Token leakage          | Redact logs and use `Referrer-Policy: no-referrer` |

# **5. How to prevent replay attacks when an authentication token is used more than once**

## **What is a replay attack?**

A replay attack occurs when someone captures a previously valid authentication token or request and attempts to use it again.

Example:

**User**

Sends a valid token

**Server**

Token accepted

**Attacker reuses captured token**

Attempts the same operation again

Replay attempt rejected

Server detects that the token was already consumed.

## **5.1 Technique 1: One-time tokens using&#x20;**`jti`**&#x20;and Redis**

JWT supports a `jti` claim (JWT ID), which can uniquely identify a token.

Example JWT payload:

```json
{
  "sub": "user-123",
  "jti": "unique-token-id-123",
  "iat": 1800000000,
  "exp": 1800000300
}
```

When a one-time action token is used:

1. Verify the JWT signature.
2. Validate its expiration and intended audience.
3. Extract `jti`.
4. Check Redis to determine whether it has already been used.
5. Atomically mark it as used.
6. Reject subsequent requests using the same token.

### **Express + Redis implementation**

```javascript
import jwt from "jsonwebtoken";

const consumeOneTimeToken = async (token) => {
  const payload = jwt.verify(token, process.env.JWT_SECRET, {
    algorithms: ["HS256"],
    issuer: "my-app",
    audience: "password-reset",
  });

  if (typeof payload.jti !== "string" || typeof payload.exp !== "number") {
    throw new Error("Invalid token claims");
  }

  const remainingSeconds = payload.exp - Math.floor(Date.now() / 1000);

  if (remainingSeconds <= 0) {
    throw new Error("Token expired");
  }

  const redisKey = `used-token:${payload.jti}`;

  const claimResult = await redis.set(redisKey, "1", {
    NX: true,
    EX: remainingSeconds,
  });

  if (claimResult !== "OK") {
    throw new Error("Token already used");
  }

  return payload;
};
```

Why use `SET NX EX`?

- `NX`: Set the key only if it doesn't exist.
- `EX`: Automatically expire the key.
- Redis performs this operation atomically.

Two concurrent requests cannot both successfully consume the same token.

**Important:** Use this for one-time action tokens, not ordinary reusable access tokens.

## **5.2 Technique 2: Refresh token rotation**

Instead of allowing the same refresh token to be reused indefinitely, issue a new refresh token whenever the existing one is used.

**Refresh Token A**

**Validate Token A**

**Invalidate Token A**

**Issue Refresh Token B**

**Token A reused**

Detect reuse and revoke token family

Example:

| Request | Token   | Result                     |
| ------- | ------- | -------------------------- |
| 1       | Token A | Accepted                   |
| 2       | Token B | Accepted                   |
| 3       | Token A | Rejected                   |
| 4       | Token B | Rejected if family revoked |

Store refresh token hashes and their family identifiers. Rotation should be implemented atomically so concurrent requests cannot both rotate the same token successfully.

If a previously rotated token appears again, it may indicate theft. Revoke the associated token family and require reauthentication.

## **5.3 Technique 3: Nonce and timestamp validation**

A nonce is a unique value used once for a request.

Example:

```json
{
  "userId": "user-123",
  "nonce": "random-unique-value",
  "timestamp": 1800000000,
  "action": "transfer-confirmation"
}
```

The server checks:

- Is the timestamp within the permitted window?
- Has this nonce already been used?
- Does the nonce belong to this user and action?
- Is the request authenticated?

Store consumed nonces in Redis with a TTL.

Timestamps limit how long an intercepted request remains useful; nonces prevent the same request from being accepted twice.

## **5.4 Technique 4: Bind tokens to the intended action**

For sensitive operations, a token should not merely prove that the user is authenticated.

It should also be bound to the intended operation.

For example:

```json
{
  "sub": "user-123",
  "jti": "unique-action-token",
  "action": "change-email",
  "target": "new@example.com",
  "exp": 1800000300
}
```

The server verifies that the submitted action and target match the token claims.

This prevents a token issued for one operation from being reused for a different operation.

Other protections include:

- HTTPS everywhere.
- Short token expiration.
- Secure cookie settings (`HttpOnly`, `Secure`, `SameSite`).
- Sender-constrained tokens, such as DPoP or mutual TLS, where appropriate.
- Idempotency keys for operations that must not execute twice.

## **5.5 Replay protection comparison**

| Technique        | Main purpose                                    |
| ---------------- | ----------------------------------------------- |
| `jti` + Redis    | Prevent reuse of one-time tokens                |
| Refresh rotation | Detect refresh-token reuse                      |
| Nonce            | Prevent duplicate request acceptance            |
| Timestamp        | Restrict request validity window                |
| Action binding   | Prevent token reuse for a different operation   |
| DPoP / mTLS      | Bind credentials to a client key or certificate |
| Idempotency key  | Prevent duplicate business operations           |

**Important distinction:** Idempotency and replay protection are related but different. Idempotency prevents duplicate business effects; replay protection determines whether a previously accepted credential or request can be accepted again.

# **Senior interview revision: Putting everything together**

These five questions connect directly to a secure authentication architecture.

**Authentication security architecture**

**Express API**

Authentication and authorization

**Node Crypto**

Secure tokens, OTPs and random values

**Redis**

TTL, token rotation and replay detection

**Database**

Users, password hashes and sessions

**Argon2id**

Password hashing

## **Practice these senior-level scenarios**

1. Two simultaneous requests attempt to consume the same password-reset token. How do you prevent both from succeeding?
2. A refresh token is stolen and used after rotation. How do you detect it?
3. Redis becomes unavailable during token verification. Should the API accept or reject the request?
4. A password reset succeeds, but an existing access JWT remains valid. How do you revoke it?
5. A payment request is submitted twice because the frontend retries after a timeout. How do you prevent duplicate payment processing?

**My recommendation for interview preparation:** Focus especially on scenarios 1, 2, 4, and 5. They test atomicity, concurrency, token lifecycle management, and distributed-system design—not just Node.js syntax.
