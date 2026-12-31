# Serialize and Deserialize 2D Array

### 144. Serialize and Deserialize 2D Array

Encodes a 2D array of primitives into a compact string representation and parses it back.

```javascript
function serialize(data) {
  return data
    .map(row => 
      row.map(cell => {
        if (cell === null) return 'null';
        if (cell === undefined) return 'undefined';
        return String(cell).replace(/\\/g, '\\\\').replace(/,/g, '\\,');
      }).join(',')
    )
    .join('\n');
}

function deserialize(str) {
  if (!str) return [];

  return str.split('\n').map(rowStr => {
    const row = [];
    let current = '';
    let isEscaped = false;

    for (let i = 0; i < rowStr.length; i++) {
      const char = rowStr[i];

      if (isEscaped) {
        current += char;
        isEscaped = false;
      } else if (char === '\\') {
        isEscaped = true;
      } else if (char === ',') {
        row.push(parseCellValue(current));
        current = '';
      } else {
        current += char;
      }
    }
    row.push(parseCellValue(current));
    return row;
  });
}

function parseCellValue(val) {
  if (val === 'null') return null;
  if (val === 'undefined') return undefined;
  if (!isNaN(Number(val)) && val.trim() !== '') return Number(val);
  return val;
}

```

---

