# 8. Production Monitoring and the Long Tail

## Lab Testing Is Not Enough

Local testing shows:

```text
Your machine
Your browser
Your network
```

Production involves:

```text
Thousands of devices
Different countries
Different ISPs
Different browsers
```

Real User Monitoring (RUM) captures this diversity.

***

## Use Percentiles

Avoid:

```text
Average
```

Prefer:

```text
P50
P75
P95
P99
```

Percentiles reveal long-tail performance issues hidden by averages.

***

## Why p75 Matters

Google reports Core Web Vitals using the **75th percentile**.

***

## Monitor

```text
LCP
CLS
INP
Image Load Times
Cache Hit Ratio
CDN Misses
```

Segment by:

```text
Country
Browser
Device
Network
```

RUM platforms commonly support these breakdowns.

***

