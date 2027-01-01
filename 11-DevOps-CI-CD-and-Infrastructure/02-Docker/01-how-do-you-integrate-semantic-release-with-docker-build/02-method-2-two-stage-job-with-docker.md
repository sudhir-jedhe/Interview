# Method 2: Two-Stage Job with docker/metadata-action

### Method 2: Two-Stage Job with `docker/metadata-action`

If you prefer using official Docker GitHub Actions (`docker/build-push-action` and `docker/metadata-action`) to generate full SemVer flavor tags (`2.4.1`, `2.4`, `2`, `latest`), you can have `@semantic-release/exec` write the new version to `$GITHUB_OUTPUT`.

#### 1. Configuration (`.releaserc.json`)

```json
{
  "branches": ["main"],
  "plugins": [
    "@semantic-release/commit-analyzer",
    "@semantic-release/release-notes-generator",
    [
      "@semantic-release/exec",
      {
        "verifyReleaseCmd": "echo \"new_version=${nextRelease.version}\" >> $GITHUB_OUTPUT && echo \"has_release=true\" >> $GITHUB_OUTPUT"
      }
    ],
    "@semantic-release/github"
  ]
}

```

#### 2. Workflow (`.github/workflows/release-docker.yml`)

```yaml
name: Release & Docker Build

on:
  push:
    branches:
      - main

permissions:
  contents: write
  packages: write

jobs:
  release:
    runs-on: ubuntu-latest
    outputs:
      new_version: ${{ steps.semantic.outputs.new_version }}
      has_release: ${{ steps.semantic.outputs.has_release }}
    steps:
      - name: Checkout
        uses: actions/checkout@v4
        with:
          fetch-depth: 0

      - name: Setup Node
        uses: actions/setup-node@v4
        with:
          node-version: 22

      - name: Install dependencies
        run: npm ci

      - name: Run Semantic Release
        id: semantic
        env:
          GITHUB_TOKEN: ${{ secrets.GITHUB_TOKEN }}
        run: npx semantic-release

  docker:
    needs: release
    if: needs.release.outputs.has_release == 'true'
    runs-on: ubuntu-latest
    steps:
      - name: Checkout
        uses: actions/checkout@v4

      - name: Set up Docker Buildx
        uses: docker/setup-buildx-action@v3

      - name: Log in to Registry
        uses: docker/login-action@v3
        with:
          registry: ghcr.io
          username: ${{ github.actor }}
          password: ${{ secrets.GITHUB_TOKEN }}

      - name: Extract Docker metadata (Tags & Labels)
        id: meta
        uses: docker/metadata-action@v5
        with:
          images: ghcr.io/${{ github.repository }}
          tags: |
            type=raw,value=${{ needs.release.outputs.new_version }}
            type=raw,value=latest

      - name: Build and push Docker image
        uses: docker/build-push-action@v6
        with:
          context: .
          push: true
          tags: ${{ steps.meta.outputs.tags }}
          labels: ${{ steps.meta.outputs.labels }}
          cache-from: type=gha
          cache-to: type=gha,mode=max

```

---

### Tag Mapping Reference

| Calculated Version (`${nextRelease.version}`) | Generated Docker Image Tags |
| --------------------------------------------- | --------------------------- |
| **`1.2.3`**                                   | `ghcr.io/org/app:1.2.3`<br> |

<br>`ghcr.io/org/app:1.2`<br>

<br>`ghcr.io/org/app:1`<br>

<br>`ghcr.io/org/app:latest` |
| **`2.0.0-beta.1`** (Pre-release) | `ghcr.io/org/app:2.0.0-beta.1`<br>

<br>`ghcr.io/org/app:beta` |

---

### Key Best Practices

* **Always use Buildx Cache (`type=gha`):** Caching intermediate Docker layers inside GitHub Actions cuts down build and push duration significantly.
* **Multi-Arch Builds:** When pushing to public registries or cloud infrastructure (AWS Graviton, Apple Silicon, x86 servers), use `--platform linux/amd64,linux/arm64`.
* **Guard against No-Op Runs:** Ensure Docker steps only trigger when `nextRelease` is defined; otherwise, non-code commits (`docs: ...`) would needlessly republish existing images.
