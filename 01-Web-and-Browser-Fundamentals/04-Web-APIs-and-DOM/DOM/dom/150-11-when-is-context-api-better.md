# 11. When is Context API Better?

Context API is better when communication is:

```text
Inside one React application
Within one component tree
Mostly static or low-frequency
Framework-specific
```

Good examples:

```text
ThemeContext
AuthContext
LocaleContext
FeatureFlagContext
```

But Context is not ideal for cross-framework micro-frontends because Angular, Vue, and vanilla JavaScript cannot directly consume React Context. This is an architectural limitation based on Context being tied to React’s component tree, so for cross-MFE communication a CustomEvent or event bus is usually more framework-agnostic.

---

