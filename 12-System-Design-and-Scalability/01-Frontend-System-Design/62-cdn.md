# Image CDNs and Delivery Infrastructure

For modern frontend applications, image optimisation is no longer just about compression. At scale, you need a **delivery infrastructure** that can:

```text
✅ Store originals
✅ Transform images
✅ Optimise formats
✅ Cache globally
✅ Deliver quickly
```

This is where **Image CDNs** come in. An Image CDN combines traditional CDN capabilities with image-specific features such as dynamic optimisation, resizing, format conversion, and adaptive delivery. [\[codelucky.com\]](https://codelucky.com/image-cdn-specialized-image-delivery-networks/), [\[edgeone.ai\]](https://edgeone.ai/learning/image-cdn)

---

# Why Image CDNs Exist

Without an Image CDN:

```text
User
  ↓
Origin Server
  ↓
Image
```

Problems:

```text
❌ High latency
❌ Large image downloads
❌ Same image for every device
❌ Repeated processing
```

With an Image CDN:

```text
User
  ↓
Nearest Edge Server
  ↓
Optimised Image
```

Images are cached near users and can be transformed before delivery. [\[codelucky.com\]](https://codelucky.com/image-cdn-specialized-image-delivery-networks/), [\[edgeone.ai\]](https://edgeone.ai/learning/image-cdn)

---

# Typical Architecture

```text
             Upload
                │
                ▼
       Object Storage
                │
                ▼
      Image Processing Layer
                │
                ▼
         Image CDN
                │
     ┌──────────┼──────────┐
     ▼          ▼          ▼
 Edge US    Edge EU    Edge Asia
     │          │          │
     ▼          ▼          ▼
   Users      Users      Users
```

A common architecture uses object storage for originals, image processing for transformations, and edge caching for global delivery. [\[medium.com\]](https://medium.com/@lorenzo_33729/building-a-scalable-image-cdn-with-minio-imgproxy-and-cloudflare-4694ad4b93df), [\[edgeone.ai\]](https://edgeone.ai/learning/image-cdn)

---

# What Image CDNs Do

## 1. Dynamic Resizing

Original:

```text
4000 × 3000
```

Mobile request:

```text
width=400
```

Desktop request:

```text
width=1600
```

CDN generates the appropriate version automatically. [\[edge.network\]](https://edge.network/docs/cdn/image-optimization), [\[codelucky.com\]](https://codelucky.com/image-cdn-specialized-image-delivery-networks/)

Example pattern:

```text
hero.jpg?width=800
```

[\[edge.network\]](https://edge.network/docs/cdn/image-optimization)

---

## 2. Automatic Format Conversion

A browser supporting:

```text
AVIF
```

receives:

```text
hero.avif
```

Another browser might receive:

```text
hero.webp
```

or:

```text
hero.jpeg
```

Many image delivery platforms automatically select the best format based on browser support. [\[cloudflare.com\]](https://www.cloudflare.com/products/images/), [\[edge.network\]](https://edge.network/docs/cdn/image-optimization), [\[edgeone.ai\]](https://edgeone.ai/learning/image-cdn)

---

## 3. Smart Compression

CDNs typically:

```text
Compress
Resize
Optimise quality
Strip unnecessary bytes
```

before serving images. [\[codelucky.com\]](https://codelucky.com/image-cdn-specialized-image-delivery-networks/), [\[edge.network\]](https://edge.network/docs/cdn/image-optimization)

---

## 4. Edge Caching

First request:

```text
Origin → Edge → User
```

Later requests:

```text
Edge → User
```

This significantly reduces latency and origin load. [\[codelucky.com\]](https://codelucky.com/image-cdn-specialized-image-delivery-networks/), [\[edgeone.ai\]](https://edgeone.ai/learning/image-cdn), [\[cloudflare.com\]](https://www.cloudflare.com/products/images/)

---

# Real Request Flow

```text
User opens page
     │
     ▼
Request image
     │
     ▼
Nearest edge checks cache
     │
 ┌───┴────┐
 │ Cache? │
 └───┬────┘
     │
Yes  │   No
     ▼
 Serve      Fetch Origin
 Image      Transform
            Cache
            Serve
```

This cache-first pattern is explicitly described in image CDN architectures. [\[medium.com\]](https://medium.com/@lorenzo_33729/building-a-scalable-image-cdn-with-minio-imgproxy-and-cloudflare-4694ad4b93df), [\[codelucky.com\]](https://codelucky.com/image-cdn-specialized-image-delivery-networks/)

---

# Popular Image CDN Capabilities

### Responsive Delivery

```text
srcset
sizes
device-aware optimisation
```

[\[cloudflare.com\]](https://www.cloudflare.com/products/images/), [\[codelucky.com\]](https://codelucky.com/image-cdn-specialized-image-delivery-networks/)

### Format Optimisation

```text
AVIF
WebP
JPEG
PNG
```

[\[cloudflare.com\]](https://www.cloudflare.com/products/images/), [\[edge.network\]](https://edge.network/docs/cdn/image-optimization), [\[edgeone.ai\]](https://edgeone.ai/learning/image-cdn)

### On-the-Fly Transformations

```text
Crop
Resize
Blur
Sharpen
Grayscale
```

[\[edge.network\]](https://edge.network/docs/cdn/image-optimization)

### Security

```text
Tokenised URLs
Hotlink protection
HTTPS delivery
```

[\[codelucky.com\]](https://codelucky.com/image-cdn-specialized-image-delivery-networks/)

---

# React / Next.js Perspective

Without CDN:

```jsx
/hero.jpg
```

Server must manage:

```text
Resizing
Compression
Caching
Formats
```

With image infrastructure:

```jsx
/hero.jpg
```

The backing image service can handle optimisation and delivery automatically. (This is a general architectural pattern; exact behaviour depends on the platform.)

---

# Core Web Vitals Benefits

## LCP

```text
Faster hero image delivery
```

Because:

```text
Optimised format
Closer edge location
Pre-generated variants
```

[\[cloudflare.com\]](https://www.cloudflare.com/products/images/), [\[codelucky.com\]](https://codelucky.com/image-cdn-specialized-image-delivery-networks/)

---

## CLS

```text
Properly sized images
```

when combined with responsive delivery. [\[codelucky.com\]](https://codelucky.com/image-cdn-specialized-image-delivery-networks/), [\[edgeone.ai\]](https://edgeone.ai/learning/image-cdn)

---

## INP

```text
Less CPU work
Smaller decode costs
```

due to lighter image payloads and optimised delivery. [\[cloudflare.com\]](https://www.cloudflare.com/products/images/), [\[codelucky.com\]](https://codelucky.com/image-cdn-specialized-image-delivery-networks/)

---

# Senior System Design Interview Answer

> An Image CDN is a specialised content delivery network that combines global edge caching with real-time image processing. Rather than storing multiple image variants, the CDN can resize, compress, crop, and convert images on demand, then cache the transformed version at the edge. This reduces bandwidth, improves Core Web Vitals, lowers origin load, and ensures each device receives the most appropriate image format and size. [\[codelucky.com\]](https://codelucky.com/image-cdn-specialized-image-delivery-networks/), [\[edgeone.ai\]](https://edgeone.ai/learning/image-cdn), [\[cloudflare.com\]](https://www.cloudflare.com/products/images/)

# **CDN (Content Delivery Network) – React Senior Developer Interview**

**CDN stands for Content Delivery Network.**

A CDN is a geographically distributed network of servers that delivers static content such as JavaScript, CSS, images, fonts and videos to users from a server closer to their location.

The main purpose is to **reduce latency, improve application loading speed, reduce origin server load and handle high traffic efficiently.**

## **1. How does CDN work?**

Imagine your React application is hosted on an AWS server in Mumbai, but a user accesses it from London.

Without a CDN, the user downloads JavaScript, CSS and images directly from the Mumbai server.

With a CDN, static assets can be cached at an edge location closer to London.

[MaxiDica – MaxiDica, a dica que você procura.](https://images.openai.com/static-rsc-4/XsBwRpaVUN7cwPBi92QRcX7TR6eNlcn4I54ZcbEVxQyUyr7fBvOESrvgM6_pyyojLnXdtRA6gpOy3M5qwWHBwiel3nSAbDTMaivQTOKD8T2hRa134qd5XCqyZGf5Hyx54_COylwvCK-5cmV0RXJxam8yQsArJP9mt0p7QRjA_Lo?purpose=inline)

[maxidica.com.br](https://maxidica.com.br/?utm_source=chatgpt.com)

**Request flow:**

1. User opens the React application.
2. Browser requests JavaScript, CSS and image files.
3. CDN checks whether the requested asset is available in its cache.
4. If available, CDN returns the cached asset (cache hit).
5. If unavailable, CDN fetches it from the origin server (cache miss).
6. CDN may cache the response according to its caching policy.
7. Future requests can be served from the edge cache.

## **2. Why do we use CDN in React applications?**

Consider a banking application with thousands or millions of users.

| Problem                 | CDN solution                      |
| ----------------------- | --------------------------------- |
| Slow JavaScript loading | Serve JS from nearby edge servers |
| Large CSS files         | Cache optimized CSS assets        |
| Slow image loading      | Distribute images geographically  |
| High origin traffic     | Reduce repeated origin requests   |
| Sudden traffic spikes   | Distribute static asset delivery  |
| High latency            | Serve content closer to users     |

## **3. How do you configure CDN in a React application?**

A React application generates static production assets.

For example:

```bash
npm run build
```

Generated files:

```plaintext
dist/
├── index.html
└── assets/
    ├── index-a123.js
    ├── index-b456.css
    ├── logo-c789.png
    └── dashboard-d123.js
```

Deployment process:

1. Generate the production build.
2. Upload the build files to AWS S3 or another object storage service.
3. Configure a CDN such as AWS CloudFront.
4. Configure the origin to point to the storage bucket.
5. Configure HTTPS and custom domain.
6. Set appropriate cache headers.
7. Configure SPA routing so unknown application routes serve `index.html`.

Example asset URL:

```plaintext
https://cdn.example.com/assets/index-a123.js
```

React does not need special code to use CDN-hosted assets if the build and asset URLs are configured correctly.

## **4. What is the difference between Cache Hit and Cache Miss?**

| Cache hit                  | Cache miss                   |
| -------------------------- | ---------------------------- |
| Asset exists in CDN cache  | Asset is not in CDN cache    |
| CDN serves cached response | CDN fetches from origin      |
| Usually faster             | Usually slower               |
| Reduces origin requests    | May increase origin requests |

Example:

```plaintext
User requests: app.js

First request:
CDN → Cache MISS → Origin Server → User

Second request:
CDN → Cache HIT → User
```

## **5. How do you handle CDN caching after React deployment?**

This is a very important senior-level interview question.

I would use content-hashed filenames and appropriate cache-control headers.

**For HTML:**

```http
Cache-Control: no-cache
```

The browser can revalidate the HTML and obtain the latest version.

**For hashed JavaScript and CSS:**

```http
Cache-Control: public, max-age=31536000, immutable
```

Because the filenames change when content changes, these files can safely be cached for a long time.

For deployment:

- Upload new hashed assets first.
- Publish updated HTML.
- Invalidate mutable CDN entry points where required.
- Keep old assets available temporarily for existing browser sessions.

## **6. Popular CDN providers**

[A Comprehensive Guide to Amazon CloudFront: Speed, Security, and Global Reach](https://images.openai.com/static-rsc-4/rvDHptjve5-T7Xn5HbjujqWSCuzsMd9AWlvsfEornJVXERZNvc3TKVeyxBUoliqoxmCKRYWxCSE5KlV5FUxbQexCB9D8RtDsbXI8-NTVCZBxrRvLf7ogeF66cZKEZQ6AltL3iMQz9wduc7S_pPv1DeknKGN3H5bHoYnXvHJvA-M?purpose=inline)

**AWS CloudFront**

CDN integrated with AWS services such as S3, load balancers and AWS WAF.

[Official website](https://aws.amazon.com/cloudfront/?utm_source=chatgpt.com)

[Why Cloudflare’s Outage Should Terrify AI-First Startups | by Abhinav | Medium](https://images.openai.com/static-rsc-4/immaY2F7iGiXlnjl5opEhJn-dJ2vLPiGF__x0JKWnog4FoeS1o83qe18--VLoh0Ey30e7AmHN7px_TTSjjYVw49q-c6lcMvIJK7ie22GKE0E9Ugyd5NJelg84iuJRGOB6Dlehx8XinjoFXh1Pd5owFMUL2It4krbatEcv_jB2kU?purpose=inline)

**Cloudflare**

CDN, DNS, DDoS protection and web application security.

[Official website](https://www.cloudflare.com/?utm_source=chatgpt.com)

[Junior Supply Chain Analyst at Akamai](https://images.openai.com/static-rsc-4/nvJf8PVHZTdyErdbBhNmU_2TcOZa_VSbrPp0nV2T2ItuyvE1XCz85ZUotZdbJ5a-4FiS28XrNE9aDBf9qGY1S_Yx_OkGf2RNKTxMtIBXNx170qfh6CoqniY10dalHQch1RIv0uMEASi1Pq5GIpeGXqnrRna5hQHzlRSW_T4Ij9c?purpose=inline)

**Akamai**

Enterprise content delivery and security infrastructure.

[Official website](https://www.akamai.com/?utm_source=chatgpt.com)

[Azure Front Door Icon & Logo | Dashboard Icons & Logos](https://images.openai.com/static-rsc-4/X_w9dVuQsGdbZegj8j3enm1N84NjDtcyWkCHrrc19Ufp3bOXm0u7yOPS_FY8QLUD_6ftcSYGrZXG6QVriBNPSqNLnQM3pBr61sMExevRFZfJke-uLZmExBRNO6vNmltnLubMQdYP1mR924CPuUPfKLH05yjXq89xVbx3f4_W2kg?purpose=inline)

**Azure Front Door**

Global application delivery, CDN capabilities and edge routing.

[Official website](https://azure.microsoft.com/en-us/products/frontdoor?utm_source=chatgpt.com)

## **7. CDN vs Load Balancer**

| CDN                                         | Load Balancer                                        |
| ------------------------------------------- | ---------------------------------------------------- |
| Delivers cached content from edge locations | Distributes requests across backend servers          |
| Reduces latency                             | Improves backend availability                        |
| Caches static assets                        | Usually routes dynamic requests                      |
| Reduces origin traffic                      | Prevents individual servers from becoming overloaded |
| Example: CloudFront                         | Example: AWS Application Load Balancer               |

They can work together in the same architecture.

## **8. Real-world banking application scenario**

Suppose a banking React application has:

- 1 million users.
- Multiple dashboards.
- Large JavaScript bundles.
- Customer profile images.
- Investment reports.

I would use:

```plaintext
                Users
                  |
                  v
             CDN / Edge
                  |
          -----------------
          |               |
       Static           Dynamic
       Assets           Requests
          |               |
          v               v
       S3 Bucket       API Gateway
                          |
                          v
                   Backend Services
                          |
                          v
                       Database
```

- React JS, CSS and images are served through the CDN.
- APIs are routed to backend services.
- Frequently requested suitable data can be cached at the API or application layer.
- Sensitive banking information must follow strict authorization and caching policies.

## **9. Senior-level interview answer**

"CDN is a geographically distributed network that delivers static resources from edge locations closer to users.

In a large-scale React application, I would use a CDN to distribute production JavaScript, CSS, images and fonts.

I would deploy the React build to object storage such as AWS S3 and configure CloudFront to serve those assets.

I would use content-hashed filenames, long-term caching for immutable assets and short caching or revalidation for the HTML entry point.

I would also monitor cache-hit ratios, asset loading times and origin traffic.

For deployment, I would use selective cache invalidation and ensure that old assets remain available during release transitions.

This improves frontend performance, reduces origin infrastructure load and supports geographically distributed users."

## **10. Important CDN interview follow-up questions**

1. What is CDN cache invalidation?
2. What is the difference between CDN caching and browser caching?
3. What is an origin server?
4. What are edge locations?
5. What is a cache-hit ratio?
6. How does CDN handle cache misses?
7. How would you configure AWS CloudFront with a React application?
8. How do you prevent stale JavaScript bundles after deployment?
9. Can we cache API responses using a CDN?
10. How does CDN help during sudden traffic spikes?

**Remember:** CDN improves the delivery of frontend assets; it does not automatically optimize React rendering or scale backend APIs.

# **CDN – 10 Advanced Interview Questions and Answers (Senior React Developer)**

These questions focus on CDN architecture, caching strategies, AWS CloudFront, React deployment and production performance.

Let's use a large-scale banking React application as a practical example.

## **1. What is CDN cache invalidation?**

<details><summary>Show Answer</summary>


CDN cache invalidation is the process of removing or marking cached content as stale so that users receive updated content from the origin server instead of outdated cached versions.

**Real-world scenario:**

Suppose we deploy a new React application version.

Previously deployed JavaScript:

```plaintext
/assets/app-v1.js
```

New JavaScript:

```plaintext
/assets/app-v2.js
```

If the CDN continues serving old HTML, users might still receive references to the old JavaScript file.

We need to ensure that the CDN serves the latest HTML.

**AWS CloudFront invalidation example:**

```bash
aws cloudfront create-invalidation \
  --distribution-id ABC123 \
  --paths "/index.html" "/config.js"
```

This requests CloudFront to invalidate those paths.

**Common invalidation strategies:**

- Invalidate specific files.
- Invalidate a directory when necessary.
- Use versioned or content-hashed filenames.
- Set appropriate cache expiration policies.

**Senior-level point:** I prefer content-hashed assets and selective invalidation over invalidating the entire CDN cache after every deployment.


</details>

## **2. What is the difference between CDN caching and browser caching?**

<details><summary>Show Answer</summary>


Both CDN caching and browser caching store resources to avoid repeatedly downloading the same content. However, they operate at different locations.

[Memahami Cache Image di Browser dan Cloudflare | Aldo Expert](https://images.openai.com/static-rsc-4/4FgpxvaXLaWOhQYRO6rzUKqpCZbJHkSyd-3PI_qYKAbDpR_HeA3__5BZsTvFRRQLsec8-f3yXukzNdYH9JWANAxg3mkKN-ViOhE_QTjb7cFnl_I4NTQM15pUMV-LqPIxazk6pErFsMUVYqjJuFLX6nEbBvTDV-YsMMg8o9_lIIs?purpose=inline)

[aldo-expert.com](https://aldo-expert.com/web/page/view/memahami-cache-image-di-browser-dan-cloudflare.html?utm_source=chatgpt.com)

| Feature  | Browser caching                             | CDN caching                           |
| -------- | ------------------------------------------- | ------------------------------------- |
| Location | User's browser                              | CDN edge servers                      |
| Scope    | Usually one browser profile/device          | Shared across eligible users          |
| Purpose  | Avoid repeated downloads by the same client | Deliver content closer to users       |
| Control  | Browser cache headers and policies          | CDN cache policies and origin headers |
| Benefit  | Reduces browser network requests            | Reduces origin requests and latency   |
| Example  | Chrome cache                                | AWS CloudFront                        |

**Example:**

A user opens a banking dashboard.

1. Browser checks whether `app.js` is already cached.
2. If valid, it can reuse the local copy.
3. If it needs to fetch the file, the request goes through the CDN.
4. CDN checks its edge cache.
5. If available, CDN returns the file without contacting the origin.

**Senior-level point:** Browser caching and CDN caching complement each other. I would configure both carefully to prevent stale application assets.


</details>

## **3. What is an origin server?**

<details><summary>Show Answer</summary>


An origin server is the original source from which a CDN retrieves content when the requested resource is not available in its cache or requires revalidation.

For a React application, the origin could be:

- AWS S3 bucket.
- Azure Blob Storage.
- Nginx server.
- Application server.
- Backend API server.

**Example architecture:**

```plaintext
User
  |
  v
CloudFront CDN
  |
  |--- Cache HIT ---> Return content
  |
  |--- Cache MISS --> Origin Server
                         |
                         v
                    AWS S3 Bucket
                         |
                         v
                    React Build Files
```

**Real-world example:**

Suppose a React application is deployed to an AWS S3 bucket.

CloudFront uses that bucket as its origin.

When a user requests a JavaScript file that isn't cached, CloudFront fetches it from S3 and serves it to the user.

**Senior-level point:** For a static React application, object storage is often sufficient as the origin. Dynamic API requests can use a separate API origin.


</details>

## **4. What are edge locations?**

<details><summary>Show Answer</summary>


Edge locations are geographically distributed CDN infrastructure locations that cache and deliver content closer to end users.

Instead of every user downloading assets from one central server, the CDN can deliver cached resources from nearby locations.

[Key Features of a Content Delivery Network – Performance, Security – Amazon CloudFront](https://images.openai.com/static-rsc-4/4xkNKEXhPxyUrvTX2ITeyJKTCHWrKqc_ObbYGR7LGeqJDBSKOSJKJfo2hRGK8gIw3oqrY9m5WsUgZki8jzFoUQJvDGu2_ud85Zb7CI-A_RLzRxanbrZiq9Scsf9fq4ao-jHtGpgAsOkybBhS72w7tY0D0cMFI765d-eK2yVnxhg?purpose=inline)

[aws.amazon.com](https://aws.amazon.com/cloudfront/features/?utm_source=chatgpt.com)

**Example:**

Suppose the React application is hosted in Mumbai.

Users access it from:

- India.
- London.
- Singapore.
- New York.

CloudFront can serve cached assets from suitable nearby edge locations.

**Benefits:**

- Reduced network latency.
- Faster asset delivery.
- Lower origin server load.
- Better global application performance.
- Improved handling of traffic spikes.

**Senior-level point:** An edge location is not necessarily the origin server or a complete copy of the application. CDN caching behavior depends on the resource, cache policy and request.


</details>

## **5. What is a cache-hit ratio?**

<details><summary>Show Answer</summary>


Cache-hit ratio measures the percentage of requests that are successfully served from the CDN cache rather than requiring retrieval from the origin.

Formula:

\\[ \text{Cache Hit Ratio} = \frac{\text{Cache Hits}}{\text{Total Cache Requests}} \times 100 \\]

**Example:**

Suppose CloudFront receives 100,000 cacheable requests.

- Cache hits = 90,000
- Cache misses = 10,000

\\[ \frac{90,000}{100,000}\times100=90\\% \\]

**Example CDN cache performance**


</details>

# **90%**

Cache-hit ratio

90,000 hits

10,000 misses

**Why is it important?**

A higher cache-hit ratio generally means:

- Fewer requests reaching the origin.
- Reduced origin infrastructure load.
- Better delivery efficiency.
- Potentially lower infrastructure costs.

**Senior-level point:** I would monitor CloudFront cache-hit ratio through CloudWatch and investigate low hit ratios caused by unnecessary cache-key variation, incorrect TTLs or uncacheable responses.

A high cache-hit ratio is not automatically good if sensitive or frequently changing data is being cached incorrectly.

## **6. How does CDN handle cache misses?**

<details><summary>Show Answer</summary>


A cache miss occurs when the requested resource is not available in the CDN cache or the cached copy cannot be used.

Typical flow:

1. User requests a JavaScript file.
2. CDN checks its cache.
3. CDN identifies a cache miss.
4. CDN forwards the request to the configured origin.
5. Origin returns the resource.
6. CDN delivers the resource to the user.
7. CDN caches the response if its caching policy allows it.

**Example:**

```plaintext
User requests dashboard.js
          |
          v
      CDN Cache
          |
       Cache MISS
          |
          v
     Origin Server
          |
          v
     Fetch dashboard.js
          |
          v
     Return to CDN
          |
          v
       Return to User
          |
          v
     Cache if eligible
```

**What if the origin is unavailable?**

Depending on the CDN configuration and whether a usable stale response exists, the request may fail or a stale response may be served.

I would configure:

- Origin failover where appropriate.
- Origin health monitoring.
- Sensible timeouts.
- Appropriate stale-content behavior.
- Monitoring and alerts.

**Senior-level point:** Cache misses are normal. The goal is to optimize cache behavior without compromising content freshness or security.


</details>

## **7. How would you configure AWS CloudFront with a React application?**

<details><summary>Show Answer</summary>


I would deploy the React production build to an AWS S3 bucket and configure CloudFront to distribute the static assets globally.


</details>

### **Architecture**

[Automating Secure and Scalable Website Deployment on AWS with Amazon CloudFront and AWS CDK | AWS Partner Network (APN) Blog](https://images.openai.com/static-rsc-4/-pc9hLjE_Sglx5LA9tnX3m2MJL_HjHPPTEGjrWy8rxAo4l8zTZEmBqyYgaVFnXlaUt2OP8UkdUTQK0cKiXcAxfoQCNGiQMsGoYD9OuPsAMXAulYSfRR04VZLsdhnbvrH7Jd50qPAjb1grwfyhnopjw3mHnL4oXEhfH9nQOIxwrY?purpose=inline)

[aws.amazon.com](https://aws.amazon.com/blogs/apn/automating-secure-and-scalable-website-deployment-on-aws-with-amazon-cloudfront-and-aws-cdk/?utm_source=chatgpt.com)

### **Step 1: Generate the production build**

For Vite:

```bash
npm run build
```

This generates the `dist` folder.

### **Step 2: Create an S3 bucket**

Create a bucket to store React build assets.

Example:

```plaintext
banking-react-production/
    index.html
    assets/
        app-a123.js
        app-b456.css
```

For production, I would normally keep the S3 bucket private and use CloudFront Origin Access Control (OAC).

### **Step 3: Upload build files**

```bash
aws s3 sync dist/ s3://banking-react-production/
```

Configure suitable cache headers as part of the upload process rather than applying one long-lived policy to every file.

### **Step 4: Create CloudFront distribution**

Configure:

- S3 bucket as the origin.
- Origin Access Control.
- HTTPS redirect.
- Cache policy.
- Compression.
- Default root object as `index.html`.
- SPA fallback routing for React Router.

### **Step 5: Configure custom domain**

For example:

```plaintext
https://app.bank.com
```

Configure:

- ACM SSL certificate.
- Route 53 DNS record.
- CloudFront alternate domain name.

### **Step 6: Configure SPA routing**

For React Router routes such as:

```plaintext
/dashboard
/accounts
/payments
```

Direct navigation must return the React application's `index.html`.

I would configure an appropriate CloudFront routing or error-response strategy while ensuring genuine missing static assets still return 404 responses.

### **Step 7: Configure caching**

| Resource       | Caching                   |
| -------------- | ------------------------- |
| index.html     | Revalidate                |
| Hashed JS      | Long-term                 |
| Hashed CSS     | Long-term                 |
| Images         | Long-term if versioned    |
| Runtime config | Short-lived or revalidate |

**Senior-level point:** I would also configure CI/CD to automate S3 uploads, CloudFront invalidation of mutable entry points, smoke tests and rollback.

## **8. How do you prevent stale JavaScript bundles after deployment?**

<details><summary>Show Answer</summary>


I would use content hashing, proper cache-control headers and safe deployment sequencing.

The most common production issue occurs when the browser receives old HTML that references outdated JavaScript bundles.


</details>

### **Example**

Old deployment:

```plaintext
index.html
app-a123.js
```

New deployment:

```plaintext
index.html
app-b456.js
```

When the file content changes, the build generates a different hashed filename.

### **Recommended caching configuration**

**HTML:**

```http
Cache-Control: no-cache
```

**JavaScript and CSS:**

```http
Cache-Control: public, max-age=31536000, immutable
```

### **Deployment sequence**

1. Build the new React application.
2. Upload new hashed assets.
3. Verify assets are available.
4. Publish the updated HTML.
5. Invalidate mutable HTML and manifest files where needed.
6. Keep previous hashed assets available temporarily.
7. Monitor production errors.

### **What about lazy-loaded chunks?**

Suppose a user opened V1 before deployment and later navigates to a lazy-loaded route.

If the old JavaScript chunk has been deleted, the browser may encounter a chunk-loading error.

I would:

- Retain previous build assets for a suitable period.
- Avoid deleting old assets immediately.
- Handle chunk-loading errors gracefully.
- Provide a safe application reload option.
- Avoid infinite reload loops.

**Senior-level point:** Content hashing prevents stale asset collisions, but retaining old assets is equally important for users with existing browser sessions.

## **9. Can we cache API responses using a CDN?**

<details><summary>Show Answer</summary>


Yes. CDN services can cache API responses, but caching must be designed carefully according to the data's sensitivity, freshness requirements and authorization model.


</details>

### **Example**

Suppose a banking application has these API endpoints:

| API                        | CDN caching approach        |
| -------------------------- | --------------------------- |
| Public exchange rates      | Cacheable with suitable TTL |
| Public product information | Cacheable                   |
| Public branch locations    | Cacheable                   |
| Customer account balance   | Avoid shared CDN caching    |
| Payment transactions       | Avoid shared CDN caching    |
| Personal profile           | Avoid shared CDN caching    |

### **Example cache headers for public data**

```http
Cache-Control: public, max-age=300
```

This allows eligible responses to be cached for five minutes.

### **Example for sensitive banking information**

```http
Cache-Control: private, no-store
```

This prevents shared CDN caching and instructs the browser not to store the response.

### **Important considerations**

- Use appropriate cache keys.
- Consider query parameters.
- Handle authorization headers carefully.
- Avoid caching personalized responses in a shared cache.
- Configure TTL based on data freshness.
- Invalidate cached data after relevant updates where required.

**Real-world scenario:**

A banking application displays public exchange rates to all customers.

Instead of repeatedly requesting the same data from the backend, the CDN can cache the public exchange-rate response for a short period.

However, customer-specific balances should not be placed in a shared CDN cache.

**Senior-level point:** CDN caching is excellent for public, relatively stable API responses. For user-specific data, I would generally use application-level caching such as TanStack Query with proper authorization and freshness controls.

## **10. How does CDN help during sudden traffic spikes?**

<details><summary>Show Answer</summary>


A CDN helps handle sudden traffic spikes by distributing static content across edge locations instead of sending every request to the origin server.


</details>

### **Without CDN**

Suppose one million users access a React application.

Every static asset request goes to the origin infrastructure.

This can create:

- High server load.
- Increased bandwidth consumption.
- Longer response times.
- Potential origin overload.

### **With CDN**

```plaintext
             1 Million Users
                    |
                    v
                CloudFront
                    |
          ---------------------
          |         |         |
          v         v         v
       Edge 1    Edge 2    Edge 3
          |         |         |
          ---------------------
                    |
              Cache Misses
                    |
                    v
                S3 Origin
```

The CDN serves cached JavaScript, CSS, images and other eligible assets from edge locations.

Only requests requiring origin retrieval need to reach the origin.

### **Additional strategies**

1. Enable CDN caching for static assets.
2. Use compression.
3. Optimize image delivery.
4. Use autoscaling for backend services.
5. Cache suitable public API responses.
6. Implement API rate limiting.
7. Use request deduplication.
8. Monitor cache-hit ratio and origin traffic.

**Important distinction:** CDN reduces load from cacheable requests. It does not automatically scale database queries, payment processing or dynamic backend operations.

# **Final interview revision table**

| No. | Question                 | Key concept                                  |
| --- | ------------------------ | -------------------------------------------- |
| 1   | CDN cache invalidation   | Remove stale cached content                  |
| 2   | CDN vs browser caching   | Edge cache vs local browser cache            |
| 3   | Origin server            | Original content source                      |
| 4   | Edge locations           | Geographically distributed CDN locations     |
| 5   | Cache-hit ratio          | Percentage of requests served from cache     |
| 6   | Cache misses             | Fetch from origin when cache cannot serve    |
| 7   | CloudFront configuration | S3 + CloudFront + OAC + HTTPS                |
| 8   | Stale JavaScript bundles | Content hashing and cache headers            |
| 9   | CDN API caching          | Cache public data carefully                  |
| 10  | Traffic spikes           | Distribute static content and protect origin |

## **Additional practical interview challenge**

Consider this production scenario:

**You deployed a new React application version through AWS CloudFront. Some users see the latest UI, while others still see the old UI. A few users also report a JavaScript chunk-loading error.**

A senior developer should investigate:

1. Browser cache and CDN cache behavior.
2. Whether `index.html` is being revalidated.
3. Whether hashed assets are correctly generated.
4. Whether old JavaScript chunks were deleted too early.
5. Whether service worker caches are serving outdated files.
6. Whether CDN invalidation completed successfully.
7. Whether deployment ordering was correct.

The best long-term solution is a versioned deployment strategy with immutable assets, controlled HTML caching, retained previous assets and monitoring.

**My interview recommendation:** Understand questions 7 and 8 particularly well. AWS CloudFront configuration and stale JavaScript bundle troubleshooting are highly practical topics for senior React developers.
