# Approach 3: Token bucket

### **Approach 3: Token bucket**

The token bucket algorithm is useful when controlled bursts are allowed.

Example:

- Bucket capacity: 100 tokens.
- Refill: 10 tokens per second.
- Each request consumes one token.
- If no tokens remain, reject the request.

**Token bucket illustration**

**Available tokens**

