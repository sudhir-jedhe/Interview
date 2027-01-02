# Steps:

The task is to reformat a given license key string `rawLicenseKey` according to specific rules:

1. The string contains alphanumeric characters and dashes (`-`).
2. We need to group the characters into groups of size `groupSize`, except the first group, which can be shorter but must contain at least one character.
3. Dashes should be inserted between the groups, and all characters should be converted to uppercase.
4. The result should not contain leading or trailing dashes.

Let's break down the approach to solve this problem:

### **Steps:**

1. **Remove Dashes**: The first step is to remove all the dashes from the string `rawLicenseKey` so that we only deal with the alphanumeric characters.
2. **Group the Characters**: We need to group the characters into blocks of size `groupSize`. The first group can be smaller if necessary, but all subsequent groups should be exactly `groupSize` characters long.
3. **Uppercase the Characters**: Convert all the alphanumeric characters to uppercase.
4. **Insert Dashes Between Groups**: Add dashes (`-`) between the groups.
5. **Return the Result**: Join the groups and return the formatted string.

### **Solution Implementation:**

```typescript
function licenseKeyFormatting(rawLicenseKey: string, groupSize: number): string {
  // Step 1: Remove dashes and convert to uppercase
  const cleanedKey = rawLicenseKey.replace(/-/g, "").toUpperCase();

  // Step 2: Find the length of the first group
  const cleanedLength = cleanedKey.length;
  let firstGroupLength = cleanedLength % groupSize || groupSize; // The first group length is the remainder of cleanedLength / groupSize, or groupSize if it's 0

  // Step 3: Initialize formatted groups array
  const formattedGroups: string[] = [];

  // Step 4: Add the first group (if it is smaller than groupSize)
  formattedGroups.push(cleanedKey.substring(0, firstGroupLength));

  // Step 5: Add remaining groups
  for (let charIndex = firstGroupLength; charIndex < cleanedLength; charIndex += groupSize) {
    formattedGroups.push(cleanedKey.substring(charIndex, charIndex + groupSize));
  }

  // Step 6: Join the groups with dashes and return the formatted key
  return formattedGroups.join("-");
}
```

### **Explanation:**

1. **Removing Dashes and Uppercasing**:
   - We use `replace(/-/g, '')` to remove all dashes from the string.
   - We use `toUpperCase()` to convert the remaining characters to uppercase.
2. **First Group Length**:
   - The first group can be smaller than `groupSize`, but it must still have at least one character. We calculate the length of the first group by using `cleanedLength % groupSize`. If the remainder is zero (i.e., the string length is a perfect multiple of `groupSize`), the first group will contain exactly `groupSize` characters.
3. **Iterating Through the String**:
   - After the first group, we iterate through the remaining string in chunks of size `groupSize`, adding each chunk to the `formattedGroups` array.
4. **Joining the Groups**:
   - Finally, we join all groups using a dash (`-`) and return the formatted string.

### **Test Cases:**

#### Example 1

```typescript
const formattedKeyOne = licenseKeyFormatting("5F3Z-2e-9-w", 4);
console.log(formattedKeyOne); // Output: "5F3Z-2E9W"
```

**Explanation**:

- Remove dashes and uppercase the string: `"5F3Z2E9W"`.
- The first group has `4` characters: `"5F3Z"`.
- The remaining characters form the second group: `"2E9W"`.
- The result is `"5F3Z-2E9W"`.

#### Example 2

```typescript
const formattedKeyTwo = licenseKeyFormatting("2-5g-3-J", 2);
console.log(formattedKeyTwo); // Output: "2-5G-3J"
```

**Explanation**:

- Remove dashes and uppercase the string: `"25G3J"`.
- The first group has `1` character: `"2"`.
- The next groups are `"5G"` and `"3J"`.
- The result is `"2-5G-3J"`.

### **Time Complexity:**

- **O(n)**: The time complexity is `O(n)`, where `n` is the length of the input string `rawLicenseKey`. We iterate through the string a few times:
  - Once to remove the dashes and uppercase the characters (`O(n)`).
  - Once to split the string into groups of size `groupSize` and append to `formattedGroups` (`O(n)`).

### **Space Complexity:**

- **O(n)**: We use an additional array `formattedGroups` to store the groups, which takes up `O(n)` space.

This solution efficiently handles the problem within the constraints.

This query refers to **LeetCode 482 — "License Key Formatting"**.

---

### Problem Overview

You are given a license key string `rawLicenseKey` containing alphanumeric characters and dashes (`-`), and an integer `groupSize`. You need to reformat the string such that:

1. All lowercase letters are converted to **uppercase**.
2. Dashes (`-`) are removed, and the remaining characters are grouped into blocks of length **`groupSize`**.
3. The **first group** can be shorter than `groupSize`, but must contain at least 1 character.
4. Groups are separated by a dash (`-`).

---

### Key Intuition: Process from Right to Left

Processing the string from **right to left** (backwards) makes this problem much easier because:

- Every group except possibly the first _must_ have exactly `groupSize` characters.
- Starting from the end guarantees that all full groups of length `groupSize` are formed first, leaving whatever remainder is left for the first group automatically.

---

### JavaScript Implementation ($\mathcal{O}(n)$ Time, $\mathcal{O}(n)$ Space)

```javascript
/**
 * @param {string} rawLicenseKey
 * @param {number} groupSize
 * @return {string}
 */
function licenseKeyFormatting(rawLicenseKey, groupSize) {
  const reversedCharacters = [];
  let groupCharCount = 0;

  // Process characters backwards
  for (let charIndex = rawLicenseKey.length - 1; charIndex >= 0; charIndex--) {
    const currentChar = rawLicenseKey[charIndex];

    if (currentChar !== "-") {
      // Add uppercase character
      reversedCharacters.push(currentChar.toUpperCase());
      groupCharCount++;

      // Insert dash after every groupSize valid characters
      if (groupCharCount % groupSize === 0) {
        reversedCharacters.push("-");
      }
    }
  }

  // Remove trailing dash if present (happens when total valid characters % groupSize === 0)
  if (
    reversedCharacters.length > 0 &&
    reversedCharacters[reversedCharacters.length - 1] === "-"
  ) {
    reversedCharacters.pop();
  }

  // Reverse back to get the final formatted key
  return reversedCharacters.reverse().join("");
}

// Example 1:
console.log(licenseKeyFormatting("5F3Z-2e-9-w", 4));
// Output: "5F3Z-2E9W"

// Example 2:
console.log(licenseKeyFormatting("2-5g-3-J", 2));
// Output: "2-5G-3J"
```

---

### Step-by-Step Trace: `rawLicenseKey = "5F3Z-2e-9-w"`, `groupSize = 4`

1. Filter and uppercase (backwards): `'W'`, `'9'`, `'E'`, `'2'` $\rightarrow$ `groupCharCount = 4` $\implies$ Add `'-'` $\rightarrow$ `['W', '9', 'E', '2', '-']`
2. Next characters: `'Z'`, `'3'`, `'F'`, `'5'` $\rightarrow$ `groupCharCount = 8` $\implies$ Add `'-'` $\rightarrow$ `['W', '9', 'E', '2', '-', 'Z', '3', 'F', '5', '-']`
3. Pop trailing `'-'` $\rightarrow$ `['W', '9', 'E', '2', '-', 'Z', '3', 'F', '5']`
4. Reverse & Join $\rightarrow$ `"5F3Z-2E9W"`

---

### Complexity Analysis

- **Time Complexity:** $\mathcal{O}(n)$ — We scan the string of length $n$ once backwards, and array reversal takes $\mathcal{O}(n)$ time.
- **Space Complexity:** $\mathcal{O}(n)$ — Space used to store the output array.
