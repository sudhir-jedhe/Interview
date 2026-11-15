let a = "10";
console.log(a);

let b = "20";
console.log(b);

let c = a + b;
console.log(c);
const sum = (x, y) => {
  return x - y;
};

console.log(sum(a, b));
let evenArray = [];
let oddArray = [];
for (let i = 0; i < 5; i++) {
  const even = i % 2 === 0;
  if (even) {
    console.log("even", i);
    evenArray.push(i);
  } else {
    console.log("odd", i);
    oddArray.push(i);
  }
}

console.log("evenArray", evenArray);
console.log("oddArray", oddArray);

// prime numbers
let primeArray = [];
for (let i = 2; i < 20; i++) {
  let isPrime = true;
  for (let j = 2; j < i; j++) {
    if (i % j === 0) {
      isPrime = false;
      break;
    }
  }
  if (isPrime) {
    primeArray.push(i);
  }
}
console.log("primeArray", primeArray);
