# Angle Between Clock Hands

**132. Angle Between Clock Hands**

```javascript
function angle(time) {
  const [h, m] = time.split(":").map(Number);
  const hAngle = ((h % 12) + m / 60) * 30;
  const mAngle = m * 6;
  const diff = Math.abs(hAngle - mAngle);
  return Math.round(Math.min(diff, 360 - diff));
}
```

