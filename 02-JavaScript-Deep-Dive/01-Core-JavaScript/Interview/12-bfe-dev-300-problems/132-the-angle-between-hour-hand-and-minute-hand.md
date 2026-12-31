# The Angle Between Hour Hand and Minute Hand of a Clock

### 132. The Angle Between Hour Hand and Minute Hand of a Clock

Calculates the smaller angle (in degrees, rounded to nearest integer or kept as float) between the hour hand and the minute hand given a `"HH:MM"` string.

```javascript
function angle(time) {
  const [hStr, mStr] = time.split(':');
  const h = parseInt(hStr, 10) % 12;
  const m = parseInt(mStr, 10);

  // Minute hand moves 6° per minute
  const minuteAngle = m * 6;
  // Hour hand moves 30° per hour + 0.5° per minute
  const hourAngle = h * 30 + m * 0.5;

  let diff = Math.abs(hourAngle - minuteAngle);
  if (diff > 180) {
    diff = 360 - diff;
  }

  return Math.round(diff);
}

```

---

