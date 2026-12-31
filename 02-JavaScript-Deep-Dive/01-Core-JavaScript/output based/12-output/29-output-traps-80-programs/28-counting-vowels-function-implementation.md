# Counting Vowels Function Implementation (10.38.42 PM.png)

### 9. Counting Vowels Function Implementation (`10.38.42 PM.png`)

To complete the `countVowels` function:

```javascript
const str = "Hey JS! You R AMAZING";
const vowels = ['a', 'e', 'i', 'o', 'u'];

function countVowels(data) {
  return data
    .toLowerCase()
    .split('')
    .filter(char => vowels.includes(char)).length;
}

const numOfVowels = countVowels(str);
console.log(numOfVowels); // Output: 7 (e, o, u, A, A, I)

```

---

