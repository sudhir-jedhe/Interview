# How do you authenticate with private registries (like Nexus, JFrog, GitHub Packages) in .n

**24. How do you authenticate with private registries (like Nexus, JFrog, GitHub Packages) in `.npmrc`?**

* Set scoped registry and auth token tokens:

```ini
@my-org:registry=https://npm.pkg.github.com
//npm.pkg.github.com/:_authToken=${NODE_AUTH_TOKEN}

```

