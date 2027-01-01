# Method 1: The Native Verification Gate (audit signatures)

### Method 1: The Native Verification Gate (`audit signatures`)

The simplest and officially supported pipeline enforcement mechanism runs `npm audit signatures` immediately after installation.

#### In CI/CD (GitHub Actions)

Add a verification gate directly after `npm ci`:

```yaml
steps:
  - uses: actions/checkout@v4
  - uses: actions/setup-node@v4
    with:
      node-version: 20

  - name: Install dependencies
    run: npm ci

  - name: Verify signatures & attestations
    run: npm audit signatures

```

*Note: `npm audit signatures` will exit with code `1` if any installed package has an invalid or tampered signature, but it passes if a package merely lacks provenance. If you must strictly require that specific internal or first-party dependencies possess provenance, use Method 2.*

---

