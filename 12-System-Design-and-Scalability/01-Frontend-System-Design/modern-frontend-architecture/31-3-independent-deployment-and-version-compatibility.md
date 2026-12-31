# **3. Independent Deployment and Version Compatibility**

High priority

## **3.1 How does independent deployment work?**

Imagine three development teams.

| Team   | Application |
| ------ | ----------- |
| Team A | Shell       |
| Team B | Accounts    |
| Team C | Payments    |

Accounts team fixes a statement bug.

Should the Shell and Payments applications be rebuilt?

Not necessarily.

The Accounts team can deploy its remote independently if the existing integration contracts remain compatible.

### **Deployment architecture**

**Accounts CI/CD**

Build · Test · Deploy

**Payments CI/CD**

Build · Test · Deploy

**Accounts CDN**

v2.1

**Payments CDN**

v1.4

**Runtime remote configuration**

Approved remote URLs and versions

**Shell loads remote applications**

## **3.2 How do you handle incompatible versions?**

Scenario:

Old Shell:

```typescript
<AccountsApp customerId="C101" />
```

New Accounts remote:

```typescript
<AccountsApp userId="C101" />
```

The component contract has changed.

My solution:

1. Maintain shared TypeScript contracts.
2. Use semantic versioning.
3. Avoid breaking changes wherever possible.
4. Perform contract testing.
5. Use expand-and-contract migration.

Example:

```typescript
type AccountsProps = {
  customerId?: string;
  userId?: string;
};
```

Initially, the remote supports both props.

Then:

- Deploy backward-compatible remote.
- Update Shell.
- Verify supported versions.
- Remove old prop in a planned breaking release.

## **3.3 How do you prevent deployment issues?**

Use immutable, versioned assets.

```plaintext
/accounts/releases/1.0/remoteEntry.js
/accounts/releases/2.0/remoteEntry.js
```

Deployment sequence:

1. Upload all new assets.
2. Verify the chunks are available.
3. Run integration smoke tests.
4. Publish the new remote entry or manifest.
5. Update the runtime configuration.
6. Monitor the release.
7. Roll back the configuration if necessary.

Use long-lived immutable caching for versioned chunks, and controlled revalidation for remote manifests and remote entries.

**Senior interview answer:**

"I would implement independent CI/CD pipelines, immutable versioned assets, shared contracts, compatibility testing and runtime remote configuration. This allows each team to release independently without breaking existing Shell versions."

