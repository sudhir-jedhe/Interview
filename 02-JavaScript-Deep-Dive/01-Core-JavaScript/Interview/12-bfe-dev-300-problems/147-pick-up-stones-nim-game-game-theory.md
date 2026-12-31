# Pick Up Stones (Nim Game / Game Theory)

### 147. Pick Up Stones (Nim Game / Game Theory)

Determines if the first player can win a game where players take 1 to 3 stones per turn from a pile of $n$ stones.

```javascript
function canWinStone(n) {
  // Player 1 wins if and only if n is not a multiple of 4
  return n % 4 !== 0;
}

```

---

