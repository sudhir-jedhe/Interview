# Method 2: Custom Script to Enforce Provenance on Target Packages

### Method 2: Custom Script to Enforce Provenance on Target Packages

If you want your CI build to fail when critical packages lack signed provenance attestations, inspect the package metadata using `npm view`:

#### Step 1: Create a Verification Script (`verify-provenance.mjs`)

```javascript
import { execSync } from 'node:child_process';
import packageJson from './package.json' assert { type: 'json' };

// Specify scopes or exact packages that MUST have provenance
const ENFORCE_PATTERNS = ['@my-org/', 'some-critical-lib'];

const allDeps = {
  ...packageJson.dependencies,
  ...packageJson.devDependencies,
};

let missingCount = 0;

for (const [pkg, version] of Object.entries(allDeps)) {
  const shouldEnforce = ENFORCE_PATTERNS.some((pattern) => pkg.startsWith(pattern));
  if (!shouldEnforce) continue;

  try {
    const rawOutput = execSync(`npm view ${pkg}@${version} dist.attestations --json`, {
      encoding: 'utf-8',
      stdio: ['pipe', 'pipe', 'ignore'],
    }).trim();

    const data = JSON.parse(rawOutput || '{}');
    if (!data.attestations || data.attestations.length === 0) {
      console.error(`❌ Missing provenance: ${pkg}@${version}`);
      missingCount++;
    } else {
      console.log(`✅ Verified provenance: ${pkg}@${version}`);
    }
  } catch {
    console.error(`❌ Failed to verify provenance for ${pkg}@${version}`);
    missingCount++;
  }
}

if (missingCount > 0) {
  console.error(`\nBuild failed: ${missingCount} package(s) missing provenance.`);
  process.exit(1);
}

```

#### Step 2: Add to `package.json`

```json
{
  "scripts": {
    "postinstall": "node verify-provenance.mjs"
  }
}

```

---

