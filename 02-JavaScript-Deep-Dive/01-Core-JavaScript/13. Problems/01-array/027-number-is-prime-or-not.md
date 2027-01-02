# **Check Whether a Number Is Prime or Not**

You have shared two approaches. The first checks every possible divisor, while the second tries to optimize the search by checking only odd divisors up to the square root.

Let's understand both and correct a few edge cases.

## **1. Problem Statement**

Determine whether a given integer is a **prime number**.

A prime number is a natural number greater than 1 that has exactly two positive divisors:

- 1
- Itself

Examples:

| Number | Result    | Explanation                    |
| ------ | --------- | ------------------------------ |
| 2      | Prime     | Divisible by 1 and 2           |
| 3      | Prime     | Divisible by 1 and 3           |
| 4      | Not prime | Divisible by 2                 |
| 7      | Prime     | Divisible by 1 and 7           |
| 9      | Not prime | Divisible by 3                 |
| 1      | Not prime | Only one positive divisor      |
| 0      | Not prime | Not a prime number             |
| -5     | Not prime | Negative numbers are not prime |

## **2. First Approach: Check Every Divisor**

Your code:

```javascript
function checkPrimeAllDivisors() {
  let targetNumber,
    divisor,
    isPrime = true;

  targetNumber = 4;

  for (divisor = 2; divisor <= targetNumber - 1; divisor++) {
    if (targetNumber % divisor == 0) {
      isPrime = false;
      break;
    }
  }

  if (isPrime == true) {
    console.log(targetNumber + " is prime");
  } else {
    console.log(targetNumber + " is not prime");
  }
}

checkPrimeAllDivisors();
```

Output:

```plaintext
4 is not prime
```

### **Explanation**

For `targetNumber = 4`:

| divisor | 4 % divisor | Result    |
| ------- | ----------- | --------- |
| 2       | 0           | Divisible |

Since `4 % 2 === 0`, we know that 4 is not prime.

The `break` statement stops the loop immediately.

### **Problem with this approach**

You check every number from `2` to `targetNumber - 1`.

For a large number, this performs unnecessary iterations.

**Time complexity:** O(N)

**Space complexity:** O(1)

## **3. Second Approach: Check Only Odd Divisors**

Your second implementation:

```javascript
function checkOddDivisor(candidateNumber) {
  for (let divisor = 3; divisor <= Math.sqrt(candidateNumber); divisor += 2) {
    if (candidateNumber % divisor === 0) {
      return true;
    }
  }

  return false;
}

function printPrimeStatus() {
  let targetNumber = 100;

  if (targetNumber % 2 === 0) {
    console.log(targetNumber + " is not prime");
  } else if (checkOddDivisor(targetNumber)) {
    console.log(targetNumber + " is not prime");
  } else {
    console.log(targetNumber + " is prime");
  }
}

printPrimeStatus();
```

Output:

```plaintext
100 is not prime
```

### **Explanation**

There are two optimizations here.

**Optimization 1: Check whether the number is even.**

If a number greater than 2 is divisible by 2, it cannot be prime.

**Optimization 2: Check only odd divisors.**

```javascript
for (let divisor = 3; divisor <= Math.sqrt(candidateNumber); divisor += 2)
```

- Start at 3.
- Increment by 2 to skip even numbers.
- Stop at the square root of `candidateNumber`.

### **Why do we check only up to the square root?**

Suppose:

```plaintext
targetNumber = 36

36 = 2 × 18
36 = 3 × 12
36 = 4 × 9
36 = 6 × 6
```

If a number has a divisor greater than its square root, it must also have a corresponding divisor smaller than its square root.

Therefore, checking beyond the square root is unnecessary.

**Example: 36**

# **√36 = 6**

| Divisor | Pair |
| ------- | ---- |
| 2       | 18   |
| 3       | 12   |
| 4       | 9    |
| 6       | 6    |

Once we reach 6, every remaining divisor would have a matching factor already covered.

### **Important bug in your second approach**

Your `checkOddDivisor()` function only checks odd divisors starting from 3.

It does not handle the number `1`, `0`, negative numbers, or the number `2` correctly by itself.

For example:

```javascript
checkOddDivisor(9); // true
checkOddDivisor(7); // false
checkOddDivisor(1); // false
checkOddDivisor(2); // false
```

The last three return values do not independently tell whether the number is prime.

Also, the function name `checkOddDivisor` and its return value are confusing: it returns `true` when a divisor is found, meaning the number is composite.

A clearer name would be `hasOddDivisor`.

## **4. Recommended Optimized Solution**

I recommend combining both approaches into one function.

```javascript
function isPrime(candidateNumber) {
  if (!Number.isSafeInteger(candidateNumber) || candidateNumber <= 1) {
    return false;
  }

  if (candidateNumber === 2) {
    return true;
  }

  if (candidateNumber % 2 === 0) {
    return false;
  }

  for (let divisor = 3; divisor <= Math.sqrt(candidateNumber); divisor += 2) {
    if (candidateNumber % divisor === 0) {
      return false;
    }
  }

  return true;
}

console.log(isPrime(2)); // true
console.log(isPrime(3)); // true
console.log(isPrime(4)); // false
console.log(isPrime(7)); // true
console.log(isPrime(9)); // false
console.log(isPrime(97)); // true
console.log(isPrime(100)); // false
console.log(isPrime(1)); // false
```

### **Complexity**

- Time: O(√N)
- Space: O(1)

This is a good solution for general JavaScript interview questions involving safe integers.

## **5. Alternative: Check Every Number Up to Square Root**

We don't actually need to skip even numbers to achieve O(√N).

```javascript
function isPrime(candidateNumber) {
  if (!Number.isSafeInteger(candidateNumber) || candidateNumber <= 1) {
    return false;
  }

  for (let divisor = 2; divisor <= Math.sqrt(candidateNumber); divisor++) {
    if (candidateNumber % divisor === 0) {
      return false;
    }
  }

  return true;
}
```

This is simpler and has the same asymptotic time complexity.

## **6. Alternative: 6k ± 1 Optimization**

Every prime number greater than 3 can be represented in the form:

\\[ 6k-1 \quad \text{or} \quad 6k+1 \\]

Why?

Numbers in the other positions are divisible by 2 or 3.

We can therefore check potential divisors in pairs, skipping multiples of 2 and 3.

```javascript
function isPrime(candidateNumber) {
  if (!Number.isSafeInteger(candidateNumber) || candidateNumber <= 1) {
    return false;
  }

  if (candidateNumber <= 3) {
    return true;
  }

  if (candidateNumber % 2 === 0 || candidateNumber % 3 === 0) {
    return false;
  }

  for (let divisor = 5; divisor <= Math.sqrt(candidateNumber); divisor += 6) {
    if (candidateNumber % divisor === 0 || candidateNumber % (divisor + 2) === 0) {
      return false;
    }
  }

  return true;
}

console.log(isPrime(97)); // true
console.log(isPrime(121)); // false
console.log(isPrime(143)); // false
```

**Complexity:**

- Time: O(√N)
- Space: O(1)

This reduces the number of divisibility checks, although the asymptotic complexity remains the same.

## **7. Compare All Approaches**

| Approach            | Time  | Space |
| ------------------- | ----- | ----- |
| Check all divisors  | O(N)  | O(1)  |
| Check up to √N      | O(√N) | O(1)  |
| Skip even divisors  | O(√N) | O(1)  |
| 6k ± 1 optimization | O(√N) | O(1)  |

## **8. Edge Cases to Remember**

| Input | Expected output |
| ----- | --------------- |
| -7    | false           |
| 0     | false           |
| 1     | false           |
| 2     | true            |
| 3     | true            |
| 4     | false           |
| 9     | false           |
| 25    | false           |
| 97    | true            |
| 121   | false           |

**Important:** For extremely large integers, use `BigInt` because JavaScript `Number` cannot represent every integer exactly beyond `Number.MAX_SAFE_INTEGER`.

## **9. Senior JavaScript Interview Follow-up Questions**

1. How would you find all prime numbers between 1 and N?
2. How would you find the first N prime numbers?
3. How would you find the nearest prime number to a given number?
4. How would you find all prime factors of a number?
5. How would you find the largest prime factor of a number?
6. How would you check whether two numbers are twin primes?
7. How would you implement prime checking using recursion?
8. How would you optimize prime checking for extremely large numbers using BigInt?
9. How would you implement the Sieve of Eratosthenes?
10. How would you check whether a number is a palindrome prime (a number that is both prime and a palindrome)?

**Interview takeaway:** First handle `candidateNumber <= 1`, then handle `2`, eliminate even numbers, and check odd divisors only up to `√candidateNumber`. This is a clean and efficient solution for ordinary JavaScript integer inputs.

# **Prime Numbers – 10 JavaScript Interview Follow-up Questions**

We'll use the optimized prime-checking logic as the foundation and build more advanced solutions.

## **1. Find all prime numbers between 1 and N**

**Problem Statement:** Given an integer `N`, return all prime numbers from 1 to N.

**Input:**

```javascript
upperLimit = 20;
```

**Output:**

```javascript
[2, 3, 5, 7, 11, 13, 17, 19];
```

### **Approach 1: Check every number**

```javascript
function isPrime(candidateNumber) {
  if (candidateNumber <= 1) return false;

  for (let divisor = 2; divisor <= Math.sqrt(candidateNumber); divisor++) {
    if (candidateNumber % divisor === 0) return false;
  }

  return true;
}

function findPrimes(upperLimit) {
  const primes = [];

  for (let candidate = 2; candidate <= upperLimit; candidate++) {
    if (isPrime(candidate)) {
      primes.push(candidate);
    }
  }

  return primes;
}

console.log(findPrimes(20));
```

**Complexity:**

- Time: O(N√N)
- Space: O(P), where P is the number of primes returned.

### **Approach 2: Sieve of Eratosthenes**

This is more efficient when finding all primes up to a given limit.

```javascript
function findPrimes(upperLimit) {
  if (upperLimit < 2) return [];

  const primeFlags = new Array(upperLimit + 1).fill(true);

  primeFlags[0] = false;
  primeFlags[1] = false;

  for (let factor = 2; factor * factor <= upperLimit; factor++) {
    if (primeFlags[factor]) {
      for (let multiple = factor * factor; multiple <= upperLimit; multiple += factor) {
        primeFlags[multiple] = false;
      }
    }
  }

  return primeFlags
    .map((isEntryPrime, numberIndex) => (isEntryPrime ? numberIndex : -1))
    .filter((primeValue) => primeValue !== -1);
}

console.log(findPrimes(20));
```

**How it works:**

**Sieve example: N = 20**

## **2**

Prime

## **3**

Prime

## **5**

Prime

## **7**

Prime

## **11**

Prime

## **13**

Prime

## **17**

Prime

## **19**

Prime

**4**

Composite

**6**

Composite

**8**

Composite

**9**

Composite

**10**

Composite

**12**

Composite

**14**

Composite

**15**

Composite

**16**

Composite

**18**

Composite

**20**

Composite

Multiples of each prime are eliminated, leaving the primes.

Start with 2, mark its multiples as composite, then move to 3, 5, and so on.

Why start marking from `factor * factor`?

Because smaller multiples of `factor` have already been marked by smaller prime factors.

**Complexity:**

- Time: O(N log log N)
- Space: O(N)

## **2. Find the first N prime numbers**

**Problem Statement:** Generate the first `N` prime numbers, not all primes below N.

**Input:**

```javascript
targetCount = 5;
```

**Output:**

```javascript
[2, 3, 5, 7, 11];
```

### **Solution**

```javascript
function isPrime(candidateNumber) {
  if (candidateNumber <= 1) return false;

  for (let divisor = 2; divisor <= Math.sqrt(candidateNumber); divisor++) {
    if (candidateNumber % divisor === 0) return false;
  }

  return true;
}

function firstNPrimes(targetCount) {
  const primes = [];
  let candidate = 2;

  while (primes.length < targetCount) {
    if (isPrime(candidate)) {
      primes.push(candidate);
    }

    candidate++;
  }

  return primes;
}

console.log(firstNPrimes(5));
```

Output:

```javascript
[2, 3, 5, 7, 11];
```

**Complexity:** Depends on the Nth prime. The simple trial-division approach is approximately O(p log p), where `p` is the Nth prime, with the cost of individual primality checks included.

**Interview note:** For large N, use a sieve and expand its limit as necessary.

## **3. Find the nearest prime number to a given number**

**Problem Statement:** Find the closest prime number to a given integer.

If two primes are equally close, return the smaller one.

**Input:**

```javascript
targetNumber = 20;
```

**Output:**

```javascript
19;
```

### **Solution**

```javascript
function isPrime(candidateNumber) {
  if (candidateNumber <= 1) return false;

  for (let divisor = 2; divisor <= Math.sqrt(candidateNumber); divisor++) {
    if (candidateNumber % divisor === 0) return false;
  }

  return true;
}

function nearestPrime(targetNumber) {
  if (targetNumber <= 2) return 2;

  let distance = 0;

  while (true) {
    const lowerCandidate = targetNumber - distance;
    const upperCandidate = targetNumber + distance;

    if (lowerCandidate >= 2 && isPrime(lowerCandidate)) {
      return lowerCandidate;
    }

    if (isPrime(upperCandidate)) {
      return upperCandidate;
    }

    distance++;
  }
}

console.log(nearestPrime(20)); // 19
console.log(nearestPrime(11)); // 11
console.log(nearestPrime(12)); // 11
console.log(nearestPrime(2)); // 2
```

**Explanation:**

For 20:

```plaintext
Distance 0: 20 → Not prime
Distance 1: 19 → Prime
```

Return 19.

**Complexity:** Depends on the distance to the nearest prime and the primality-test cost. Each test takes O(√N) time for positive candidates.

## **4. Find all prime factors of a number**

**Problem Statement:** Return all prime factors of a number, including repeated factors.

**Input:**

```javascript
targetNumber = 60;
```

**Output:**

```javascript
[2, 2, 3, 5];
```

### **Solution**

```javascript
function primeFactors(targetNumber) {
  const factors = [];

  if (!Number.isSafeInteger(targetNumber) || targetNumber < 2) {
    return factors;
  }

  let remainingNumber = targetNumber;

  while (remainingNumber % 2 === 0) {
    factors.push(2);
    remainingNumber /= 2;
  }

  for (let divisor = 3; divisor <= Math.sqrt(remainingNumber); divisor += 2) {
    while (remainingNumber % divisor === 0) {
      factors.push(divisor);
      remainingNumber /= divisor;
    }
  }

  if (remainingNumber > 1) {
    factors.push(remainingNumber);
  }

  return factors;
}

console.log(primeFactors(60));
// [2, 2, 3, 5]
```

**Explanation:**

```plaintext
60 / 2 = 30
30 / 2 = 15
15 / 3 = 5
5 / 5 = 1

Prime factors = [2, 2, 3, 5]
```

×××604221535

60 factors into 2 × 2 × 3 × 5.

\\(n\\)

Give feedback

**Complexity:**

- Time: O(√N) trial divisions.
- Space: O(log N) for the returned factors.

## **5. Find the largest prime factor of a number**

**Problem Statement:** Find the largest prime factor of a given positive integer.

**Input:**

```javascript
targetNumber = 60;
```

**Output:**

```javascript
5;
```

### **Solution**

We can repeatedly divide the number by its smallest prime factors. The last remaining factor, if greater than 1, is the largest prime factor.

```javascript
function largestPrimeFactor(targetNumber) {
  if (!Number.isSafeInteger(targetNumber) || targetNumber < 2) {
    return null;
  }

  let remainingNumber = targetNumber;
  let largestFactor = null;

  while (remainingNumber % 2 === 0) {
    largestFactor = 2;
    remainingNumber /= 2;
  }

  for (let divisor = 3; divisor <= Math.sqrt(remainingNumber); divisor += 2) {
    while (remainingNumber % divisor === 0) {
      largestFactor = divisor;
      remainingNumber /= divisor;
    }
  }

  if (remainingNumber > 1) {
    largestFactor = remainingNumber;
  }

  return largestFactor;
}

console.log(largestPrimeFactor(60)); // 5
console.log(largestPrimeFactor(13195)); // 29
console.log(largestPrimeFactor(17)); // 17
```

**Dry run:&#x20;**`targetNumber = 60`

```plaintext
60 → divide by 2 → 30
30 → divide by 2 → 15
15 → divide by 3 → 5
5  → remaining prime factor

Largest prime factor = 5
```

**Complexity:**

- Time: O(√N)
- Auxiliary space: O(1)

## **6. Check whether two numbers are twin primes**

**Problem Statement:** Two prime numbers are called twin primes if their difference is exactly 2.

Examples:

```plaintext
(3, 5)   → true
(5, 7)   → true
(11, 13) → true
(7, 13)  → false
(4, 6)   → false
```

### **Solution**

```javascript
function isPrime(candidateNumber) {
  if (!Number.isSafeInteger(candidateNumber) || candidateNumber <= 1) {
    return false;
  }

  if (candidateNumber === 2) return true;
  if (candidateNumber % 2 === 0) return false;

  for (let divisor = 3; divisor <= Math.sqrt(candidateNumber); divisor += 2) {
    if (candidateNumber % divisor === 0) return false;
  }

  return true;
}

function areTwinPrimes(firstNumber, secondNumber) {
  return (
    Math.abs(firstNumber - secondNumber) === 2 &&
    isPrime(firstNumber) &&
    isPrime(secondNumber)
  );
}

console.log(areTwinPrimes(3, 5)); // true
console.log(areTwinPrimes(11, 13)); // true
console.log(areTwinPrimes(7, 13)); // false
```

**Complexity:**

- Time: O(√max(firstNumber, secondNumber))
- Space: O(1)

**Interview follow-up:** How would you find all twin-prime pairs between 1 and N?

Use a sieve to generate primes, then check whether both `candidate` and `candidate + 2` are prime.

```javascript
function findTwinPrimes(upperLimit) {
  if (upperLimit < 3) return [];

  const primeFlags = new Array(upperLimit + 1).fill(true);
  primeFlags[0] = false;
  primeFlags[1] = false;

  for (let factor = 2; factor * factor <= upperLimit; factor++) {
    if (primeFlags[factor]) {
      for (let multiple = factor * factor; multiple <= upperLimit; multiple += factor) {
        primeFlags[multiple] = false;
      }
    }
  }

  const twinPrimePairs = [];

  for (let candidate = 2; candidate + 2 <= upperLimit; candidate++) {
    if (primeFlags[candidate] && primeFlags[candidate + 2]) {
      twinPrimePairs.push([candidate, candidate + 2]);
    }
  }

  return twinPrimePairs;
}

console.log(findTwinPrimes(20));
// [[3, 5], [5, 7], [11, 13], [17, 19]]
```

Complexity: O(N log log N) time and O(N) space.

## **7. Implement prime checking using recursion**

**Problem Statement:** Check whether a number is prime without using an iterative loop.

### **Solution**

Use recursion to test divisors from 2 through the square root of the number.

```javascript
function isPrime(candidateNumber) {
  if (!Number.isSafeInteger(candidateNumber) || candidateNumber <= 1) {
    return false;
  }

  function checkDivisor(divisor) {
    if (divisor > Math.sqrt(candidateNumber)) {
      return true;
    }

    if (candidateNumber % divisor === 0) {
      return false;
    }

    return checkDivisor(divisor + 1);
  }

  return checkDivisor(2);
}

console.log(isPrime(7)); // true
console.log(isPrime(9)); // false
console.log(isPrime(97)); // true
```

**How recursion works for&#x20;**`candidateNumber = 9`**:**

```plaintext
checkDivisor(2)
    9 % 2 !== 0
        |
checkDivisor(3)
    9 % 3 === 0
        |
    return false
```

### **Optimized recursive version**

Skip even divisors after checking 2.

```javascript
function isPrime(candidateNumber) {
  if (!Number.isSafeInteger(candidateNumber) || candidateNumber <= 1) {
    return false;
  }

  if (candidateNumber === 2) return true;
  if (candidateNumber % 2 === 0) return false;

  function checkOddDivisor(divisor) {
    if (divisor > Math.sqrt(candidateNumber)) return true;

    if (candidateNumber % divisor === 0) return false;

    return checkOddDivisor(divisor + 2);
  }

  return checkOddDivisor(3);
}
```

**Complexity:**

- Time: O(√N)
- Space: O(√N) worst-case recursion stack.

**Interview point:** The iterative solution is generally preferable for large inputs because it avoids recursion-stack growth.

## **8. Optimize prime checking for extremely large numbers using BigInt**

JavaScript `Number` supports exact integers only up to:

```javascript
Number.MAX_SAFE_INTEGER;
// 9007199254740991
```

For larger integers, use `BigInt`.

However, simply changing `Number` to `BigInt` does not make trial division efficient. Checking divisors up to the square root can still be impractical.

For large numbers, an important algorithm is **Miller–Rabin primality testing**.

### **Step 1: BigInt modular exponentiation**

Miller–Rabin requires modular exponentiation.

```javascript
function modularExponentiation(base, exponent, modulus) {
  let accumulatedResult = 1n;
  let currentBase = base % modulus;
  let remainingExponent = exponent;

  while (remainingExponent > 0n) {
    if (remainingExponent % 2n === 1n) {
      accumulatedResult = (accumulatedResult * currentBase) % modulus;
    }

    currentBase = (currentBase * currentBase) % modulus;
    remainingExponent /= 2n;
  }

  return accumulatedResult;
}
```

### **Step 2: Miller–Rabin test**

```javascript
function isProbablePrime(candidateNumber, bases = [2n, 3n, 5n, 7n, 11n, 13n, 17n]) {
  if (candidateNumber < 2n) return false;

  const smallPrimes = [2n, 3n, 5n, 7n, 11n, 13n, 17n, 19n, 23n, 29n];

  for (const smallPrime of smallPrimes) {
    if (candidateNumber === smallPrime) return true;
    if (candidateNumber % smallPrime === 0n) return false;
  }

  // Write candidateNumber - 1 as oddComponent * 2^twoExponent, where oddComponent is odd.
  let oddComponent = candidateNumber - 1n;
  let twoExponent = 0;

  while (oddComponent % 2n === 0n) {
    oddComponent /= 2n;
    twoExponent++;
  }

  for (const base of bases) {
    const reducedBase = base % candidateNumber;

    if (reducedBase === 0n) continue;

    let modularValue = modularExponentiation(reducedBase, oddComponent, candidateNumber);

    if (modularValue === 1n || modularValue === candidateNumber - 1n) {
      continue;
    }

    let passedWitnessCheck = false;

    for (let squaringStep = 1; squaringStep < twoExponent; squaringStep++) {
      modularValue = (modularValue * modularValue) % candidateNumber;

      if (modularValue === candidateNumber - 1n) {
        passedWitnessCheck = true;
        break;
      }
    }

    if (!passedWitnessCheck) {
      return false;
    }
  }

  return true;
}

console.log(isProbablePrime(97n)); // true
console.log(isProbablePrime(100n)); // false
console.log(isProbablePrime(101n)); // true
```

**Important accuracy note:**

- Miller–Rabin can prove a number composite when a witness is found.
- Passing a finite set of bases does not prove primality for arbitrary-size BigInts.
- The implementation above is a probable-prime test, not a deterministic test for unrestricted BigInt values.
- More independently selected bases reduce the probability of a false positive.
- For deterministic testing of all unsigned 64-bit integers, a known sufficient base set is `2, 325, 9375, 28178, 450775, 9780504, 1795265022`.

**Complexity:** Approximately O(k log N) modular multiplications for `k` Miller–Rabin bases, ignoring the cost of large-integer multiplication.

## **9. Implement the Sieve of Eratosthenes**

**Problem Statement:** Find all prime numbers from 1 to N efficiently.

The Sieve of Eratosthenes eliminates multiples of prime numbers.

### **Implementation**

```javascript
function sieveOfEratosthenes(upperLimit) {
  if (!Number.isSafeInteger(upperLimit) || upperLimit < 2) {
    return [];
  }

  const primeFlags = new Array(upperLimit + 1).fill(true);

  primeFlags[0] = false;
  primeFlags[1] = false;

  for (let factor = 2; factor * factor <= upperLimit; factor++) {
    if (primeFlags[factor]) {
      for (let multiple = factor * factor; multiple <= upperLimit; multiple += factor) {
        primeFlags[multiple] = false;
      }
    }
  }

  const primes = [];

  for (let candidate = 2; candidate <= upperLimit; candidate++) {
    if (primeFlags[candidate]) {
      primes.push(candidate);
    }
  }

  return primes;
}

console.log(sieveOfEratosthenes(30));
```

Output:

```javascript
[2, 3, 5, 7, 11, 13, 17, 19, 23, 29];
```

### **Dry run: N = 20**

**Sieve elimination**

1. **Start with 2**

   Mark multiples of 2: 4, 6, 8, 10, 12, 14, 16, 18, 20.

2. **Move to 3**

   Mark multiples of 3: 9 and 15. Other multiples were already marked.

3. **Move to 5**

   Since \\(5^2 > 20\\), stop.

4. **Collect remaining primes**

   2, 3, 5, 7, 11, 13, 17, 19.

### **Why does the algorithm stop at √N?**

If a composite number has a factor greater than its square root, it must also have a factor smaller than its square root.

All such smaller prime factors have already been processed.

**Complexity:**

- Time: O(N log log N)
- Space: O(N)

### **Senior interview optimization: Segmented Sieve**

What if N is extremely large and storing an array of size N is impractical?

Use a **Segmented Sieve**:

1. Generate base primes up to √N.
2. Process a smaller range at a time.
3. Mark multiples of base primes within that range.
4. Collect unmarked numbers.
5. Move to the next range.

This reduces memory usage when generating primes in a large interval.

## **10. Check whether a number is a palindrome prime**

**Problem Statement:** A number is a palindrome prime if:

1. It is prime.
2. It reads the same forward and backward.

Examples:

| Number | Prime? | Palindrome? | Result |
| ------ | ------ | ----------- | ------ |
| 2      | Yes    | Yes         | Yes    |
| 7      | Yes    | Yes         | Yes    |
| 11     | Yes    | Yes         | Yes    |
| 101    | Yes    | Yes         | Yes    |
| 131    | Yes    | Yes         | Yes    |
| 121    | No     | Yes         | No     |
| 123    | No     | No          | No     |

### **Solution**

```javascript
function isPrime(candidateNumber) {
  if (!Number.isSafeInteger(candidateNumber) || candidateNumber <= 1) {
    return false;
  }

  if (candidateNumber === 2) return true;
  if (candidateNumber % 2 === 0) return false;

  for (let divisor = 3; divisor <= Math.sqrt(candidateNumber); divisor += 2) {
    if (candidateNumber % divisor === 0) {
      return false;
    }
  }

  return true;
}

function isPalindrome(candidateNumber) {
  const numberText = String(candidateNumber);

  return numberText === numberText.split("").reverse().join("");
}

function isPalindromePrime(candidateNumber) {
  return isPrime(candidateNumber) && isPalindrome(candidateNumber);
}

console.log(isPalindromePrime(7)); // true
console.log(isPalindromePrime(11)); // true
console.log(isPalindromePrime(101)); // true
console.log(isPalindromePrime(121)); // false
console.log(isPalindromePrime(123)); // false
```

### **Optimized mathematical observation**

Every even-length palindrome is divisible by 11.

For example:

```plaintext
1221 = 11 × 111
3443 = 11 × 313
```

Therefore, the only even-length palindrome prime is `11`.

For larger even-length palindromes, we can reject them without running the primality test.

```javascript
function isPalindromePrime(candidateNumber) {
  if (!isPrime(candidateNumber) || candidateNumber < 0) return false;

  const numberText = String(candidateNumber);

  if (numberText.length > 1 && numberText.length % 2 === 0 && candidateNumber !== 11) {
    return false;
  }

  return numberText === numberText.split("").reverse().join("");
}
```

This assumes the `isPrime()` function from the previous example is available.

**Complexity:**

- Palindrome check: O(D), where D is the number of digits.
- Prime check: O(√N).
- Combined: O(√N) time and O(D) space.

## **11. Complexity comparison**

| Problem                     | Recommended algorithm         | Time complexity                    |
| --------------------------- | ----------------------------- | ---------------------------------- |
| All primes up to N          | Sieve of Eratosthenes         | O(N log log N)                     |
| First N primes              | Expanding sieve               | Depends on Nth prime               |
| Nearest prime               | Trial division                | Depends on search distance         |
| All prime factors           | Trial division                | O(√N)                              |
| Largest prime factor        | Trial division                | O(√N)                              |
| Twin primes                 | Sieve                         | O(N log log N)                     |
| Recursive prime check       | Recursive trial division      | O(√N)                              |
| Very large BigInt primality | Miller–Rabin                  | O(k log N) modular multiplications |
| Sieve                       | Eratosthenes                  | O(N log log N)                     |
| Palindrome prime            | String check + primality test | O(√N)                              |

## **12. Senior-level interview concepts to remember**

- **Trial division:** Good for checking individual, moderately sized numbers.
- **Sieve:** Best for finding many primes within a known limit.
- **Segmented sieve:** Useful for generating primes in a large interval without storing an entire sieve.
- **Miller–Rabin:** Useful for testing very large integers.
- **Prime factorization:** Repeatedly divide by prime factors.
- **Twin primes:** Two primes whose difference is 2.
- **Palindrome primes:** Numbers satisfying both palindrome and primality conditions.

**Suggested next practice problem:** Implement a function that returns the prime numbers in a given range `[L, R]` using a Segmented Sieve. It combines arrays, loops, prime factorization concepts, and optimization techniques.

# **Segmented Sieve – Find Prime Numbers in a Range [L, R]**

## **1. Problem Statement**

Given two integers `L` and `R`, find all prime numbers in the inclusive range `[L, R]` using the **Segmented Sieve algorithm**.

Instead of creating a sieve from `0` to `R`, we create a smaller array representing only the requested range.

**Input:**

```javascript
lowerBound = 10;
upperBound = 50;
```

**Output:**

```javascript
[11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47];
```

## **2. How Segmented Sieve Works**

The algorithm has two main steps:

1. Generate all prime numbers up to `√R` using the ordinary Sieve of Eratosthenes.
2. Use those primes to mark composite numbers inside `[L, R]`.

For example:

```plaintext
L = 10
R = 50

√50 ≈ 7.07

Base primes = [2, 3, 5, 7]
```

We use these base primes to eliminate their multiples in the requested range.

**Segmented Sieve visualization**

**Step 1: Generate base primes up to √R**

# **2**

Prime

# **3**

Prime

# **5**

Prime

# **7**

Prime

**Step 2: Process only the range 10–50**

10

11

12

13

14

15

16

17

18

19

20

21

22

23

24

25

26

27

28

29

30

31

32

33

34

35

36

37

38

39

40

41

42

43

44

45

46

47

48

49

50

Green = prime. Grey = composite.

## **3. JavaScript Implementation**

### **Step 1: Generate base primes**

First, implement a normal Sieve of Eratosthenes.

```javascript
function generateBasePrimes(limit) {
  const primeFlags = new Array(limit + 1).fill(true);

  primeFlags[0] = false;

  if (limit >= 1) {
    primeFlags[1] = false;
  }

  for (let factor = 2; factor * factor <= limit; factor++) {
    if (primeFlags[factor]) {
      for (let multiple = factor * factor; multiple <= limit; multiple += factor) {
        primeFlags[multiple] = false;
      }
    }
  }

  const primes = [];

  for (let candidate = 2; candidate <= limit; candidate++) {
    if (primeFlags[candidate]) {
      primes.push(candidate);
    }
  }

  return primes;
}

console.log(generateBasePrimes(10));
// [2, 3, 5, 7]
```

### **Step 2: Implement Segmented Sieve**

```javascript
function segmentedSieve(lowerBound, upperBound) {
  if (
    !Number.isSafeInteger(lowerBound) ||
    !Number.isSafeInteger(upperBound) ||
    lowerBound > upperBound
  ) {
    throw new Error("Invalid range");
  }

  // 1. Generate primes up to sqrt(upperBound).
  const squareRootLimit = Math.floor(Math.sqrt(upperBound));
  const basePrimes = generateBasePrimes(squareRootLimit);

  // 2. Create an array representing [lowerBound, upperBound].
  const segmentPrimeFlags = new Array(upperBound - lowerBound + 1).fill(true);

  // 3. Mark numbers smaller than 2 as non-prime.
  for (let offsetIndex = 0; offsetIndex < segmentPrimeFlags.length; offsetIndex++) {
    if (lowerBound + offsetIndex < 2) {
      segmentPrimeFlags[offsetIndex] = false;
    }
  }

  // 4. Mark multiples of each base prime.
  for (const basePrime of basePrimes) {
    const firstMultiple = Math.max(
      basePrime * basePrime,
      Math.ceil(lowerBound / basePrime) * basePrime,
    );

    for (let multiple = firstMultiple; multiple <= upperBound; multiple += basePrime) {
      segmentPrimeFlags[multiple - lowerBound] = false;
    }
  }

  // 5. Collect remaining primes.
  const primesInRange = [];

  for (let offsetIndex = 0; offsetIndex < segmentPrimeFlags.length; offsetIndex++) {
    if (segmentPrimeFlags[offsetIndex]) {
      primesInRange.push(lowerBound + offsetIndex);
    }
  }

  return primesInRange;
}

console.log(segmentedSieve(10, 50));
```

Output:

```javascript
[11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47];
```

## **4. Understand the Most Important Formula**

This is the most important part of the Segmented Sieve:

```javascript
const firstMultiple = Math.max(
  basePrime * basePrime,
  Math.ceil(lowerBound / basePrime) * basePrime,
);
```

We need to find the first multiple of the current prime inside `[L, R]`.

Consider:

```plaintext
lowerBound = 10
upperBound = 50
basePrime = 3
```

First multiple of 3 greater than or equal to 10:

```plaintext
Math.ceil(10 / 3) * 3

= 4 * 3

= 12
```

But why do we use `Math.max(basePrime * basePrime, ...)`?

Because smaller multiples have already been handled by smaller prime factors.

For example:

```plaintext
3 × 2 = 6
```

There is no need to mark 6 again because it is outside this range and was already eliminated during the base sieve.

For `basePrime = 3`:

```plaintext
basePrime * basePrime = 9
first multiple >= 10 = 12

Math.max(9, 12) = 12
```

Therefore, we start marking at 12.

### **Dry run**

For `lowerBound = 10`, `upperBound = 50`:

| Base prime | First multiple | Numbers marked         |
| ---------- | -------------- | ---------------------- |
| 2          | 10             | 10, 12, 14, ..., 50    |
| 3          | 12             | 12, 15, 18, ..., 48    |
| 5          | 25             | 25, 30, 35, 40, 45, 50 |
| 7          | 49             | 49                     |

Numbers remaining:

```plaintext
11, 13, 17, 19, 23, 29,
31, 37, 41, 43, 47
```

## **5. Important Edge Cases**

```javascript
console.log(segmentedSieve(1, 10));
// [2, 3, 5, 7]

console.log(segmentedSieve(10, 20));
// [11, 13, 17, 19]

console.log(segmentedSieve(20, 30));
// [23, 29]

console.log(segmentedSieve(0, 1));
// []

console.log(segmentedSieve(2, 2));
// [2]

console.log(segmentedSieve(14, 16));
// []

console.log(segmentedSieve(-5, 10));
// [2, 3, 5, 7]
```

The implementation handles negative lower bounds and ranges containing 0 and 1.

## **6. Complexity Analysis**

Let:

- `R` = upper bound.
- `L` = lower bound.
- `S = R - L + 1` = segment size.

| Operation              | Complexity                   |
| ---------------------- | ---------------------------- |
| Generate base primes   | O(√R log log R)              |
| Allocate segment       | O(S)                         |
| Mark composite numbers | Approximately O(S log log R) |
| Collect prime numbers  | O(S)                         |

**Overall:**

- Time: O(√R log log R + S log log R)
- Space: O(√R + S), including the base-prime sieve and segment.

The main advantage is that we allocate memory for only the requested interval rather than the entire range from 0 to R.

## **7. Senior-Level Optimization: Process Very Large Ranges in Chunks**

What if the user requests primes between 1 and 1,000,000,000?

Allocating one huge segment may consume too much memory.

We can divide the range into smaller segments.

For example:

```plaintext
[1, 1000]
[1001, 2000]
[2001, 3000]
...
```

The base primes are generated once and reused.

```javascript
function segmentedSieveChunks(lowerBound, upperBound, segmentSize = 100000) {
  if (
    !Number.isSafeInteger(lowerBound) ||
    !Number.isSafeInteger(upperBound) ||
    !Number.isSafeInteger(segmentSize) ||
    lowerBound > upperBound ||
    segmentSize <= 0
  ) {
    throw new Error("Invalid input");
  }

  const basePrimes = generateBasePrimes(Math.floor(Math.sqrt(upperBound)));

  const primesInRange = [];

  for (let segmentStart = lowerBound; segmentStart <= upperBound; ) {
    const segmentEnd = Math.min(upperBound, segmentStart + segmentSize - 1);

    const segmentPrimeFlags = new Uint8Array(segmentEnd - segmentStart + 1);
    segmentPrimeFlags.fill(1);

    for (let offsetIndex = 0; offsetIndex < segmentPrimeFlags.length; offsetIndex++) {
      if (segmentStart + offsetIndex < 2) {
        segmentPrimeFlags[offsetIndex] = 0;
      }
    }

    for (const basePrime of basePrimes) {
      const firstMultiple = Math.max(
        basePrime * basePrime,
        Math.ceil(segmentStart / basePrime) * basePrime,
      );

      for (let multiple = firstMultiple; multiple <= segmentEnd; multiple += basePrime) {
        segmentPrimeFlags[multiple - segmentStart] = 0;
      }
    }

    for (let offsetIndex = 0; offsetIndex < segmentPrimeFlags.length; offsetIndex++) {
      if (segmentPrimeFlags[offsetIndex]) {
        primesInRange.push(segmentStart + offsetIndex);
      }
    }

    segmentStart = segmentEnd + 1;
  }

  return primesInRange;
}

console.log(segmentedSieveChunks(10, 50, 10));
```

Output:

```javascript
[11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47];
```

Here, `Uint8Array` stores one byte per number and is more memory-efficient than an ordinary JavaScript array of booleans.

For a truly large range, consider yielding results through a generator instead of storing all primes in `primesInRange`.

**Important limitation:** This implementation assumes `upperBound` is a nonnegative safe integer and that the square root and intermediate arithmetic remain safe. For very large BigInt ranges, a BigInt-aware segmented sieve is needed.

## **8. Interview Follow-up Questions**

1. How would you implement a Segmented Sieve using a generator instead of returning an array?
2. How would you find primes between two very large BigInt values?
3. Why do we start marking multiples from `max(p * p, ceil(L / p) * p)`?
4. How would you optimize the sieve by skipping even numbers?
5. How would you find the number of primes in `[L, R]` without storing all primes?
6. How would you implement a parallel Segmented Sieve using Web Workers?
7. How would you handle a range that is too large to fit into memory?
8. What is the difference between a normal Sieve and a Segmented Sieve?
9. How would you benchmark both approaches?
10. How would you build a reusable prime-number service that caches previously generated base primes?

**Interview takeaway:** A normal Sieve is ideal when you need all primes up to N. A Segmented Sieve is especially useful when you need primes in a specific interval, particularly when the upper bound is large but the interval is relatively small.

# **Segmented Sieve – 10 Advanced JavaScript Interview Questions**

These questions take the Segmented Sieve from a basic implementation to a production-oriented solution involving generators, BigInt, memory optimization, Web Workers, caching, and benchmarking.

We'll use the following notation:

- `L`: lower bound.
- `R`: upper bound.
- `S = R - L + 1`: range size.
- `basePrimes`: prime numbers up to `√R`.

## **1. Implement a Segmented Sieve using a generator**

**Problem Statement:** Generate prime numbers in `[L, R]` one at a time instead of returning a complete array.

A generator is useful when:

- The range is large.
- The caller wants to stop early.
- We don't want to store every prime in memory.

### **Implementation**

```javascript
function generateBasePrimes(limit) {
  const primeFlags = new Uint8Array(limit + 1);
  primeFlags.fill(1);

  if (limit >= 0) primeFlags[0] = 0;
  if (limit >= 1) primeFlags[1] = 0;

  for (let factor = 2; factor * factor <= limit; factor++) {
    if (primeFlags[factor]) {
      for (let multiple = factor * factor; multiple <= limit; multiple += factor) {
        primeFlags[multiple] = 0;
      }
    }
  }

  const primes = [];

  for (let candidate = 2; candidate <= limit; candidate++) {
    if (primeFlags[candidate]) primes.push(candidate);
  }

  return primes;
}

function* segmentedSieveGenerator(lowerBound, upperBound, segmentSize = 100000) {
  if (
    !Number.isSafeInteger(lowerBound) ||
    !Number.isSafeInteger(upperBound) ||
    !Number.isSafeInteger(segmentSize) ||
    lowerBound > upperBound ||
    segmentSize <= 0
  ) {
    throw new Error("Invalid input");
  }

  if (upperBound < 2) return;

  const basePrimes = generateBasePrimes(Math.floor(Math.sqrt(upperBound)));

  for (let segmentStart = Math.max(2, lowerBound); segmentStart <= upperBound; ) {
    const segmentEnd = Math.min(upperBound, segmentStart + segmentSize - 1);

    const segmentPrimeFlags = new Uint8Array(segmentEnd - segmentStart + 1);
    segmentPrimeFlags.fill(1);

    for (const basePrime of basePrimes) {
      if (basePrime * basePrime > segmentEnd) break;

      const firstMultiple = Math.max(
        basePrime * basePrime,
        Math.ceil(segmentStart / basePrime) * basePrime,
      );

      for (let multiple = firstMultiple; multiple <= segmentEnd; multiple += basePrime) {
        segmentPrimeFlags[multiple - segmentStart] = 0;
      }
    }

    for (let offsetIndex = 0; offsetIndex < segmentPrimeFlags.length; offsetIndex++) {
      if (segmentPrimeFlags[offsetIndex]) {
        yield segmentStart + offsetIndex;
      }
    }

    segmentStart = segmentEnd + 1;
  }
}

// Usage
for (const prime of segmentedSieveGenerator(10, 50, 10)) {
  console.log(prime);
}
```

Output:

```plaintext
11
13
17
19
23
29
31
37
41
43
47
```

### **Why use&#x20;**`yield`**?**

```javascript
yield segmentStart + offsetIndex;
```

Unlike `return`, `yield` pauses the generator and returns one value. The next iteration resumes from where it stopped.

Example:

```javascript
const primeIterator = segmentedSieveGenerator(10, 50);

console.log(primeIterator.next());
// { value: 11, done: false }

console.log(primeIterator.next());
// { value: 13, done: false }
```

**Complexity:**

- Time: O(√R log log R + S log log R)
- Working space: O(√R + segmentSize)
- Returned output storage: none unless the caller collects it.

## **2. Find primes between two very large BigInt values**

**Problem Statement:** Find primes between two integers that exceed JavaScript's safe integer range.

Example:

```javascript
const lowerBound = 9007199254741000n;
const upperBound = 9007199254741100n;
```

We cannot safely use `Number` for these values.

### **Important concept**

Use BigInt for:

- Range boundaries.
- Multiplication.
- Division.
- Modulo.
- Segment indexes and offsets.

The base-prime sieve still needs to generate primes up to `√R`. If that square root is too large to fit into a practical Number-based sieve, the algorithm needs a different prime-generation strategy.

### **BigInt segmented sieve**

The following implementation is appropriate when `√R` is small enough to generate base primes using a Number sieve.

```javascript
function generateBasePrimes(limit) {
  const primeFlags = new Uint8Array(limit + 1);
  primeFlags.fill(1);
  primeFlags[0] = 0;

  if (limit >= 1) primeFlags[1] = 0;

  for (let factor = 2; factor * factor <= limit; factor++) {
    if (primeFlags[factor]) {
      for (let multiple = factor * factor; multiple <= limit; multiple += factor) {
        primeFlags[multiple] = 0;
      }
    }
  }

  const primes = [];

  for (let candidate = 2; candidate <= limit; candidate++) {
    if (primeFlags[candidate]) primes.push(BigInt(candidate));
  }

  return primes;
}

function* segmentedSieveBigInt(lowerBound, upperBound, segmentSize = 100000n) {
  if (
    typeof lowerBound !== "bigint" ||
    typeof upperBound !== "bigint" ||
    typeof segmentSize !== "bigint" ||
    lowerBound > upperBound ||
    segmentSize <= 0n
  ) {
    throw new Error("Invalid BigInt range");
  }

  if (upperBound < 2n) return;

  const upperSquareRoot = BigInt(Math.floor(Math.sqrt(Number(upperBound))));

  if (upperSquareRoot > 10000000n) {
    throw new Error("Base-prime limit is too large for this implementation");
  }

  const basePrimes = generateBasePrimes(Number(upperSquareRoot));

  for (let segmentStart = lowerBound > 2n ? lowerBound : 2n; segmentStart <= upperBound; ) {
    const segmentEnd =
      segmentStart + segmentSize - 1n > upperBound
        ? upperBound
        : segmentStart + segmentSize - 1n;

    const segmentLength = Number(segmentEnd - segmentStart + 1n);
    const segmentPrimeFlags = new Uint8Array(segmentLength);
    segmentPrimeFlags.fill(1);

    for (const basePrime of basePrimes) {
      if (basePrime * basePrime > segmentEnd) break;

      const remainder = segmentStart % basePrime;
      const offset = remainder === 0n ? 0n : basePrime - remainder;

      let firstMultiple = segmentStart + offset;

      if (firstMultiple < basePrime * basePrime) {
        firstMultiple = basePrime * basePrime;
      }

      for (let multiple = firstMultiple; multiple <= segmentEnd; multiple += basePrime) {
        segmentPrimeFlags[Number(multiple - segmentStart)] = 0;
      }
    }

    for (let offsetIndex = 0; offsetIndex < segmentLength; offsetIndex++) {
      if (segmentPrimeFlags[offsetIndex]) {
        yield segmentStart + BigInt(offsetIndex);
      }
    }

    segmentStart = segmentEnd + 1n;
  }
}
```

Usage:

```javascript
for (const prime of segmentedSieveBigInt(
  9007199254741000n,
  9007199254741100n,
)) {
  console.log(prime.toString());
}
```

**Important:** Although the range arithmetic uses BigInt, this is not an unlimited-size BigInt prime generator. It deliberately limits base-prime generation and segment allocation. For substantially larger bounds, use a more advanced distributed or specialized prime-generation strategy.

## **3. Why start marking multiples from&#x20;**`max(p * p, ceil(L / p) * p)`**?**

This is one of the most important Segmented Sieve interview questions.

For each base prime `p`, we need to find its first multiple inside `[L, R]`.

There are two conditions:

**Condition 1: Find the first multiple greater than or equal to L.**

\\[ first=\lceil L/p\rceil \times p \\]

**Condition 2: Do not mark multiples smaller than p².**

Why? Smaller multiples of `p` have already been eliminated by smaller prime factors.

Therefore:

\\[ first=\max(p^2,\lceil L/p\rceil \times p) \\]

### **Example**

```javascript
const lowerBound = 10;
const upperBound = 50;
const basePrime = 3;

const firstMultiple = Math.max(
  basePrime * basePrime,
  Math.ceil(lowerBound / basePrime) * basePrime,
);

console.log(firstMultiple); // 12
```

The multiples are:

```plaintext
12, 15, 18, 21, 24, 27, 30, 33, 36, 39, 42, 45, 48
```

Notice that we don't mark 9 because it is outside the segment, and we don't need to mark 6 because it is smaller than `basePrime * basePrime`.

**Interview takeaway:** This formula avoids unnecessary marking and ensures that we don't accidentally mark the prime `p` itself as composite.

## **4. Optimize the sieve by skipping even numbers**

Almost every even number greater than 2 is composite.

Instead of storing every number, we can store only odd numbers.

For example:

```plaintext
Original range:
10, 11, 12, 13, 14, 15, 16, 17, 18, 19

Odd numbers:
11, 13, 15, 17, 19
```

This approximately halves the segment memory.

### **Implementation**

```javascript
function* segmentedSieveOdd(lowerBound, upperBound) {
  if (
    !Number.isSafeInteger(lowerBound) ||
    !Number.isSafeInteger(upperBound) ||
    lowerBound > upperBound
  ) {
    throw new Error("Invalid range");
  }

  if (lowerBound <= 2 && upperBound >= 2) {
    yield 2;
  }

  const searchStart = Math.max(3, lowerBound);

  if (searchStart > upperBound) return;

  const firstOddNumber = searchStart % 2 === 0 ? searchStart + 1 : searchStart;

  if (firstOddNumber > upperBound) return;

  const basePrimes = generateBasePrimes(Math.floor(Math.sqrt(upperBound))).filter(
    (basePrime) => basePrime !== 2,
  );

  const oddCount = Math.floor((upperBound - firstOddNumber) / 2) + 1;
  const oddPrimeFlags = new Uint8Array(oddCount);
  oddPrimeFlags.fill(1);

  for (const basePrime of basePrimes) {
    if (basePrime * basePrime > upperBound) break;

    const firstMultiple = Math.max(
      basePrime * basePrime,
      Math.ceil(firstOddNumber / basePrime) * basePrime,
    );

    // Ensure the first multiple is odd.
    const firstOddMultiple =
      firstMultiple % 2 === 0 ? firstMultiple + basePrime : firstMultiple;

    for (
      let oddMultiple = firstOddMultiple;
      oddMultiple <= upperBound;
      oddMultiple += 2 * basePrime
    ) {
      oddPrimeFlags[(oddMultiple - firstOddNumber) / 2] = 0;
    }
  }

  for (let oddIndex = 0; oddIndex < oddCount; oddIndex++) {
    if (oddPrimeFlags[oddIndex]) {
      yield firstOddNumber + 2 * oddIndex;
    }
  }
}

console.log([...segmentedSieveOdd(10, 50)]);
// [11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47]
```

We exclude the prime 2 from the base-prime marking loop because all stored segment values are odd.

**Why increment by&#x20;**`2 * basePrime`**?**

For an odd prime, its multiples alternate between even and odd:

```plaintext
3 × 4 = 12  // Even
3 × 5 = 15  // Odd
3 × 6 = 18  // Even
3 × 7 = 21  // Odd
```

Only odd multiples need marking, so we increment by `2 * basePrime`.

**Complexity:**

- Time: O(√R log log R + S log log R), with lower marking work in practice.
- Segment space: approximately O(S / 2).

## **5. Count prime numbers in [L, R] without storing all primes**

**Problem Statement:** Return the number of primes in a range without creating an array containing all prime numbers.

Instead of:

```javascript
const primes = [...segmentedSieveGenerator(lowerBound, upperBound)];
return primes.length;
```

Increment a counter as each prime is discovered.

### **Implementation**

```javascript
function countPrimesInRange(lowerBound, upperBound) {
  let primeCount = 0;

  for (const primeNumber of segmentedSieveGenerator(lowerBound, upperBound)) {
    primeCount++;
  }

  return primeCount;
}

console.log(countPrimesInRange(10, 50));
// 11
```

This reuses the generator from Question 1.

### **Alternative: Count directly inside each segment**

If we don't need to yield individual primes, we can count the unmarked entries directly.

```javascript
function countPrimes(lowerBound, upperBound, segmentSize = 100000) {
  if (
    !Number.isSafeInteger(lowerBound) ||
    !Number.isSafeInteger(upperBound) ||
    !Number.isSafeInteger(segmentSize) ||
    lowerBound > upperBound ||
    segmentSize <= 0
  ) {
    throw new Error("Invalid range");
  }

  if (upperBound < 2) return 0;

  const basePrimes = generateBasePrimes(Math.floor(Math.sqrt(upperBound)));

  let primeCount = 0;

  for (let segmentStart = Math.max(2, lowerBound); segmentStart <= upperBound; ) {
    const segmentEnd = Math.min(upperBound, segmentStart + segmentSize - 1);

    const segmentPrimeFlags = new Uint8Array(segmentEnd - segmentStart + 1);
    segmentPrimeFlags.fill(1);

    for (const basePrime of basePrimes) {
      if (basePrime * basePrime > segmentEnd) break;

      const firstMultiple = Math.max(
        basePrime * basePrime,
        Math.ceil(segmentStart / basePrime) * basePrime,
      );

      for (let multiple = firstMultiple; multiple <= segmentEnd; multiple += basePrime) {
        segmentPrimeFlags[multiple - segmentStart] = 0;
      }
    }

    for (const isEntryPrime of segmentPrimeFlags) {
      primeCount += isEntryPrime;
    }

    segmentStart = segmentEnd + 1;
  }

  return primeCount;
}

console.log(countPrimes(10, 50)); // 11
```

**Complexity:**

- Time: O(√R log log R + S log log R)
- Space: O(√R + segmentSize)

The output array is eliminated, but the segment bitmap is still needed.

## **6. Implement a parallel Segmented Sieve using Web Workers**

**Problem Statement:** Divide a large range into smaller independent segments and process them concurrently using Web Workers.

This is useful because prime marking for different segments can happen independently once the base primes are available.

### **Architecture**

**Main Thread**

Generate base primes and divide the range

**Worker 1**

Segment 1

Mark composites

**Worker 2**

Segment 2

Mark composites

**Worker 3**

Segment 3

Mark composites

**Main Thread**

Collect and combine worker results

### **Worker code**

Save as `sieve-worker.js`:

```javascript
self.onmessage = ({ data }) => {
  const { segmentStart, segmentEnd, basePrimes, jobId } = data;

  const segmentPrimeFlags = new Uint8Array(segmentEnd - segmentStart + 1);
  segmentPrimeFlags.fill(1);

  for (let offsetIndex = 0; offsetIndex < segmentPrimeFlags.length; offsetIndex++) {
    if (segmentStart + offsetIndex < 2) {
      segmentPrimeFlags[offsetIndex] = 0;
    }
  }

  for (const basePrime of basePrimes) {
    if (basePrime * basePrime > segmentEnd) break;

    const firstMultiple = Math.max(
      basePrime * basePrime,
      Math.ceil(segmentStart / basePrime) * basePrime,
    );

    for (let multiple = firstMultiple; multiple <= segmentEnd; multiple += basePrime) {
      segmentPrimeFlags[multiple - segmentStart] = 0;
    }
  }

  const segmentPrimes = [];

  for (let offsetIndex = 0; offsetIndex < segmentPrimeFlags.length; offsetIndex++) {
    if (segmentPrimeFlags[offsetIndex]) {
      segmentPrimes.push(segmentStart + offsetIndex);
    }
  }

  self.postMessage({ jobId, primes: segmentPrimes });
};
```

### **Main-thread code**

```javascript
function parallelSegmentedSieve(
  lowerBound,
  upperBound,
  workerCount = 4,
  segmentSize = 100000,
) {
  if (
    !Number.isSafeInteger(lowerBound) ||
    !Number.isSafeInteger(upperBound) ||
    lowerBound > upperBound ||
    !Number.isInteger(workerCount) ||
    workerCount < 1 ||
    !Number.isSafeInteger(segmentSize) ||
    segmentSize <= 0
  ) {
    return Promise.reject(new Error("Invalid arguments"));
  }

  if (upperBound < 2) return Promise.resolve([]);

  const basePrimes = generateBasePrimes(Math.floor(Math.sqrt(upperBound)));

  const segments = [];

  for (let segmentStart = Math.max(2, lowerBound); segmentStart <= upperBound; ) {
    const segmentEnd = Math.min(upperBound, segmentStart + segmentSize - 1);
    segments.push({ segmentStart, segmentEnd });
    segmentStart = segmentEnd + 1;
  }

  const segmentResults = new Array(segments.length);
  let nextSegmentIndex = 0;
  let completedCount = 0;

  return new Promise((resolve, reject) => {
    const workers = [];

    function terminateWorkers() {
      workers.forEach((worker) => worker.terminate());
    }

    function finalizeResults() {
      terminateWorkers();

      resolve(segmentResults.flat());
    }

    function assignNextSegment(worker) {
      if (nextSegmentIndex >= segments.length) {
        return;
      }

      const segmentIndex = nextSegmentIndex++;
      const segment = segments[segmentIndex];

      worker.postMessage({
        jobId: segmentIndex,
        ...segment,
        basePrimes,
      });
    }

    for (let workerIndex = 0; workerIndex < Math.min(workerCount, segments.length); workerIndex++) {
      const worker = new Worker("./sieve-worker.js");

      workers.push(worker);

      worker.onmessage = ({ data }) => {
        segmentResults[data.jobId] = data.primes;
        completedCount++;

        if (completedCount === segments.length) {
          finalizeResults();
        } else {
          assignNextSegment(worker);
        }
      };

      worker.onerror = (error) => {
        terminateWorkers();
        reject(error);
      };

      assignNextSegment(worker);
    }
  });
}

// Usage:
parallelSegmentedSieve(10, 1000000, 4).then((primes) => console.log(primes));
```

### **Important production considerations**

- Limit the worker pool instead of creating one worker per segment.
- Reuse workers for multiple segments.
- Send base primes once per worker where practical.
- Use job IDs to prevent stale results from an older request being accepted.
- Terminate workers when the operation is cancelled.
- Handle worker errors and worker crashes.
- Avoid collecting huge results in the main thread; stream batches or write them to a suitable destination.
- For large typed-array results, transferable `ArrayBuffer` objects can reduce copying.

**Complexity:** The total algorithmic work remains approximately the same. Parallelism can reduce wall-clock time, but actual improvement depends on CPU cores, segment size, communication overhead, and worker scheduling.

## **7. Handle a range that is too large to fit into memory**

**Problem Statement:** Generate primes in a very large range without allocating the entire range or storing all results.

For example:

```javascript
lowerBound = 1;
upperBound = 1000000000;
```

Allocating a single array of one billion elements is expensive.

### **Recommended approach**

Use three optimizations:

1. Divide the range into small segments.
2. Reuse base primes across segments.
3. Yield primes instead of collecting them.

The generator from Question 1 already implements this approach.

For even better memory management, use an asynchronous generator to process and deliver batches.

```javascript
async function* primeBatches(lowerBound, upperBound, segmentSize = 100000) {
  if (
    !Number.isSafeInteger(lowerBound) ||
    !Number.isSafeInteger(upperBound) ||
    lowerBound > upperBound ||
    segmentSize <= 0
  ) {
    throw new Error("Invalid range");
  }

  const basePrimes = generateBasePrimes(Math.floor(Math.sqrt(upperBound)));

  for (let segmentStart = Math.max(2, lowerBound); segmentStart <= upperBound; ) {
    const segmentEnd = Math.min(upperBound, segmentStart + segmentSize - 1);

    const segmentPrimeFlags = new Uint8Array(segmentEnd - segmentStart + 1);
    segmentPrimeFlags.fill(1);

    for (const basePrime of basePrimes) {
      if (basePrime * basePrime > segmentEnd) break;

      const firstMultiple = Math.max(
        basePrime * basePrime,
        Math.ceil(segmentStart / basePrime) * basePrime,
      );

      for (let multiple = firstMultiple; multiple <= segmentEnd; multiple += basePrime) {
        segmentPrimeFlags[multiple - segmentStart] = 0;
      }
    }

    const primeBatch = [];

    for (let offsetIndex = 0; offsetIndex < segmentPrimeFlags.length; offsetIndex++) {
      if (segmentPrimeFlags[offsetIndex]) {
        primeBatch.push(segmentStart + offsetIndex);
      }
    }

    yield primeBatch;

    segmentStart = segmentEnd + 1;
  }
}
```

Usage:

```javascript
async function processPrimes() {
  for await (const primeBatch of primeBatches(10, 1000000)) {
    console.log("Received batch:", primeBatch.length);

    // Process or persist this batch.
    // Do not accumulate every batch if memory is limited.
  }
}

processPrimes();
```

**Complexity:**

- Time: O(√R log log R + S log log R)
- Working space: O(√R + segmentSize)
- Output memory: O(segmentSize) for the current batch.

**Senior interview point:** If the caller stores every batch, memory will still grow. Streaming only provides a memory advantage when the consumer processes and releases each batch.

Also, for extremely large `R`, generating all base primes up to `√R` can itself become the memory bottleneck. A recursively segmented base-prime generator or an external/distributed prime service may be needed.

## **8. Difference between Normal Sieve and Segmented Sieve**

Both algorithms use the same mathematical principle: eliminate multiples of prime numbers.

Their main difference is how much memory they allocate.

**Normal Sieve**

Find all primes up to 100

1

6

11

16

21

26

31

36

41

46

51

56

61

66

71

76

81

86

91

96

Maintains one array covering the entire range.

**Segmented Sieve**

Process the same range in smaller pieces

1–25

26–50

51–75

76–100

Reuses the base primes and allocates only one segment at a time.

| Feature        | Normal Sieve            | Segmented Sieve                          |
| -------------- | ----------------------- | ---------------------------------------- |
| Purpose        | Primes up to N          | Primes in [L, R]                         |
| Array size     | O(N)                    | O(R − L + 1)                             |
| Base primes    | Generated in same sieve | Generated separately                     |
| Memory         | Higher for large N      | Lower for narrow intervals               |
| Implementation | Simpler                 | More complex                             |
| Best use       | Moderate upper bounds   | Large upper bounds and smaller intervals |

### **Complexity**

| Algorithm       | Time                          | Space     |
| --------------- | ----------------------------- | --------- |
| Normal Sieve    | O(N log log N)                | O(N)      |
| Segmented Sieve | O(√R log log R + S log log R) | O(√R + S) |

**When should you use each?**

- Use a normal Sieve when you need many primes up to a reasonably sized limit.
- Use a Segmented Sieve when the upper bound is large but the requested interval is comparatively small.

## **9. Benchmark both approaches**

**Problem Statement:** Compare the execution time of normal Sieve and Segmented Sieve for the same upper limit.

Use `performance.now()` in browsers or Node.js.

### **Benchmark implementation**

```javascript
function normalSieve(upperLimit) {
  const primeFlags = new Uint8Array(upperLimit + 1);
  primeFlags.fill(1);

  primeFlags[0] = 0;

  if (upperLimit >= 1) primeFlags[1] = 0;

  for (let factor = 2; factor * factor <= upperLimit; factor++) {
    if (primeFlags[factor]) {
      for (let multiple = factor * factor; multiple <= upperLimit; multiple += factor) {
        primeFlags[multiple] = 0;
      }
    }
  }

  const primes = [];

  for (let candidate = 2; candidate <= upperLimit; candidate++) {
    if (primeFlags[candidate]) primes.push(candidate);
  }

  return primes;
}

function benchmark(targetFunction, iterations = 5) {
  // Warm-up
  targetFunction();

  let totalDuration = 0;

  for (let iterationIndex = 0; iterationIndex < iterations; iterationIndex++) {
    const startTime = performance.now();

    targetFunction();

    const endTime = performance.now();

    totalDuration += endTime - startTime;
  }

  return totalDuration / iterations;
}

const benchmarkLimit = 1000000;

const normalTime = benchmark(() => normalSieve(benchmarkLimit));

const segmentedTime = benchmark(() => [...segmentedSieveGenerator(2, benchmarkLimit)]);

console.table({
  normalSieve: `${normalTime.toFixed(2)} ms`,
  segmentedSieve: `${segmentedTime.toFixed(2)} ms`,
});
```

### **Important benchmarking considerations**

A fair comparison requires:

1. Same input range.
2. Same output requirements.
3. Warm-up runs.
4. Multiple measurements.
5. Average or median execution time.
6. Avoid running both algorithms simultaneously.
7. Consider memory consumption as well as execution time.

**Important:** This benchmark includes output-array creation for both algorithms. For memory-focused comparisons, benchmark the segmented generator without collecting all its output.

The Segmented Sieve is not necessarily faster for every input. For smaller ranges, the normal Sieve can be faster because it has less setup overhead.

## **10. Build a reusable prime-number service that caches base primes**

**Problem Statement:** Build a reusable service that generates base primes once and reuses them across multiple Segmented Sieve requests.

Imagine an application makes these requests:

```javascript
getPrimes(100, 1000);
getPrimes(500, 2000);
getPrimes(1000, 5000);
```

Instead of regenerating base primes every time, maintain a cache.

### **Design**

**PrimeNumberService**

Public API: getPrimes(lowerBound, upperBound)

**Base Prime Cache**

Reusable prime list

**Segment Processor**

Marks composites

**Prime Results**

Array or generator

### **Implementation**

```javascript
class PrimeNumberService {
  constructor() {
    this.cachedLimit = 1;
    this.cachedPrimes = [];
  }

  generatePrimes(limit) {
    const primeFlags = new Uint8Array(limit + 1);
    primeFlags.fill(1);

    primeFlags[0] = 0;

    if (limit >= 1) primeFlags[1] = 0;

    for (let factor = 2; factor * factor <= limit; factor++) {
      if (primeFlags[factor]) {
        for (let multiple = factor * factor; multiple <= limit; multiple += factor) {
          primeFlags[multiple] = 0;
        }
      }
    }

    const primes = [];

    for (let candidate = 2; candidate <= limit; candidate++) {
      if (primeFlags[candidate]) primes.push(candidate);
    }

    return primes;
  }

  getBasePrimes(limit) {
    if (limit > this.cachedLimit) {
      this.cachedPrimes = this.generatePrimes(limit);
      this.cachedLimit = limit;
    }

    // Return only primes needed for this request.
    let leftIndex = 0;
    let rightIndex = this.cachedPrimes.length;

    while (leftIndex < rightIndex) {
      const middleIndex = Math.floor((leftIndex + rightIndex) / 2);

      if (this.cachedPrimes[middleIndex] <= limit) {
        leftIndex = middleIndex + 1;
      } else {
        rightIndex = middleIndex;
      }
    }

    return this.cachedPrimes.slice(0, leftIndex);
  }

  *getPrimes(lowerBound, upperBound, segmentSize = 100000) {
    if (
      !Number.isSafeInteger(lowerBound) ||
      !Number.isSafeInteger(upperBound) ||
      !Number.isSafeInteger(segmentSize) ||
      lowerBound > upperBound ||
      segmentSize <= 0
    ) {
      throw new Error("Invalid range");
    }

    if (upperBound < 2) return;

    const basePrimes = this.getBasePrimes(Math.floor(Math.sqrt(upperBound)));

    for (let segmentStart = Math.max(2, lowerBound); segmentStart <= upperBound; ) {
      const segmentEnd = Math.min(upperBound, segmentStart + segmentSize - 1);

      const segmentPrimeFlags = new Uint8Array(segmentEnd - segmentStart + 1);
      segmentPrimeFlags.fill(1);

      for (const basePrime of basePrimes) {
        if (basePrime * basePrime > segmentEnd) break;

        const firstMultiple = Math.max(
          basePrime * basePrime,
          Math.ceil(segmentStart / basePrime) * basePrime,
        );

        for (let multiple = firstMultiple; multiple <= segmentEnd; multiple += basePrime) {
          segmentPrimeFlags[multiple - segmentStart] = 0;
        }
      }

      for (let offsetIndex = 0; offsetIndex < segmentPrimeFlags.length; offsetIndex++) {
        if (segmentPrimeFlags[offsetIndex]) {
          yield segmentStart + offsetIndex;
        }
      }

      segmentStart = segmentEnd + 1;
    }
  }
}
```

### **Usage**

```javascript
const primeService = new PrimeNumberService();

console.log([...primeService.getPrimes(10, 50)]);

console.log([...primeService.getPrimes(100, 200)]);

console.log([...primeService.getPrimes(500, 1000)]);
```

### **Cache behavior**

```plaintext
Request 1: getPrimes(10, 50)
Required base primes: up to 7
Cache: [2, 3, 5, 7]

Request 2: getPrimes(100, 200)
Required base primes: up to 14
Cache expanded.

Request 3: getPrimes(500, 1000)
Required base primes: up to 31
Cache expanded.
```

When a later request needs fewer base primes, the service reuses the existing cache.

### **Production-level improvements**

For a senior-level design, consider:

- **Incremental cache expansion:** Extend the cached sieve instead of rebuilding it from scratch.
- **Memory limits:** Avoid retaining an unlimited number of base primes.
- **Concurrency:** Prevent duplicate cache generation when multiple requests need a larger limit simultaneously.
- **Cancellation:** Allow callers to stop long-running generation.
- **Worker pool:** Move expensive computations off the main thread.
- **Metrics:** Track cache hits, misses, generation duration, and memory usage.
- **Immutable cache:** Avoid exposing the internal mutable prime array.
- **Bounded result streaming:** Don't accumulate all generated primes unnecessarily.

One nuance: the example cache rebuilds the sieve when the requested limit grows. It reuses results between requests, but it is not yet an incremental sieve.

## **11. Final complexity comparison**

| Question | Technique              | Main benefit                   |
| -------- | ---------------------- | ------------------------------ |
| 1        | Generator              | Lazy output                    |
| 2        | BigInt                 | Exact large integer arithmetic |
| 3        | First-multiple formula | Avoid redundant marking        |
| 4        | Odd-only sieve         | Reduce memory and marking work |
| 5        | Counter                | Avoid storing results          |
| 6        | Web Workers            | Parallel processing            |
| 7        | Chunked processing     | Bounded working memory         |
| 8        | Algorithm comparison   | Select the appropriate sieve   |
| 9        | Benchmarking           | Measure real performance       |
| 10       | Prime service cache    | Reuse base-prime computation   |

## **12. Most important senior interview questions**

Make sure you can explain these without looking at the code:

1. Why does Segmented Sieve need only primes up to √R?
2. Why do we use `max(p * p, ceil(L / p) * p)`?
3. Why does skipping even numbers approximately halve memory usage?
4. Why is a generator useful for large datasets?
5. Why does parallelization not reduce total algorithmic work?
6. How do you prevent duplicate work when multiple requests expand the prime cache?
7. How do you handle cancellation of a long-running sieve?
8. What happens if the base-prime cache itself becomes too large?

**Key takeaway:** A strong production implementation combines Segmented Sieve, odd-only storage, chunked processing, lazy output, bounded worker pools, and reusable base-prime caching. Each optimization addresses a different bottleneck: computation, memory, responsiveness, or repeated work.
