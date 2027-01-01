# Method 1: Single Job via @semantic-release/exec (Recommended)

### Method 1: Single Job via `@semantic-release/exec` (Recommended)

This approach uses `@semantic-release/exec` to execute shell commands during the release lifecycle. If no release is necessary (e.g., only `docs:` or `chore:` commits), Docker build/push is skipped automatically.

1. **Install @semantic-release/exec:**
Install the exec plugin as a dev dependency:

```bash
npm install --save-dev @semantic-release/exec

```

1. **Configure .releaserc.json:**
Add `@semantic-release/exec` into `.releaserc.json` within the `publishCmd` lifecycle hook.

2. **Configure GitHub Actions Workflow:**
Set up Docker Buildx, authenticate with your container registry, and run Semantic Release.

#### 1. Configuration (`.releaserc.json`)

```json
{
  "branches": ["main"],
  "plugins": [
    "@semantic-release/commit-analyzer",
    "@semantic-release/release-notes-generator",
    [
      "@semantic-release/changelog",
      {
        "changelogFile": "CHANGELOG.md"
      }
    ],
    [
      "@semantic-release/exec",
      {
        "publishCmd": "docker buildx build --platform linux/amd64,linux/arm64 -t ghcr.io/${process.env.IMAGE_NAME}:${nextRelease.version} -t ghcr.io/${process.env.IMAGE_NAME}:latest --push ."
      }
    ],
    [
      "@semantic-release/git",
      {
        "assets": ["CHANGELOG.md", "package.json"],
        "message": "chore(release): ${nextRelease.version} [skip ci]\n\n${nextRelease.notes}"
      }
    ],
    "@semantic-release/github"
  ]
}

```

#### 2. Workflow (`.github/workflows/release-docker.yml`)

```yaml
name: Release & Docker Publish

on:
  push:
    branches:
      - main

permissions:
  contents: write
  packages: write
  issues: write
  pull-requests: write

jobs:
  release:
    runs-on: ubuntu-latest
    env:
      IMAGE_NAME: ${{ github.repository }}
    steps:
      - name: Checkout Source Code
        uses: actions/checkout@v4
        with:
          fetch-depth: 0

      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: 22
          cache: 'npm'

      - name: Set up QEMU (for multi-arch)
        uses: docker/setup-qemu-action@v3

      - name: Set up Docker Buildx
        uses: docker/setup-buildx-action@v3

      - name: Log in to GitHub Container Registry
        uses: docker/login-action@v3
        with:
          registry: ghcr.io
          username: ${{ github.actor }}
          password: ${{ secrets.GITHUB_TOKEN }}

      - name: Install Dependencies
        run: npm ci

      - name: Run Tests
        run: npm test

      - name: Run Semantic Release (Triggers Docker Build & Push on Release)
        env:
          GITHUB_TOKEN: ${{ secrets.GITHUB_TOKEN }}
        run: npx semantic-release

```

---

