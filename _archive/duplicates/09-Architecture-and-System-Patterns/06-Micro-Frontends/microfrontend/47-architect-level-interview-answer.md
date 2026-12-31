# Architect-Level Interview Answer

> For Micro Frontends, I prefer event-driven state sharing using a browser-based event bus built on `CustomEvent`. This keeps applications loosely coupled, framework agnostic, and independently deployable. For production monitoring, I use a layered observability approach: Sentry for runtime errors, New Relic or Datadog for real-user performance monitoring, Prometheus and Grafana for metrics and dashboards, ELK for centralised logging, and custom performance marks to measure MFE rendering times. I also monitor Module Federation dependencies and remote availability to quickly detect version conflicts or failed remote loads.

