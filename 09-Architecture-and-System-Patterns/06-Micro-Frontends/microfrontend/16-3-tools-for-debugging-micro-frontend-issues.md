# 3\. Tools for Debugging Micro Frontend Issues

MFE debugging typically spans:

Network

Runtime

Dependencies

Routing

Communication

Performance

---

## Browser DevTools

### Chrome DevTools

Use for:

Network Requests

Performance

Memory

Console Errors

Key tabs:

Network

Sources

Memory

Performance

Application

---

## Module Federation Inspection

Check:

remoteEntry.js

Loaded Remotes

Shared Dependencies

Useful for:

Remote Load Failures

Version Conflicts

Version conflicts are a known source of integration problems in MFEs.

---

## React DevTools

Use for:

Component Tree

Props

Context

Hooks

Especially useful when:

Remote Renders

But behaves incorrectly

---

## Bundle Analyzer

Examples:

webpack-bundle-analyzer

source-map-explorer

Find:

Duplicate React

Duplicate Libraries

Large Bundles

---

## Logging & Monitoring

Internal MFE migration examples mention using logging and monitoring tools after deployment to quickly identify integration issues.

Monitor:

Runtime Errors

Module Load Failures

User Flows

Common tools:

Sentry

Datadog

New Relic

Azure Monitor

---

## Event Bus Debugging

For event-driven architectures:

window.addEventListener(

  "\*"

)

or custom logging middleware.

Track:

Published Events

Subscribers

Payloads

This is especially valuable when using custom events between Angular and React MFEs.

---

