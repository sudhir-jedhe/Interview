# 11+ True/False Questions That Will Trick You

### 4. 11+ True/False Questions That Will Trick You

```javascript
Boolean([])                     // true  (all objects/arrays are truthy)
Boolean({})                     // true
Boolean(new Boolean(false))     // true  (it is an object wrapper)
[] == false                     // true  ([] -> "" -> 0, false -> 0 => 0 == 0)
[] == ![]                       // true  (![] is false -> [] == false -> 0 == 0)
"" == false                     // true  ("" -> 0, false -> 0)
"0" == false                    // true  ("0" -> 0, false -> 0)
"0" == true                     // false ("0" -> 0, true -> 1)
null >= 0                       // true  (null coerced to 0; 0 >= 0 is true)
null == 0                       // false (loose equality only coerces null to undefined)
undefined == null               // true  (special case in abstract equality)
NaN == NaN                      // false (NaN is never equal to anything, including itself)
[1, 2] == "1,2"                 // true  (array undergoes toString() -> "1,2")

```

---

