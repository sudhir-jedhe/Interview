# Differentiate between local and global package installation using the CLI

### 8. Differentiate between local and global package installation using the CLI

* **Local (`npm i <pkg>`):** Placed in the project's `./node_modules` directory and recorded in `package.json`. Used for libraries imported directly into application code.
* **Global (`npm i -g <pkg>`):** Placed in the system-wide directory (e.g., `/usr/local/lib/node_modules`), with binaries added to system `$PATH`. Used for CLI developer tooling.

```bash
# Global CLI tool used from any terminal window
npm install -g pm2
pm2 list

# Local dependency accessible only inside this project folder
npm install uuid

```

---

