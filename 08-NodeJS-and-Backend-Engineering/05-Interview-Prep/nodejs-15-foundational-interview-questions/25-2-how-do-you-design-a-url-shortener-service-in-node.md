# **2. How do you design a URL shortener service in Node.js?**

### **Scenario**

Suppose a user enters:

`https://example.com/products/electronics/mobile/iphone`

Our service generates:

`https://short.ly/aB12xY`

When someone opens the short URL, they should be redirected to the original URL.

### **Requirements**

- Generate unique short codes.
- Redirect users quickly.
- Support millions of URLs.
- Cache popular URLs.
- Track clicks and analytics.
- Optionally support expiration dates and custom aliases.

### **Architecture**

**Client**

**Node.js URL API**

**Redis**

Short-code cache

**Database**

URL mappings

### **Database structure**

| Field       | Description                |
| ----------- | -------------------------- |
| id          | Unique record ID           |
| shortCode   | Generated short identifier |
| originalUrl | Original destination URL   |
| createdAt   | Creation date              |
| expiresAt   | Optional expiration        |
| userId      | Owner, if authenticated    |

Create a unique index on `shortCode`.

### **Generating a short code**

One approach is to generate a cryptographically random code and enforce uniqueness in the database.

```javascript
const crypto = require("node:crypto");

function generateShortCode(length = 7) {
  const chars =
    "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";

  const bytes = crypto.randomBytes(length);

  return Array.from(bytes, byte => chars[byte % chars.length])
    .join("");
}
```

For strict uniform distribution, use rejection sampling or a well-tested ID-generation library rather than simple modulo mapping.

### **Create URL API**

```javascript
app.post("/shorten", async (req, res, next) => {
  try {
    const { originalUrl } = req.body;

    const parsedUrl = new URL(originalUrl);

    if (!["http:", "https:"].includes(parsedUrl.protocol)) {
      return res.status(400).json({
        message: "Invalid URL protocol"
      });
    }

    const record = await urlService.create({
      originalUrl: parsedUrl.toString()
    });

    res.status(201).json({
      shortUrl: `https://short.ly/${record.shortCode}`
    });
  } catch (error) {
    next(error);
  }
});
```

### **Redirect API**

```javascript
app.get("/:code", async (req, res, next) => {
  try {
    const { code } = req.params;

    let originalUrl = await redis.get(`url:${code}`);

    if (!originalUrl) {
      const record = await urlRepository.findByCode(code);

      if (!record || record.isExpired) {
        return res.status(404).send("URL not found");
      }

      originalUrl = record.originalUrl;

      await redis.set(
        `url:${code}`,
        originalUrl,
        "EX",
        3600
      );
    }

    res.redirect(302, originalUrl);
  } catch (error) {
    next(error);
  }
});
```

Here, `urlService`, `urlRepository` and expiration checks are illustrative abstractions. Production code must handle cache expiry, deleted URLs, and cache invalidation correctly.

### **Important design decisions**

**1. How do you guarantee uniqueness?**

- Generate a random or ID-based code.
- Create a unique database index.
- Retry on duplicate-key conflicts.

**2. Why Redis?**

Frequently visited URLs can be served from Redis without querying the database every time.

**3. Why use HTTP 302?**

A temporary redirect is useful when the destination might change or when redirect behavior should not be permanently cached. A 301 can be used when permanent redirect semantics are intended.

**4. How do you prevent malicious URLs?**

Validate protocols, restrict unsafe destinations where appropriate, prevent phishing and abuse, and avoid turning the service into an open redirector for untrusted internal resources.

**Interview answer:**

I would design the URL shortener with a Node.js REST API, a database for persistent URL mappings and Redis for frequently accessed mappings.

When a user submits a URL, I validate it, generate a unique short code and store the mapping with a unique database constraint. During redirection, I first check Redis and then fall back to the database on a cache miss.

I would also handle expiration, duplicate-code retries, analytics asynchronously and security validation. For scale, I would horizontally scale the redirect service and optimize the read path because redirects usually have much higher traffic than URL creation.

