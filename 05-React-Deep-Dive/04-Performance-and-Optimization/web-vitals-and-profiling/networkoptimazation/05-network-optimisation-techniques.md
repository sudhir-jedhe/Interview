# Network Optimisation Techniques

***

## 1. Reduce Requests

Bad:

```text
20 CSS Files
30 JS Files
```

Good:

```text
Bundled Assets
```

Reducing the number of requests can improve loading performance. [\[dev.to\]](https://dev.to/woai3c/24-front-end-performance-optimization-tips-4a6c), [\[dev.to\]](https://dev.to/tianyaschool/in-depth-understanding-of-front-end-performance-optimization-from-network-to-rendering-kfj)

***

## 2. HTTP/2

HTTP/2 supports:

```text
Multiplexing
```

Instead of:

```text
Request 1
Wait

Request 2
Wait
```

You get:

```text
Request 1
Request 2
Request 3
Parallel Streams
```

HTTP/2 reduces request blocking and increases loading speed. [\[dev.to\]](https://dev.to/tianyaschool/in-depth-understanding-of-front-end-performance-optimization-from-network-to-rendering-kfj), [\[linkedin.com\]](https://www.linkedin.com/pulse/in-depth-understanding-front-end-performance-network-rendering-zeng-sfmvc)

***

## 3. Compression

Enable:

```text
Gzip

Brotli
```

Example:

```text
500 KB JS
↓
120 KB
```

Compressing text resources reduces transmission volume. [\[dev.to\]](https://dev.to/tianyaschool/in-depth-understanding-of-front-end-performance-optimization-from-network-to-rendering-kfj), [\[linkedin.com\]](https://www.linkedin.com/pulse/in-depth-understanding-front-end-performance-network-rendering-zeng-sfmvc)

***

## 4. Caching

### Browser Cache

```http
Cache-Control:
public,max-age=31536000
```

### CDN Cache

```text
Cloudflare
CloudFront
Fastly
```

Caching reduces repeat downloads and latency. [\[devstudioit.com\]](https://devstudioit.com/en/blog/advanced-performance-optimization-cdn-caching-2026)

***

## 5. CDN

Without CDN:

```text
India → US Server
```

With CDN:

```text
India → Nearby Edge
```

Benefits:

```text
Lower latency
Faster delivery
Better LCP
```

CDNs serve content from geographically distributed servers closer to users. [\[devstudioit.com\]](https://devstudioit.com/en/blog/advanced-performance-optimization-cdn-caching-2026), [\[ortemtech.com\]](https://ortemtech.com/blog/frontend-performance-optimization/)

***

## 6. Preload Critical Resources

```![Visualization](../../../../Assets/images/extracted/05-network-optimisation-techniques-b0613997-01.png)

Loads critical resources earlier. [\[dev.to\]](https://dev.to/tianyaschool/in-depth-understanding-of-front-end-performance-optimization-from-network-to-rendering-kfj), [\[linkedin.com\]](https://www.linkedin.com/pulse/in-depth-understanding-front-end-performance-network-rendering-zeng-sfmvc)

***

## 7. Prefetch Future Resources

```![Visualization](../../../../Assets/images/extracted/05-network-optimisation-techniques-b0613997-02.png)

Used for:

```text
Next Page
Future Routes
```

[\[dev.to\]](https://dev.to/tianyaschool/in-depth-understanding-of-front-end-performance-optimization-from-network-to-rendering-kfj), [\[linkedin.com\]](https://www.linkedin.com/pulse/in-depth-understanding-front-end-performance-network-rendering-zeng-sfmvc)

***

## 8. Code Splitting

Bad:

```text
bundle.js
3 MB
```

Good:

```text
home.chunk.js

dashboard.chunk.js

settings.chunk.js
```

Dynamic imports reduce initial loading time. [\[dev.to\]](https://dev.to/tianyaschool/in-depth-understanding-of-front-end-performance-optimization-from-network-to-rendering-kfj), [\[linkedin.com\]](https://www.linkedin.com/pulse/in-depth-understanding-front-end-performance-network-rendering-zeng-sfmvc)

```js
const Dashboard =
  React.lazy(() =>
    import("./Dashboard")
  );
```

***

