# 2. Design System Versioning Strategies

Design systems require **strict versioning** because:

✅ Many teams depend on components

✅ Breaking changes must be predictable

✅ Migration must be manageable

✅ Cross-team stability matters

Modern design systems follow **semver + release cadence**.

---

## 2.1 Semantic Versioning (SemVer)

Format:

```txt
MAJOR.MINOR.PATCH
```

- MAJOR = Breaking changes
- MINOR = New features (backward compatible)
- PATCH = Bug fixes

Used by:

- IBM Carbon
- MUI
- Polaris
- Radix UI
- Adobe React Spectrum

---

## 2.2 Automated Versioning

Enterprise systems use tools like:

- Changesets
- Renovate
- Release Please
- Semantic Release

Example — Changesets

```yaml
- packages/button:
  changes:
    - "Fix hover state color"
  type: patch
```

Auto-generates:

- Changelog
- Version bump
- Release notes

Used by:

- Vercel
- Chakra
- Sanity.io

---

## 2.3 Version Ranges

Consumers install specific versions:

```json
{
  "button": "^1.4.0"
}
```

Meaning:

- Compatible up to but not including 2.0.0

Enterprise recommendation:

- Use **pinned versions** for design system

---

## 2.4 Release Cadence

Enterprise design systems release:

- Weekly patches
- Bi-weekly minors
- Quarterly majors

Airbnb Design Language System uses this pattern.

Salesforce Lightning releases:

- Every 3 weeks (patches)
- Major upgrade quarterly

---

## 2.5 Deprecation Strategy

For breaking changes:

✅ Mark with `@deprecated`

✅ Provide replacement guide

✅ Provide codemod

✅ Support old version for 3 months

Example:

```tsx
/**
 * @deprecated Use <Alert /> instead.
 */
export function Notice() {}
```

Codemod example:

```txt
old <Notice /> → <Alert />
```

Used by:

- Salesforce
- Vercel
- IBM Carbon

---

## 2.6 Migration Documentation

For breaking changes:

- Publish upgrade guide
- Provide before/after examples
- Provide automated codemods
- Provide Slack support

Used by:

- MUI (very strict)
- Chakra UI
- Radix UI

---

## 2.7 Multi-Package Architecture

Enterprise design systems use:

- Monorepo (Nx / Turborepo / Yarn Workspaces)
- Multiple packages
- Separate versions per package

Example:

```txt
@design/tokens
@design/components
@design/icons
@design/foundation
@design/react
```

Enables:

- Faster releases
- Independent versioning
- Smaller bundles
- Better maintenance

---

## 2.8 Compatibility Matrix

Enterprise DS teams publish:

- React version support
- Node version support
- Browser support
- TypeScript version support

Example (Ant Design):

```text
Ant Design 5.x supports:
- React 16.9+
- Node 16+
- Chrome 100+
```

---

## 2.9 Release Process

Enterprise release flow:

1. PR merged
2. CI runs tests
3. Changesets generate version
4. GitHub Actions publishes to npm
5. Docs get updated
6. Slack announcement to consumers

Used by:

- Vercel
- Shopify
- Airbnb
- Uber

---

## 2.10 Real-World Examples

- **IBM Carbon**: 4-week release cadence with major upgrades yearly
- **Ant Design**: Very strict semver + monthly patches
- **Chakra UI**: Automated Changesets
- **Radix UI**: Individual per-primitive versioning
- **Salesforce Lightning**: Global versioning tied to Salesforce releases

Enterprise design systems require systematic engineering.

---

