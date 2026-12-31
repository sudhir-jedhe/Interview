# **CDN (Content Delivery Network) – Senior React / Node.js Interview Notes**

A **CDN is a geographically distributed network of edge servers that caches and delivers content closer to users**, reducing latency, origin-server load, and bandwidth consumption.

For a React application, a CDN is particularly useful for delivering JavaScript bundles, CSS, images, fonts, videos, and static HTML.

## **1. How does a CDN work?**

[A Detailed Guide to Content Delivery Networks](https://images.openai.com/static-rsc-4/aoRr1Pl2njvinvp0naSoPvVrByTD7IFX-6IU9skbDracEHzZ1b3f7MJmTyBI5ijXXh_ZzR-bFksqhQKVyYFHJDaurPDqDFmkwO_i7pFPKHEmmVuK1o0CaEoHGrrqJ4SPoUqYUYpN-McIFt_QZV9zT4aHK7CxjVhvd1gFz-ZPfYc?purpose=inline)

[blog.bytebytego.com](https://blog.bytebytego.com/p/a-detailed-guide-to-content-delivery?utm_source=chatgpt.com)

There are two main scenarios:

**Scenario A: Cache hit**

1. User requests `app.js`.
2. Request reaches a nearby CDN edge server.
3. Edge server already has the cached file.
4. CDN returns the file directly.
5. Origin server is not contacted.

**Scenario B: Cache miss**

1. User requests `app.js`.
2. CDN checks its cache.
3. File is not available.
4. CDN fetches it from the origin server.
5. CDN caches the response according to its caching policy.
6. CDN returns the response to the user.

## **2. CDN vs Web Hosting**

| CDN                         | Web Hosting                          |
| --------------------------- | ------------------------------------ |
| Distributes cached content  | Stores original content              |
| Geographically distributed  | Usually centralized or region-based  |
| Reduces latency             | Runs application and origin services |
| Reduces origin bandwidth    | Handles origin requests              |
| Can provide DDoS protection | Hosts application infrastructure     |

A CDN complements web hosting; it does not automatically replace it.

## **3. CDN architecture with React and Node.js**

[How I Deployed a MERN App on AWS (EC2, S3, CloudFront, CloudWatch) — and How AWS Certification Helped Me | by Akshaybm | Medium](https://images.openai.com/static-rsc-4/c5hbNk1OGDIvCqCGawoXfcLlpVrXIPQpOTq5Ia-DCUSMjj4iiyw4IS6glZ8Ri_7MKEROp_j79U8OtkRbQxrMQGFlHpIbPz8UalW_PwDGSJ4l8_s-K69A5GJ1uBEIH3m9AAVCOQ4YfFXUgM9MEC1JMWYUO43vF6O5Ql48pz0lLDw?purpose=inline)

[medium.com](https://medium.com/%40akshaybm0608/how-i-deployed-a-mern-app-on-aws-ec2-s3-cloudfront-cloudwatch-and-how-aws-certification-542e91f1e9b7?utm_source=chatgpt.com)

For example:

```plaintext
                 Browser
                    |
                    v
                CloudFront
                    |
          +---------+---------+
          |                   |
          v                   v
      React SPA           API requests
          |                   |
          v                   v
       S3 Bucket          ALB / API Gateway
                              |
                              v
                         Node.js API
                              |
                              v
                         PostgreSQL
```

- React static assets: CloudFront + S3.
- API requests: CloudFront can route `/api/*` to the backend origin.
- Dynamic API responses: usually not cached unless a carefully designed policy allows it.
- Images and documents: CDN delivery depends on privacy and authorization requirements.

For a wealth-management application, never publicly cache private customer documents or account-specific responses.

## **4. Cache-Control headers**

Caching behavior is controlled through HTTP response headers.

### **Static assets**

```http
Cache-Control: public, max-age=31536000, immutable
```

Suitable for versioned files:

```plaintext
/assets/app.a83fd2.js
/assets/styles.92ab11.css
```

When content changes, the build generates a new filename.

### **HTML**

```http
Cache-Control: no-cache
```

The browser may store the response but must revalidate before reusing it.

### **Sensitive API response**

```http
Cache-Control: no-store
```

Useful for sensitive financial information, where storing the response in browser or intermediary caches is undesirable.

## **5. CDN caching strategies**

| Strategy               | Description                                        |
| ---------------------- | -------------------------------------------------- |
| Cache-first            | Serve cached content if available                  |
| Cache-aside            | Fetch from origin on cache miss                    |
| TTL-based              | Cache until expiration                             |
| Cache invalidation     | Explicitly remove or refresh cached content        |
| Stale-while-revalidate | Serve stale content while refreshing in background |

## **6. Important interview questions**

**Q1. What happens if CDN serves outdated JavaScript?**

Use content-hashed filenames, appropriate cache headers, and HTML revalidation. Invalidate CDN cache when necessary.

**Q2. What is a cache hit ratio?**

\\[ Hit\ Ratio = \frac{Cache\ Hits}{Total\ Requests} \times 100 \\]

Higher cache hit ratios generally reduce origin requests.

**Q3. Can CDN cache dynamic content?**

Yes. It can cache API responses or generated HTML, but caching must account for authorization, cookies, query parameters, and response variation.

**Q4. How does CDN protect against DDoS?**

It absorbs and distributes traffic across edge infrastructure, with filtering and rate-limiting capabilities. Protection depends on provider configuration and service limits.

**Q5. What is Anycast?**

Anycast allows multiple geographically distributed servers to advertise the same IP address. Network routing directs users toward an appropriate available location.

**Q6. What happens when the origin server goes down?**

Cached content may continue to be served, depending on cache policy and stale-serving configuration. Uncached requests may fail.

## **7. Senior-level scenario: CDN caching causes a security issue**

Imagine a financial application:

```http
GET /api/accounts/123/balance
```

Customer A requests the balance, and the CDN caches the response.

Customer B then requests the same URL.

If the cache key does not properly isolate users, Customer B could receive Customer A's response.

<details><summary>Show Solution</summary>


- Do not cache sensitive authenticated API responses by default.
- Use `Cache-Control: private, no-store`.
- Configure CDN cache behavior to bypass private API endpoints.
- Never rely on a user-specific URL alone for authorization.
- Enforce authorization at the Node.js backend.

**Interview takeaway:** A CDN improves performance by moving content closer to users, but caching is also a security and consistency concern. In React applications, cache static assets aggressively and treat authenticated API responses separately.

</details>

