# **15. Interactive Interview Practice**

Try to predict the output before submitting your answers.

**JavaScript operators quiz**

10/10 answered

**1. What is the output of \`10 + 5 \* 2\`?**

30

20

25

**Correct answer: 20**

Multiplication has higher precedence than addition: 10 + 10 = 20.

**2. What is the output of \`0 || 100\`?**

0

100

false

**Correct**

OR returns the first truthy operand. Zero is falsy, so it returns 100.

**3. What is the output of \`0 ?? 100\`?**

0

100

undefined

**Correct answer: 0**

Nullish coalescing only uses the fallback for null and undefined.

**4. What is the output of \`true && 'React'\`?**

true

false

React

**Correct answer: React**

AND returns the first falsy operand or the last operand. Both operands are truthy.

**5. What is the output of \`2 \*\* 3 \*\* 2\`?**

64

512

256

**Correct answer: 512**

Exponentiation is right-associative: 2 \*\* (3 \*\* 2) = 512.

**6. What is the output of \`![]\`?**

true

false

undefined

**Correct answer: false**

An empty array is truthy. Logical NOT converts it to false.

**7. What does \`user?.address?.city\` return if user is null?**

TypeError

null

undefined

**Correct answer: undefined**

Optional chaining stops property access and returns undefined.

**8. What is the output of \`5 & 3\`?**

1

7

6

**Correct**

Binary 0101 AND 0011 gives 0001, which is 1.

**9. What is the output of \`5 || 10 && 0\`?**

0

5

10

**Correct answer: 5**

AND has higher precedence: 10 && 0 gives 0, then 5 || 0 gives 5.

**10. What is the output of \`let a=5; console.log(a++, ++a)\`?**

5, 6

5, 7

6, 7

**Correct**

Post-increment returns 5 and changes a to 6. Pre-increment changes it to 7 and returns 7.

