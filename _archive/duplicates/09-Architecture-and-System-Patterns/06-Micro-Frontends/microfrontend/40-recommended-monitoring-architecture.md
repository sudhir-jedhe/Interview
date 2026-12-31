# Recommended Monitoring Architecture

```text
User Browser
      │
      ▼
 Application Shell
      │
 ┌────┼──────────────┐
 ▼    ▼              ▼

Cart  Checkout     Profile
MFE     MFE          MFE

      │
      ▼

Telemetry Layer

      │
 ┌────┼─────────────┬────────┐
 ▼    ▼             ▼        ▼

Sentry NewRelic  Grafana   ELK
```

---

