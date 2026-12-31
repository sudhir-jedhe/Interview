# 3. XML External Entity (XXE)

## What is XXE?

Attack on XML parsers.

Attackers inject malicious XML like:

```xml
<!DOCTYPE data [
<!ENTITY xxe SYSTEM "file:///etc/passwd">
]>

<data>&xxe;</data>
```

The parser fetches files or triggers requests.

---

## Real-World Example

- SoundCloud once had XXE letting attackers read internal server files.
- WordPress had a similar issue.

---

## Prevention

✅ Disable external entity loading

✅ Use safe XML parsers

✅ Prefer JSON over XML

✅ Avoid untrusted XML input

Modern frontends rarely use XML — but SOAP APIs are still vulnerable.

---

