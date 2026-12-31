# 2\. Micro Frontend Deployment Strategies

One of the biggest benefits of MFEs is independent deployment. Internal MFE documentation explicitly identifies independent deployment and autonomous ownership as key drivers for adopting Micro Frontends.

---

## Strategy 1: Independent Deployment (Most Common)

Host Application

↓

Loads Remote MFEs

Example:

Cart

Deploys Independently

Checkout

Deploys Independently

Benefits:

✅ Faster releases

✅ Team autonomy

✅ Reduced coordination

---

## Strategy 2: Module Federation Runtime Loading

Host App

↓

remoteEntry.js

↓

Load Remote at Runtime

Benefits:

No Host Rebuild Required

Shared dependency management through Module Federation is commonly used to avoid duplication and version conflicts.

---

## Strategy 3: Blue-Green Deployment

Version A

Version B

switch traffic gradually.

Good for:

High Availability

---

## Strategy 4: Canary Releases

5% Users

↓

20% Users

↓

100% Users

Useful for large-scale enterprise deployments.

---

## Strategy 5: CDN-Based Deployment

Remote Assets

↓

CDN

↓

Host Downloads Latest Version

Benefits:

Low Latency

Fast Rollbacks

---

