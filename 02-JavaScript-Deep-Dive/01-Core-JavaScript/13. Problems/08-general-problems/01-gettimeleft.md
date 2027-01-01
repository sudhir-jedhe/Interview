## **1. Problem Statement**

Implement a `getTimeLeft(years, months)` function that returns a human-readable string with the correct singular or plural form of **year** and **month**.

## **2. Input**

```javascript
getTimeLeft(2, 5);
getTimeLeft(1, 1);
getTimeLeft(0, 3);
```

## **3. Output**

```plaintext
"2 years and 5 months"
"1 year and 1 month"
"0 years and 3 months"
```

## **4. Your Solution**

Correct

```javascript
export const getTimeLeft = (years, months) => {
  const yearsString = years === 1 ? "year" : "years";
  const monthsString = months === 1 ? "month" : "months";

  return `${years} ${yearsString} and ${months} ${monthsString}`;
};
```

### **Explanation**

- If `years === 1`, use `"year"`; otherwise, use `"years"`.
- If `months === 1`, use `"month"`; otherwise, use `"months"`.
- Template literals combine the values and words into the final string.

## **5. Alternative: Reusable pluralization function**

If you need pluralization in multiple places, extract the logic:

```javascript
const pluralize = (count, singular) =>
  `${count} ${singular}${count === 1 ? "" : "s"}`;

export const getTimeLeft = (years, months) =>
  `${pluralize(years, "year")} and ${pluralize(months, "month")}`;
```

## **6. Edge Cases**

| Input    | Output                 |
| -------- | ---------------------- |
| `(1, 1)` | `1 year and 1 month`   |
| `(2, 1)` | `2 years and 1 month`  |
| `(1, 2)` | `1 year and 2 months`  |
| `(0, 0)` | `0 years and 0 months` |
| `(0, 1)` | `0 years and 1 month`  |

**Interview note:** Your original implementation is already clean and efficient. The reusable `pluralize()` approach is useful when the same logic appears throughout an application.

**Complexity**

- Time: O(1)
- Auxiliary space: O(1), excluding the returned string.
