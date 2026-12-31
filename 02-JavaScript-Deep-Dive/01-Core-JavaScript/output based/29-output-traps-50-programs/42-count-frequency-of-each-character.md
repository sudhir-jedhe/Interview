# Count Frequency of Each Character (4.30.39 AM.png)

### 1. Count Frequency of Each Character (`4.30.39 AM.png`)

```javascript
let string = "My name is mohit Kumar decodes and I am a sr. software engineer";

const charFrequency = {};
for (const char of string) {
  charFrequency[char] = (charFrequency[char] || 0) + 1;
}

console.log(charFrequency);

```

---

