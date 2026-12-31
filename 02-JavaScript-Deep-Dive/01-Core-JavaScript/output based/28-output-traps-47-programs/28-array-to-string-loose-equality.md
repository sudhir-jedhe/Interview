# Array to String Loose Equality (Screenshot 2026-08-24 at 5.44.32 AM)

### 8. Array to String Loose Equality (`Screenshot 2026-08-24 at 5.44.32 AM`)

**Snippet:**

```javascript
const arr1 = [1, 2, 3];
const str = "1,2,3";
console.log(arr1 == str);

```

* **Output:** `true`
* **Explanation:**
* Loose equality `==` coerces `arr1` to a primitive via `[1, 2, 3].toString()`, which returns `"1,2,3"`.
* Comparing `"1,2,3" == "1,2,3"` yields `true`.

---

