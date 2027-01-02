# integerToRoman

```js
const romanNumeralTable = [
    { symbol: 'M', value: 1000 },
    { symbol: 'CM', value: 900 },
    { symbol: 'D', value: 500 },
    { symbol: 'CD', value: 400 },
    { symbol: 'C', value: 100 },
    { symbol: 'XC', value: 90 },
    { symbol: 'L', value: 50 },
    { symbol: 'XL', value: 40 },
    { symbol: 'X', value: 10 },
    { symbol: 'IX', value: 9 },
    { symbol: 'V', value: 5 },
    { symbol: 'IV', value: 4 },
    { symbol: 'I', value: 1 },
  ]
  const integerToRoman = (remainingInteger, romanNumeral = '') => {
    if (remainingInteger > 0) {
      const { symbol, value } = romanNumeralTable.find(({ value }) => remainingInteger >= value)
      return integerToRoman(remainingInteger - value, `${romanNumeral}${symbol}`)
    }
    return romanNumeral
  }
  

  /******************************************** */

  
/**
 * @param {number} integerValue
 * @returns {string} romanNumeral - roman numeral string
 */
function romanToInteger(integerValue) {
    // your code here
    const romanValuePairs = [
      [1000, 'M'],
      [900, 'CM'],
      [500, 'D'],
      [400, 'CD'],
      [100, 'C'],
      [90, 'XC'],
      [50, 'L'],
      [40, 'XL'],
      [10, 'X'],
      [9, 'IX'],
      [5, 'V'],
      [4, 'IV'],
      [1, 'I'],
    ];
    let remainingValue = integerValue;
    let romanNumeral = '';
    for (let pairIndex = 0; pairIndex < romanValuePairs.length; ++pairIndex) {
      if (remainingValue <= 0) {
        break;
      }
      const [romanValue, romanSymbol] = romanValuePairs[pairIndex];
      while (remainingValue >= romanValue) {
        remainingValue = remainingValue - romanValue;
        romanNumeral = `${romanNumeral}${romanSymbol}`;
      }
    }
    return romanNumeral;
  }
  


  /**************************** */

  /**
 * @param {number} remainingInteger
 * @returns {string} romanNumeral - roman numeral string
 */
function romanToInteger(remainingInteger) {
    const romanSymbolValues = {
      'M': 1000,
      'CM': 900,
      'D': 500,
      'CD': 400,
      'C': 100,
      'XC': 90,
      'L': 50,
      'XL': 40,
      'X': 10,
      'IX': 9,
      'V': 5,
      'IV': 4,
      'I': 1,
    };
    let romanNumeral = '';
    for (let romanSymbol in romanSymbolValues) {
      let repeatCount = Math.floor(remainingInteger / romanSymbolValues[romanSymbol]);
      if (repeatCount) {
        romanNumeral += romanSymbol.repeat(repeatCount);
      }
      remainingInteger %= romanSymbolValues[romanSymbol];
      if (!remainingInteger) return romanNumeral;
    }
    return romanNumeral;
  }

  
  let romanOutput = "";
  for(let romanSymbol in romanLookupTable){
    let repeatCount = Math.floor(remainingInteger / romanLookupTable[romanSymbol]);
    remainingInteger %= romanLookupTable[romanSymbol];
    romanOutput += romanSymbol.repeat(repeatCount);
  }
  return romanOutput;
}

/********************* */

function romanToInteger(remainingInteger) {
    const romanNumeralPairs = [
      ['M', 1000],
      ['CM', 900],
      ['D', 500],
      ['CD', 400],
      ['C', 100],
      ['XC', 90],
      ['L', 50],
      ['XL', 40],
      ['X', 10],
      ['IX', 9],
      ['V', 5],
      ['IV', 4],
      ['I', 1],
    ];
    let romanNumeral = '';
    for (const [romanSymbol, romanValue] of romanNumeralPairs) {
      if (!remainingInteger) {
        break;
      }
      const repeatCount = Math.floor(remainingInteger / romanValue);
      romanNumeral += romanSymbol.repeat(repeatCount);
      remainingInteger %= romanValue;
    }
    return romanNumeral;
  }
  
```
