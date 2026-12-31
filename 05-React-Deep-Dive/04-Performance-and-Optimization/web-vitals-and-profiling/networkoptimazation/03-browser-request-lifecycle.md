# Browser Request Lifecycle

```text
User enters URL
        │
        ▼
DNS Lookup
        ▼
TCP Handshake
        ▼
SSL/TLS
        ▼
Request Sent
        ▼
TTFB
        ▼
Content Download
        ▼
Browser Process
```

Every HTTP request incurs networking overhead beyond simply downloading the file. [\[dev.to\]](https://dev.to/woai3c/24-front-end-performance-optimization-tips-4a6c)

***

