# 4. Lighthouse

## Important Architecture Point

### Lighthouse is NOT Production Monitoring

Interview trick.

Many candidates say:

```text
"We use Lighthouse in Production."
```

Wrong.

Lighthouse is mainly:

```text
Lab Testing
Synthetic Testing
CI/CD Validation
Pre-release Analysis
```

Lighthouse measures Core Web Vitals and provides diagnostics, but it should be complemented with real user monitoring because lab data alone doesn't reflect all real-user conditions. [2](https://web.dev/articles/optimize-vitals-lighthouse)[3](https://qaskills.sh/blog/performance-monitoring-testing-guide)

---

## How Architects Use Lighthouse

### CI/CD

```text
Pull Request
      ↓
Lighthouse Audit
      ↓
Performance Budget Check
      ↓
Pass / Fail
```

Example:

```text
LCP > 2.5s
Fail Build
```

---

## Continuous Tracking

Many teams run:

```text
Scheduled Lighthouse Audits
```

and compare:

```text
Current Score
vs
Baseline
```

to catch regressions before users notice them. [3](https://qaskills.sh/blog/performance-monitoring-testing-guide)[4](https://www.lighthouse-aimetrics.com/web-performance-monitoring)

---

