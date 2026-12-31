# 8. Cross-Frame Scripting (XFS)

Attack embeds vulnerable site inside iframe:

<https://bank.com![Visualization>](../../../../Assets/images/extracted/09-8-cross-frame-scripting-xfs-abda3e72-01.png)

Uses:

- Clickjacking
- UI redressing
- Frame injection

---

## Real-World Example

- Facebook once had clickjacking attacks that tricked users into liking pages.

---

## Prevention

✅ Use `X-Frame-Options: DENY`

✅ Use CSP `frame-ancestors`

✅ Detect frame breakout

Example:

```txt
Content-Security-Policy:
frame-ancestors 'none';
```

---

