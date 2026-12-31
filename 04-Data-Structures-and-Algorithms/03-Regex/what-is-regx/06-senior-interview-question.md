# Senior Interview Question

### Difference Between `*`, `+`, and `?`

a\*    // "", "a", "aa", "aaa"

a+    // "a", "aa", "aaa"

a?    // "", "a"

---

### Difference Between `test()` and `match()`

regex.test(str)

Returns:

true | false

str.match(regex)

Returns:

Array | null

[[JavaScript PPT-v2 2 | PDF]](https://persistentsystems-my.sharepoint.com/personal/bhagyashri_vikhe_persistent_com/Documents/Microsoft%20Teams%20Chat%20Files/JavaScript%20PPT-v2%202.pdf?web=1), [[geeksforgeeks.org]](https://www.geeksforgeeks.org/dsa/write-regular-expressions/)

## Quick Regex Cheat Sheet

\d      // digit

\w      // word character

\s      // whitespace

.       // any character

^start  // starts with

end{{20-raw-markdown-fe7253ca-b54b-4344-a51a-979492489144}}nbsp;   // ends with

[a-z]   // lowercase

[A-Z]   // uppercase

[0-9]   // digit

+        // 1+

\*        // 0+

?        // optional

{2}      // exactly 2

{2,5}    // 2-5 times

For frontend interviews (React/JavaScript, 10+ years), regex questions commonly revolve around **form validation, string manipulation, input sanitisation, and performance issues such as catastrophic backtracking (ReDoS).** [[persistent...epoint.com]](https://persistentsystems.sharepoint.com/sites/POC94/Shared%20Documents/Source/node_modules/regex/README.md?web=1), [[geeksforgeeks.org]](https://www.geeksforgeeks.org/dsa/write-regular-expressions/)

