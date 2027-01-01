# Problem Statement

Integrating **Semantic Release** with **Docker** in CI/CD allows you to extract the calculated dynamic SemVer version (e.g., `v2.4.1`, `v2.4`, `v2`, `latest`) during the release step and build/push multi-tagged container images automatically to a registry like GitHub Container Registry (GHCR) or Docker Hub.

There are two primary integration patterns:

1. **The `@semantic-release/exec` plugin pattern (Single Job)** — Semantic Release calculates the version and invokes Docker commands directly via plugin hooks.
2. **The Output Variable pattern (Two-Stage Job)** — Semantic Release exports the determined version to GitHub Actions job outputs, and standard Docker actions (`docker/build-push-action`) handle building and pushing.

---

