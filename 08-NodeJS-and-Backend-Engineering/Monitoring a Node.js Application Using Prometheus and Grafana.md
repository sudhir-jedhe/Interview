# **Monitoring a Node.js Application Using Prometheus and Grafana**

This is an important topic for senior Node.js and backend interviews because it covers **application observability, infrastructure monitoring, metrics collection, dashboards, and production troubleshooting**.

The article demonstrates container monitoring using Docker, cAdvisor, Prometheus, and Grafana.

However, there are a few technical corrections worth understanding before implementing it:

- cAdvisor collects container resource metrics, not application logs.
- Redis is not required for the basic Prometheus + Grafana + cAdvisor setup.
- Prometheus stores time-series metrics; it is not primarily a log-management system.
- Grafana visualizes metrics; it does not collect them directly.
- For Node.js application metrics, expose a `/metrics` endpoint using a Prometheus client library.

Let's build the complete architecture.

## **1. Understand the monitoring architecture**

**Node.js application**

Express API • HTTP requests • Runtime metrics

Container resource metrics

**cAdvisor**

CPU • Memory • Network • Container statistics

Prometheus scrapes metrics

**Prometheus**

Time-series metrics storage • PromQL

**Grafana**

Dashboards • Graphs • Alerts

There are actually two different types of monitoring:

| Monitoring                | Tool                      | What it measures          |
| ------------------------- | ------------------------- | ------------------------- |
| Infrastructure monitoring | cAdvisor                  | Container CPU and memory  |
| Application monitoring    | Node.js Prometheus client | Requests, latency, errors |
| Metrics storage           | Prometheus                | Time-series metrics       |
| Visualization             | Grafana                   | Dashboards and alerts     |
| Log management            | Loki / Elasticsearch      | Application logs          |

**Important:** Metrics tell you what is happening. Logs help explain why it happened. Distributed traces help identify where a request spent its time across services.

## **2. What is Prometheus?**

Prometheus is an open-source monitoring and alerting system.

It collects metrics from applications and infrastructure at regular intervals.

Example metrics:

```plaintext
http_requests_total 1500

process_resident_memory_bytes 104857600

nodejs_eventloop_lag_seconds 0.025

http_request_duration_seconds 0.125
```

Prometheus uses a pull-based model by default.

```plaintext
Prometheus
    |
    | GET /metrics
    |
Node.js application
```

For example, Prometheus may scrape the Node.js application's metrics endpoint every 15 seconds.

## **3. What is cAdvisor?**

cAdvisor stands for Container Advisor.

It collects resource usage and performance information about running containers.

It can monitor:

- CPU usage.
- Memory usage.
- Network traffic.
- Filesystem usage.
- Container activity.

Example metric:

```promql
container_memory_usage_bytes
```

This returns memory usage in bytes for monitored containers.

Another example:

```promql
rate(container_cpu_usage_seconds_total[5m])
```

This calculates the average CPU usage rate over five minutes.

## **4. What is Grafana?**

Grafana is a visualization and observability platform.

It connects to data sources such as:

- Prometheus.
- Loki.
- Elasticsearch.
- PostgreSQL.
- InfluxDB.

Prometheus stores metrics; Grafana queries those metrics and displays dashboards.

## **5. Build a Node.js application that exposes Prometheus metrics**

This is the most important part for backend developers: instrument the application itself.

We'll use Express and a Prometheus client library.

### **Step 1: Create the Node.js application**

```bash
mkdir node-monitoring
cd node-monitoring

npm init -y
npm install express
npm install @prometheus-io/client
npm install -D typescript tsx @types/node @types/express
```

### **Step 2: Create the metrics module**

Create `src/metrics.ts`:

```typescript
import {
  Registry,
  Counter,
  Histogram,
  collectDefaultMetrics,
} from "@prometheus-io/client";

export const register = new Registry();

// Default Node.js metrics:
// memory, CPU, event loop, garbage collection, etc.
collectDefaultMetrics({
  register,
});

// Total HTTP requests
export const httpRequestsTotal = new Counter({
  name: "http_requests_total",
  help: "Total number of HTTP requests",
  labelNames: ["method", "route", "status_code"],
  registers: [register],
});

// HTTP request duration
export const httpRequestDuration = new Histogram({
  name: "http_request_duration_seconds",
  help: "HTTP request duration in seconds",
  labelNames: ["method", "route", "status_code"],
  buckets: [0.05, 0.1, 0.2, 0.3, 0.5, 1, 2, 5],
  registers: [register],
});
```

The four commonly used Prometheus metric types are:

| Metric    | Purpose                          | Example                 |
| --------- | -------------------------------- | ----------------------- |
| Counter   | Only increases                   | Total requests          |
| Gauge     | Goes up or down                  | Current active requests |
| Histogram | Counts observations in buckets   | Request duration        |
| Summary   | Calculates observation quantiles | Latency distribution    |

### **Step 3: Instrument Express requests**

Create `src/app.ts`:

```typescript
import express from "express";

import { register, httpRequestsTotal, httpRequestDuration } from "./metrics.js";

const app = express();

app.use(express.json());

// Request metrics middleware
app.use((req, res, next) => {
  const start = process.hrtime.bigint();

  res.on("finish", () => {
    const duration = Number(process.hrtime.bigint() - start) / 1e9;

    // Avoid high-cardinality labels:
    // use a normalized route, not req.originalUrl.
    const route = req.route?.path ?? req.path;

    const labels = {
      method: req.method,
      route,
      status_code: String(res.statusCode),
    };

    httpRequestsTotal.inc(labels);
    httpRequestDuration.observe(labels, duration);
  });

  next();
});

app.get("/", (_req, res) => {
  res.json({
    message: "Node.js monitoring demo",
  });
});

app.get("/api/users", (_req, res) => {
  res.json([
    { id: 1, name: "John" },
    { id: 2, name: "Jane" },
  ]);
});

// Prometheus scrapes this endpoint
app.get("/metrics", async (_req, res) => {
  res.set("Content-Type", register.contentType);

  res.end(await register.metrics());
});

export default app;
```

A production middleware should resolve route templates after routing, for example `/api/users/:id`, rather than recording individual IDs or arbitrary URL paths as labels. Also ensure metrics requests are excluded from application request metrics if you don't want monitoring traffic included.

### **Step 4: Start the server**

Create `src/server.ts`:

```typescript
import app from "./app.js";

const PORT = Number(process.env.PORT ?? 3000);

app.listen(PORT, () => {
  console.log(`Server running on ${PORT}`);
});
```

Run:

```bash
npx tsx src/server.ts
```

Open:

- `http://localhost:3000/`
- `http://localhost:3000/api/users`
- `http://localhost:3000/metrics`

The metrics endpoint returns Prometheus-formatted text, including your custom request metrics and default Node.js runtime metrics. Prometheus clients expose metrics through an HTTP endpoint for periodic scraping.&#x20;

[image](https://www.google.com/s2/favicons?domain=https://grafana.com&sz=32)

Grafana documentation+1

## **6. Configure Prometheus**

Create `prometheus.yml`:

```yaml
global:
  scrape_interval: 15s
  evaluation_interval: 15s

scrape_configs:
  - job_name: prometheus
    static_configs:
      - targets: ["prometheus:9090"]

  - job_name: node-app
    metrics_path: /metrics
    static_configs:
      - targets: ["node-app:3000"]

  - job_name: cadvisor
    static_configs:
      - targets: ["cadvisor:8080"]
```

**Understand&#x20;**`targets`**:**

- `node-app:3000` is the Docker Compose service name and port.
- `cadvisor:8080` is the cAdvisor service name and port.
- These names resolve inside the shared Docker network.
- `localhost` inside the Prometheus container means the Prometheus container itself, not your Node.js container.

Prometheus periodically scrapes the configured targets.&#x20;

[image](https://www.google.com/s2/favicons?domain=https://prometheus.io&sz=32)

Prometheus+1

## **7. Run the monitoring stack with Docker Compose**

The article describes separate containers. Docker Compose makes the setup easier to reproduce.

Create this structure:

```plaintext
node-monitoring/
├── src/
│   ├── app.ts
│   ├── metrics.ts
│   └── server.ts
├── Dockerfile
├── docker-compose.yml
├── prometheus.yml
└── package.json
```

Create `Dockerfile`:

```dockerfile
FROM node:22-alpine

WORKDIR /app

COPY package*.json ./

RUN npm install

COPY . .

EXPOSE 3000

CMD ["npx", "tsx", "src/server.ts"]
```

For a production deployment, compile TypeScript in a build stage and run the compiled JavaScript in a smaller runtime image. Pin dependencies with a lockfile and use `npm ci`.

Create `docker-compose.yml`:

```yaml
services:
  node-app:
    build: .
    container_name: node-app
    ports:
      - "3000:3000"
    networks:
      - monitoring

  prometheus:
    image: prom/prometheus
    container_name: prometheus
    ports:
      - "9090:9090"
    volumes:
      - ./prometheus.yml:/etc/prometheus/prometheus.yml:ro
      - prometheus_data:/prometheus
    command:
      - "--config.file=/etc/prometheus/prometheus.yml"
    networks:
      - monitoring

  cadvisor:
    image: gcr.io/cadvisor/cadvisor:latest
    container_name: cadvisor
    ports:
      - "8080:8080"
    volumes:
      - /:/rootfs:ro
      - /var/run:/var/run:ro
      - /sys:/sys:ro
      - /var/lib/docker:/var/lib/docker:ro
      - /dev/disk:/dev/disk:ro
    networks:
      - monitoring

  grafana:
    image: grafana/grafana
    container_name: grafana
    ports:
      - "3001:3000"
    volumes:
      - grafana_data:/var/lib/grafana
    networks:
      - monitoring

networks:
  monitoring:

volumes:
  prometheus_data:
  grafana_data:
```

Note: cAdvisor needs access to host/container runtime information. Its permissions and volume mounts are platform-dependent. The example is for a Linux Docker host; review the security implications before deploying it.

Start all containers:

```bash
docker compose up -d --build
```

Check running containers:

```bash
docker compose ps
```

Check logs:

```bash
docker compose logs -f node-app
docker compose logs -f prometheus
```

Expected result

&#x20;Four services should be running: Node.js, Prometheus, cAdvisor, and Grafana.

The official Prometheus cAdvisor guide demonstrates the same basic cAdvisor-to-Prometheus scrape pattern.&#x20;

[image](https://www.google.com/s2/favicons?domain=https://prometheus.io&sz=32)

Prometheus

## **8. Connect Grafana to Prometheus**

Open Grafana:

[http://localhost:3001](http://localhost:3001?utm_source=chatgpt.com)

In the Grafana interface:

1. Open **Connections → Data sources**.
2. Select **Add data source**.
3. Choose **Prometheus**.
4. Enter the Prometheus URL:

```plaintext
http://prometheus:9090
```

5\. Click **Save & test**.

[Monitoring Spring Boot Apps with Micrometer, Prometheus, and Grafana](https://images.openai.com/static-rsc-4/AOfEhqhEk7ijgPv6qGOHCIeWT1vvS9j-fBGGpwxzU-WA53nnszR30F2EllOFMXa8-PhE_ZoDjgzpnkLcmFQLDLsk9fMCHo--9gAClkeMxsCscguy4GALiY65ceZvgYGEPVcSh6BWGd9SA25gzvamYpD50ivgBNed9Ek7MVkZPFc?purpose=inline)

[stackabuse.com](https://stackabuse.com/monitoring-spring-boot-apps-with-micrometer-prometheus-and-grafana/?utm_source=chatgpt.com)

**Important Docker networking detail:** Because Grafana and Prometheus are separate containers, use `http://prometheus:9090`, not `http://localhost:9090`. The service name is resolved through the Docker network.

Grafana has built-in Prometheus data-source support.&#x20;

[image](https://www.google.com/s2/favicons?domain=https://grafana.com&sz=32)

Grafana documentation+1

## **9. Understand PromQL queries**

PromQL is Prometheus Query Language. You use it to retrieve, filter, and calculate metrics.

Here are useful queries for your Node.js application.

### **A. Total HTTP requests**

```promql
http_requests_total
```

### **B. Requests per second**

```promql
rate(http_requests_total[5m])
```

This calculates the average per-second increase over the last five minutes.

### **C. HTTP error rate**

```promql
sum(rate(http_requests_total{status_code=~"5.."}[5m]))
/
sum(rate(http_requests_total[5m]))
* 100
```

This calculates the percentage of HTTP 5xx responses.

### **D. Average API response time**

```promql
sum(rate(http_request_duration_seconds_sum[5m]))
/
sum(rate(http_request_duration_seconds_count[5m]))
```

### **E. 95th percentile API latency**

```promql
histogram_quantile(
  0.95,
  sum by (le) (
    rate(http_request_duration_seconds_bucket[5m])
  )
)
```

This estimates the latency below which 95% of observed requests completed.

### **F. Node.js memory usage**

```promql
process_resident_memory_bytes
```

### **G. Event loop lag**

The exact metric name depends on the client library version and configuration. Inspect `/metrics` first, then query the exported event-loop metric.

### **H. Container CPU usage**

```promql
sum by (name) (
  rate(container_cpu_usage_seconds_total[5m])
)
```

### **I. Container memory usage**

```promql
container_memory_usage_bytes
```

### **J. Prometheus target health**

```promql
up
```

**Example PromQL interpretation**

# **125**

Illustrative requests per second

```promql
sum(rate(http_requests_total[5m]))
```

# **0.18 s**

Illustrative average response time

```promql
sum(rate(http_request_duration_seconds_sum[5m]))
/
sum(rate(http_request_duration_seconds_count[5m]))
```

These are example values, not measurements from your application.

## **10. Create a Grafana dashboard**

Create a dashboard with the following panels.

## **Node.js application monitoring**

**Request rate**

# **Requests/s**

HTTP traffic

**P95 latency**

# **Seconds**

Slow request detection

**Error rate**

# **%**

HTTP 5xx responses

**Memory usage**

# **Bytes**

Node.js process

**Additional panels**

- Container CPU usage
- Container memory usage
- Event loop lag
- Garbage collection activity
- Active HTTP requests
- API latency by route
- Prometheus scrape health

A good dashboard should answer specific operational questions rather than simply display every available metric. Grafana recommends organizing dashboards around meaningful monitoring goals.&#x20;

[image](https://www.google.com/s2/favicons?domain=https://grafana.com&sz=32)

Grafana documentation

## **11. Add alerts for production monitoring**

A dashboard is useful, but you also want to know when something goes wrong without continuously watching it.

Example alert conditions:

| Condition               | Example threshold                  |
| ----------------------- | ---------------------------------- |
| Application unavailable | `up == 0`                          |
| High HTTP 5xx rate      | Above 5%                           |
| High P95 latency        | Above 1 second                     |
| High memory usage       | Above an appropriate service limit |
| High CPU usage          | Above 85% for a sustained period   |

Example Prometheus alert rules:

Create `alerts.yml`:

```yaml
groups:
  - name: nodejs-alerts
    rules:
      - alert: NodeApplicationDown
        expr: up{job="node-app"} == 0
        for: 1m
        labels:
          severity: critical
        annotations:
          summary: Node.js application is unavailable

      - alert: HighErrorRate
        expr: |
          (
            sum(rate(http_requests_total{status_code=~"5.."}[5m]))
            /
            clamp_min(sum(rate(http_requests_total[5m])), 0.001)
          ) > 0.05
        for: 5m
        labels:
          severity: warning
        annotations:
          summary: HTTP 5xx error rate is above 5%
```

Add the alert file to Prometheus:

```yaml
rule_files:
  - /etc/prometheus/alerts.yml
```

And mount it in Docker Compose:

```yaml
volumes:
  - ./prometheus.yml:/etc/prometheus/prometheus.yml:ro
  - ./alerts.yml:/etc/prometheus/alerts.yml:ro
```

You can also create Grafana-managed alert rules from the Grafana UI. Configure notification delivery separately.&#x20;

[image](https://www.google.com/s2/favicons?domain=https://grafana.com&sz=32)

Grafana documentation

## **12. What about Redis and application logs?**

The original article mentions Redis as a container in the setup. This needs clarification.

| Component                | Actual responsibility         |
| ------------------------ | ----------------------------- |
| cAdvisor                 | Container resource metrics    |
| Redis                    | In-memory data store          |
| Prometheus               | Time-series metrics storage   |
| Grafana                  | Metrics and log visualization |
| Loki                     | Log aggregation               |
| Promtail / Grafana Alloy | Log collection and forwarding |

Redis is not required for the basic monitoring architecture.

If you want to monitor application logs, consider Grafana Loki.

**Metrics and logs architecture**

**Metrics**

Prometheus

**Logs**

Loki

**Grafana**

Correlate metrics and logs in dashboards

Loki stores and indexes log data differently from Prometheus, which stores time-series metrics.&#x20;

[image](https://www.google.com/s2/favicons?domain=https://grafana.com&sz=32)

Grafana documentation+1

## **13. Production security considerations**

The original article suggests opening ports 9090 and 8080 in the cloud security group. Be careful with this approach.

These ports expose monitoring interfaces and infrastructure information.

For production:

- Don't expose cAdvisor publicly.
- Don't expose Prometheus publicly unless protected by an appropriate access layer.
- Put Grafana behind authentication and HTTPS.
- Restrict access using private networks, firewalls, or a VPN.
- Use persistent volumes for Prometheus and Grafana data.
- Pin container image versions instead of relying on `latest`.
- Avoid sensitive information in metric labels.
- Set retention and storage limits.
- Protect the `/metrics` endpoint from unauthorized access where appropriate.

Also avoid high-cardinality labels such as user IDs, email addresses, request IDs, and full URLs. They can create an enormous number of time series.

## **14. Senior Node.js interview questions**

These are the questions I would prepare after implementing this project.

1. What is the difference between monitoring and observability?
2. What is the difference between metrics, logs, and traces?
3. Why does Prometheus use a pull-based model?
4. What happens when a Prometheus target becomes unavailable?
5. What is a Prometheus exporter?
6. What is the difference between Counter, Gauge, Histogram, and Summary?
7. Why do we use `rate()` for counter metrics?
8. What is histogram quantile calculation?
9. How would you monitor Node.js event loop lag?
10. How do you identify a Node.js memory leak?
11. How do you monitor container CPU and memory?
12. What is the difference between Prometheus and Grafana?
13. Why is high metric cardinality a problem?
14. How do you design alerts without generating too many false positives?
15. How would you monitor a Node.js application running across multiple Docker containers?

## **15. Practical implementation checklist**

**Monitoring project progress**

# **0/16**

Create an Express Node.js application

Expose a /metrics endpoint

Collect default Node.js metrics

Add HTTP request counters

Add HTTP latency histogram

Build a Docker image

Run Node.js using Docker Compose

Configure Prometheus scraping

Add cAdvisor container monitoring

Connect Grafana to Prometheus

Build request-rate dashboard

Build P95 latency dashboard

Build error-rate dashboard

Create application-down alert

Add centralized application logging

Secure monitoring endpoints

## **Official documentation**

- [Prometheus getting started](https://prometheus.io/docs/prometheus/latest/getting_started/?utm_source=chatgpt.com)
- [Prometheus cAdvisor monitoring guide](https://prometheus.io/docs/guides/cadvisor/?utm_source=chatgpt.com)
- [Prometheus Node.js client](https://github.com/prometheus/client_js/blob/main/README.md?utm_source=chatgpt.com)
- [Grafana Prometheus data source](https://grafana.com/docs/grafana/latest/datasources/prometheus/?utm_source=chatgpt.com)
- [Grafana Loki](https://grafana.com/docs/grafana/latest/datasources/loki/?utm_source=chatgpt.com)

**Senior-level takeaway:** Don't just monitor whether your Node.js process is running. Monitor whether users are receiving successful responses, how long requests take, whether the event loop is blocked, whether memory is growing, and whether dependencies are healthy.

For a realistic interview project, the next step is to add Prometheus and Grafana monitoring to your Node.js restaurant API, including request metrics, MongoDB health, Redis metrics, background-job metrics, and production alerts.

# **Node.js Monitoring – 15 Senior-Level Interview Answers**

These answers connect Prometheus, Grafana, Docker, and Node.js to real production scenarios. I'll use JavaScript examples where implementation is useful.

## **1. What is the difference between monitoring and observability?**

**Monitoring** tells us whether a system is working correctly by tracking predefined metrics and alerts.

**Observability** helps us understand why a system behaves in a particular way by examining its internal state through telemetry.

| Monitoring                      | Observability                         |
| ------------------------------- | ------------------------------------- |
| Tracks known problems           | Helps investigate unknown problems    |
| Uses predefined dashboards      | Supports exploratory investigation    |
| Uses thresholds and alerts      | Correlates metrics, logs and traces   |
| Answers: Is the system healthy? | Answers: Why is the system unhealthy? |

**Example:**

Your Node.js API becomes slow.

Monitoring tells you:

- Average response time increased.
- CPU usage reached 90%.
- Error rate increased.

Observability helps you investigate:

- Which API endpoint is slow?
- Is MongoDB taking too long?
- Is the event loop blocked?
- Is a downstream service causing delays?

**Interview answer:** Monitoring detects problems; observability helps diagnose and understand them.

## **2. What is the difference between metrics, logs, and traces?**

These are the three commonly discussed telemetry signals.

**Metrics – What happened?**

Numeric measurements collected over time.

Example: 500 requests/sec, 80% CPU, 200ms latency.

**Logs – What happened in detail?**

Timestamped records of application events.

Example: MongoDB connection timeout.

**Traces – Where did the time go?**

Follow one request across multiple services.

Example: API → Auth → MongoDB → Payment service.

Example: A customer places an order.

```plaintext
POST /api/orders

Metric:
  Request duration = 850ms

Log:
  MongoDB query took 600ms

Trace:
  API Gateway       50ms
  Authentication    50ms
  Order Service    100ms
  MongoDB          600ms
  Other              50ms
```

**Senior-level point:** Include a trace ID in structured logs so you can connect log records with the corresponding distributed trace.

## **3. Why does Prometheus use a pull-based model?**

Prometheus normally pulls metrics from monitored targets at configured intervals.

```plaintext
Prometheus
    |
    | GET /metrics
    |
    v
Node.js application
```

Example configuration:

```yaml
scrape_configs:
  - job_name: node-app
    scrape_interval: 15s
    static_configs:
      - targets:
          - node-app:3000
```

### **Advantages**

1. Prometheus controls the collection interval.
2. Target availability can be measured.
3. Targets don't need to know where Prometheus is.
4. Service discovery can automatically discover targets.
5. Troubleshooting is straightforward because each target exposes an endpoint.

### **What about push-based metrics?**

For short-lived batch jobs, which may finish before Prometheus can scrape them, the Prometheus Pushgateway can be useful.

Important: Pushgateway is not a general replacement for scraping long-running services.

## **4. What happens when a Prometheus target becomes unavailable?**

Suppose your Node.js container stops responding.

Prometheus attempts to scrape:

```plaintext
GET http://node-app:3000/metrics
```

If the scrape fails, Prometheus records:

```promql
up{job="node-app"} == 0
```

The `up` metric indicates whether the latest scrape succeeded.

- `1` = scrape succeeded.
- `0` = scrape failed.

You can create an alert:

```yaml
groups:
  - name: application-alerts
    rules:
      - alert: NodeApplicationDown
        expr: up{job="node-app"} == 0
        for: 1m
        labels:
          severity: critical
```

**Important edge case:** If a target disappears from service discovery entirely, its old series may become stale rather than remaining continuously available as `up = 0`. Use target-discovery health and expected-instance monitoring as appropriate.

## **5. What is a Prometheus exporter?**

An exporter exposes metrics from a system in Prometheus format.

Some systems don't natively expose Prometheus metrics, so an exporter collects their information and provides a `/metrics` endpoint.

Examples:

| Exporter          | Monitors                       |
| ----------------- | ------------------------------ |
| Node Exporter     | Linux server metrics           |
| cAdvisor          | Docker container metrics       |
| Redis Exporter    | Redis metrics                  |
| MongoDB Exporter  | MongoDB metrics                |
| Blackbox Exporter | HTTP, TCP, DNS and ICMP probes |

Example architecture:

```plaintext
Redis
  |
  v
Redis Exporter
  |
  | /metrics
  v
Prometheus
```

A Node.js application can also expose its own `/metrics` endpoint directly using a Prometheus client library. It doesn't need a separate exporter.

## **6. Difference between Counter, Gauge, Histogram, and Summary**

This is one of the most frequently asked Prometheus interview questions.

| Type      | Meaning                                 | Example                       |
| --------- | --------------------------------------- | ----------------------------- |
| Counter   | Only increases, except reset on restart | Total requests                |
| Gauge     | Can increase or decrease                | Active connections            |
| Histogram | Counts observations in buckets          | API duration                  |
| Summary   | Calculates observation quantiles        | Request duration distribution |

### **Counter example**

```javascript
import { Counter } from "prom-client";

const requests = new Counter({
  name: "http_requests_total",
  help: "Total HTTP requests",
});

requests.inc();
```

### **Gauge example**

```javascript
import { Gauge } from "prom-client";

const activeRequests = new Gauge({
  name: "active_requests",
  help: "Currently active requests",
});

activeRequests.inc();
activeRequests.dec();
```

### **Histogram example**

```javascript
import { Histogram } from "prom-client";

const duration = new Histogram({
  name: "http_request_duration_seconds",
  help: "HTTP request duration",
  buckets: [0.1, 0.2, 0.5, 1, 2],
});

const end = duration.startTimer();

// Your API work happens here

end();
```

### **Summary example**

```javascript
import { Summary } from "prom-client";

const responseTime = new Summary({
  name: "response_time_seconds",
  help: "Response time distribution",
  percentiles: [0.5, 0.9, 0.95, 0.99],
});

responseTime.observe(0.25);
```

**Senior-level difference:**

- Histograms can be aggregated across multiple application instances using PromQL.
- Summary quantiles are generally calculated inside individual processes and cannot be accurately aggregated across instances.

For distributed Node.js applications, histograms are usually the preferred choice for latency percentiles.

## **7. Why do we use&#x20;**`rate()`**&#x20;for counter metrics?**

A Counter only increases during normal operation. It may reset when the application restarts.

For example:

```plaintext
Time       Total requests
10:00      100
10:01      200
10:02      350
10:03      500
```

We usually don't want just the total number of requests. We want the request rate.

PromQL:

```promql
rate(http_requests_total[5m])
```

This calculates the average per-second increase over a five-minute range and accounts for counter resets.

Other useful functions:

```promql
# Average requests per second
rate(http_requests_total[5m])

# Total increase over the last hour
increase(http_requests_total[1h])

# Instantaneous rate estimate
irate(http_requests_total[5m])
```

**When should you use them?**

- `rate()` – dashboards and alerts showing a smoothed rate.
- `increase()` – total increase over a period.
- `irate()` – short-term rate changes, often useful for troubleshooting.

For counters, apply `rate()` before aggregating:

```promql
sum by (route) (
  rate(http_requests_total[5m])
)
```

This allows Prometheus to account for individual counter resets before combining the series.

## **8. What is histogram quantile calculation?**

A histogram records observations in buckets.

Suppose API response times are:

```plaintext
0.05 seconds
0.10 seconds
0.20 seconds
0.30 seconds
0.80 seconds
1.20 seconds
```

A histogram might use these buckets:

```plaintext
<= 0.1 seconds    2 requests
<= 0.2 seconds    3 requests
<= 0.5 seconds    4 requests
<= 1.0 seconds    5 requests
+Inf              6 requests
```

The buckets are cumulative.

### **What is P95?**

P95 means the 95th percentile: approximately 95% of observed requests completed within that duration.

Use:

```promql
histogram_quantile(
  0.95,
  sum by (le) (
    rate(http_request_duration_seconds_bucket[5m])
  )
)
```

How it works:

1. Collect histogram bucket counters.
2. Calculate the rate of observations in each bucket.
3. Aggregate buckets across application instances.
4. Estimate the requested percentile using the bucket distribution.

**Important:** Histogram quantiles are estimates, not exact measurements. Bucket selection affects accuracy.

For an API dashboard, useful percentiles include:

- P50 – typical latency.
- P90 – slower requests.
- P95 – important performance indicator.
- P99 – tail latency.

Averages alone can hide slow requests.

## **9. How would you monitor Node.js event loop lag?**

Node.js JavaScript generally executes on a single main event loop thread per process.

If synchronous work blocks the event loop, incoming callbacks and timers may be delayed.

Example of blocking code:

```javascript
app.get("/blocking", (req, res) => {
  const start = Date.now();

  while (Date.now() - start < 3000) {
    // Blocks the event loop
  }

  res.send("Completed");
});
```

During those three seconds, the event loop cannot process other JavaScript callbacks on that thread.

### **Monitor event loop lag using Node.js**

Node provides `monitorEventLoopDelay()` through `node:perf_hooks`.

```javascript
import { monitorEventLoopDelay } from "node:perf_hooks";
import { Gauge } from "prom-client";

const eventLoopDelay = monitorEventLoopDelay({
  resolution: 20,
});

eventLoopDelay.enable();

const eventLoopP99 = new Gauge({
  name: "nodejs_event_loop_delay_p99_seconds",
  help: "99th percentile event loop delay",
});

const eventLoopMean = new Gauge({
  name: "nodejs_event_loop_delay_mean_seconds",
  help: "Mean event loop delay",
});

setInterval(() => {
  eventLoopP99.set(eventLoopDelay.percentile(99) / 1e9);
  eventLoopMean.set(eventLoopDelay.mean / 1e9);

  eventLoopDelay.reset();
}, 5000).unref();
```

### **What can cause high event loop lag?**

- Synchronous file operations.
- Large JSON serialization.
- CPU-intensive calculations.
- Complex regular expressions.
- Large array processing.
- Synchronous cryptographic operations.

### **How do you fix it?**

| Problem                  | Solution                      |
| ------------------------ | ----------------------------- |
| CPU-heavy computation    | Worker Threads                |
| Large file operations    | Streaming APIs                |
| Blocking filesystem APIs | Async filesystem APIs         |
| Huge JSON processing     | Pagination / streaming        |
| Long-running loops       | Break work into smaller tasks |

**Senior-level point:** Don't confuse event loop lag with event loop utilization. Lag measures scheduling delay; utilization estimates how busy the event loop is.

## **10. How do you identify a Node.js memory leak?**

A memory leak occurs when memory remains retained even though the application no longer needs it.

For example:

```javascript
const cache = [];

app.get("/users", async (req, res) => {
  const users = await getUsersFromDatabase();

  // Keeps retaining data indefinitely.
  cache.push(...users);

  res.json(users);
});
```

Every request may increase retained memory.

### **Step 1: Monitor process memory**

```javascript
setInterval(() => {
  const memory = process.memoryUsage();

  console.log({
    rss: memory.rss,
    heapUsed: memory.heapUsed,
    heapTotal: memory.heapTotal,
    external: memory.external,
    arrayBuffers: memory.arrayBuffers,
  });
}, 10000).unref();
```

Important fields:

| Property       | Meaning                                         |
| -------------- | ----------------------------------------------- |
| `rss`          | Total resident memory                           |
| `heapUsed`     | Used V8 JavaScript heap                         |
| `heapTotal`    | Allocated V8 heap                               |
| `external`     | Memory associated with native objects           |
| `arrayBuffers` | Memory used by ArrayBuffers and related buffers |

### **Step 2: Monitor trends**

A concerning pattern:

Illustrative example of heap usage gradually growing across repeated observations.

65 MB130 MB195 MB260 MB325 MB10:0010:1010:2010:3010:40

Memory rising alone doesn't prove a leak. Garbage collection, workload and cache behavior matter.

Investigate whether heap usage continues to rise after comparable workloads and garbage collection cycles.

### **Step 3: Take heap snapshots**

Use Chrome DevTools or Node's inspector:

```bash
node --inspect src/server.js
```

Then:

1. Open Chrome DevTools.
2. Open the Memory tab.
3. Take a heap snapshot.
4. Repeat the same workload.
5. Take another snapshot.
6. Compare retained objects and retaining paths.

Look for:

- Growing arrays and Maps.
- Detached DOM nodes in browser-side applications.
- Unremoved event listeners.
- Unclosed timers.
- Unbounded caches.
- Retained closures.
- Unclosed database connections or streams.

### **Step 4: Fix and validate**

For example, remove event listeners and clear timers when no longer needed.

```javascript
const timer = setInterval(runJob, 5000);

function shutdown() {
  clearInterval(timer);
}
```

**Interview answer:** I monitor memory trends, reproduce the workload, compare heap snapshots, inspect retaining paths, identify the object holding references, fix its lifecycle, and verify memory stabilizes under the same workload.

## **11. How do you monitor container CPU and memory?**

Use cAdvisor to collect container-level resource metrics.

Example CPU query:

```promql
rate(container_cpu_usage_seconds_total[5m])
```

Example memory query:

```promql
container_memory_usage_bytes
```

Example network traffic:

```promql
rate(container_network_receive_bytes_total[5m])
```

Example network transmission:

```promql
rate(container_network_transmit_bytes_total[5m])
```

### **Container CPU vs Node.js CPU**

These measure different things:

- Container CPU: CPU consumption of the container.
- Node.js process CPU: CPU consumption of the Node.js process.
- Event loop lag: Delay in scheduling event-loop work.

You should monitor all three where appropriate.

### **Production troubleshooting example**

Suppose:

```plaintext
Container CPU usage: 95%
Node.js event loop lag: High
API latency: 2 seconds
```

Possible cause: CPU-intensive JavaScript is blocking the event loop.

But suppose:

```plaintext
Container CPU usage: 20%
API latency: 2 seconds
MongoDB query duration: 1.8 seconds
```

Possible cause: database latency rather than CPU saturation.

This is why correlating application and infrastructure metrics is important.

## **12. What is the difference between Prometheus and Grafana?**

| Prometheus                  | Grafana                                  |
| --------------------------- | ---------------------------------------- |
| Collects and stores metrics | Visualizes metrics                       |
| Scrapes targets             | Queries data sources                     |
| Uses PromQL                 | Uses dashboards and panels               |
| Evaluates alert rules       | Provides dashboard and alerting features |
| Stores time-series data     | Can visualize multiple data sources      |

Example:

```plaintext
Node.js /metrics
       |
       v
  Prometheus
       |
       | PromQL
       v
    Grafana
       |
       v
  Dashboard
```

**Interview answer:** Prometheus is primarily the metrics collection and time-series database system. Grafana is the visualization and observability platform that queries Prometheus and other data sources.

## **13. Why is high metric cardinality a problem?**

Cardinality refers to the number of unique time series.

Consider:

```plaintext
http_requests_total{
  method="GET",
  route="/users",
  status="200"
}
```

This is reasonable.

But imagine adding a unique user ID:

```plaintext
http_requests_total{
  user_id="12345"
}
```

If your application has 100,000 users, the number of unique time series can grow dramatically.

### **Why is this a problem?**

- Increased Prometheus memory consumption.
- More disk storage.
- Higher query costs.
- Slower dashboards.
- Increased ingestion overhead.

### **Bad metric labels**

```javascript
labelNames: ["user_id", "email", "request_id", "full_url"];
```

### **Better metric labels**

```javascript
labelNames: ["method", "route", "status_code"];
```

Use normalized route templates:

```plaintext
/users/:id
/orders/:orderId
/products/:productId
```

Instead of individual request URLs:

```plaintext
/users/123
/users/456
/users/789
```

**Senior-level point:** User IDs, request IDs and trace IDs belong in logs or traces, not ordinary Prometheus metric labels.

## **14. How do you design alerts without generating too many false positives?**

A poorly designed alert system creates alert fatigue.

For example, triggering an alert whenever CPU reaches 80% for one second can produce unnecessary notifications.

### **Better alert design**

Consider:

1. Alert on user impact, not just resource usage.
2. Use a sustained threshold with a `for` duration.
3. Use service-level objectives.
4. Add appropriate severity levels.
5. Avoid duplicate notifications.
6. Configure alert grouping and inhibition.
7. Test alert rules.

### **Example: High error rate**

```yaml
groups:
  - name: nodejs
    rules:
      - alert: HighErrorRate
        expr: |
          (
            sum(rate(http_requests_total{status_code=~"5.."}[5m]))
            /
            clamp_min(sum(rate(http_requests_total[5m])), 0.001)
          ) > 0.05
        for: 5m
        labels:
          severity: warning
        annotations:
          summary: HTTP error rate exceeds 5%
```

### **Example: High latency**

```yaml
- alert: HighP95Latency
  expr: |
    histogram_quantile(
      0.95,
      sum by (le) (
        rate(http_request_duration_seconds_bucket[5m])
      )
    ) > 1
  for: 5m
  labels:
    severity: warning
```

### **Severity classification**

| Severity      | Example                        | Response                |
| ------------- | ------------------------------ | ----------------------- |
| Critical      | Production service unavailable | Immediate investigation |
| Warning       | Sustained latency increase     | Investigate             |
| Informational | Resource usage trending upward | Review                  |

A good alert should answer:

- What is broken?
- Which service is affected?
- How severe is the impact?
- What should the on-call engineer investigate?

**Senior-level point:** Alert on actionable symptoms and user-facing SLO violations. Use CPU, memory and other resource thresholds as supporting signals.

## **15. How would you monitor a Node.js application running across multiple Docker containers?**

Imagine an e-commerce application with multiple services:

```plaintext
                    Load Balancer
                          |
             +------------+------------+
             |            |            |
          Node API 1   Node API 2   Node API 3
             |            |            |
             +------------+------------+
                          |
                    MongoDB Cluster
                          |
                     Redis Cache
```

You need to monitor each application instance and its dependencies.

### **Step 1: Give every instance identifiable labels**

Example Prometheus configuration:

```yaml
scrape_configs:
  - job_name: node-api
    scrape_interval: 15s
    static_configs:
      - targets:
          - node-api-1:3000
        labels:
          environment: production
          instance_name: api-1

      - targets:
          - node-api-2:3000
        labels:
          environment: production
          instance_name: api-2

      - targets:
          - node-api-3:3000
        labels:
          environment: production
          instance_name: api-3
```

For dynamically scaled deployments, use service discovery rather than maintaining a static target list.

### **Step 2: Monitor individual instances**

```promql
up{job="node-api"}
```

```promql
rate(http_requests_total[5m])
```

```promql
process_resident_memory_bytes
```

### **Step 3: Monitor the entire service**

Total request rate:

```promql
sum(
  rate(http_requests_total[5m])
)
```

Request rate by instance:

```promql
sum by (instance) (
  rate(http_requests_total[5m])
)
```

Error rate across instances:

```promql
sum(rate(http_requests_total{status_code=~"5.."}[5m]))
/
sum(rate(http_requests_total[5m]))
```

### **Step 4: Monitor dependencies**

| Component          | What to monitor                                |
| ------------------ | ---------------------------------------------- |
| Node.js            | CPU, memory, event loop lag                    |
| MongoDB            | Connections, query latency, replication health |
| Redis              | Memory, commands/sec, evictions                |
| Docker             | Container CPU and memory                       |
| Load balancer      | Traffic, errors, unhealthy backends            |
| Background workers | Queue depth, processing duration, failures     |

### **Step 5: Add distributed tracing**

Use OpenTelemetry to instrument requests across services.

Example:

```plaintext
Customer
   |
   v
API Gateway
   |
   v
Order Service
   |
   +------> MongoDB
   |
   +------> Redis
   |
   v
Payment Service
   |
   v
Response
```

A trace helps identify which service or database operation caused a slow request.

### **Step 6: Handle application restarts and deployments**

For multiple instances, also monitor:

- Instance count.
- Container restart count.
- Deployment version.
- Failed health checks.
- Traffic distribution.
- Availability during rolling deployments.

**Senior-level interview answer:**

"I would instrument each Node.js service with Prometheus metrics, use service discovery to find dynamically created instances, collect container metrics through cAdvisor, monitor dependencies using exporters, centralize logs using Loki, and use OpenTelemetry distributed tracing. Grafana would provide dashboards and alerting. I would also monitor SLOs across the entire service rather than relying only on individual container health."

# **Practical implementation checklist**

Let's turn these 15 questions into one complete hands-on project.

**Project completion**

# **0/29**

0% completed

**1. Node.js application instrumentation**

Create Express application

Expose /metrics endpoint

Collect default Node.js metrics

Add HTTP request Counter

Add request duration Histogram

Track active requests using Gauge

Measure event loop lag

Monitor process memory

**2. Docker and Prometheus**

Create Dockerfile

Create Docker Compose configuration

Run multiple Node.js containers

Configure Prometheus scraping

Add cAdvisor

Monitor container CPU and memory

Verify target health using up

**3. Grafana dashboards**

Connect Prometheus data source

Build request-rate dashboard

Build P95 latency dashboard

Build HTTP error-rate dashboard

Build memory and CPU dashboards

Build event-loop-lag dashboard

**4. Production observability**

Configure actionable alerts

Add structured application logs

Connect logs with trace IDs

Add OpenTelemetry tracing

Monitor MongoDB and Redis

Test container restart and recovery

Test high latency and service failures

Review metric cardinality and retention

Reset checklist

## **Important correction to the earlier implementation**

For the Node.js examples, use the established npm package `prom-client`:

```bash
npm install prom-client
```

Import it like this:

```javascript
import {
  Registry,
  Counter,
  Gauge,
  Histogram,
  collectDefaultMetrics,
} from "prom-client";
```

This is the package used in the examples above.

## **What you should be able to explain in a senior interview**

You should be comfortable explaining this complete flow:

```plaintext
Node.js Application
       |
       | Metrics: /metrics
       v
   Prometheus
       |
       | PromQL
       v
     Grafana
       |
       +---- Dashboards
       |
       +---- Alerts

Node.js Application
       |
       +---- Structured Logs ---> Loki
       |
       +---- Traces ------------> OpenTelemetry Collector
```

The distinction to remember:

- **Prometheus:** metrics collection and storage.
- **Grafana:** visualization and alerting.
- **Loki:** log aggregation.
- **OpenTelemetry:** instrumentation and telemetry collection/export.
- **cAdvisor:** container resource monitoring.

This is a solid foundation for explaining production observability in a Node.js microservices architecture.
