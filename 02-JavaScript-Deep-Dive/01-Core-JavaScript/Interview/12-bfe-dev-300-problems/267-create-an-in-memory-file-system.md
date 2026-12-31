# Create an In-Memory File System

### 267. Create an In-Memory File System

Supports hierarchical path navigation, folder creation (`mkdir`), file writing (`writeFile`), and reading (`readFile`).

```javascript
class InMemoryFileSystem {
  constructor() {
    this.root = { type: 'dir', children: new Map() };
  }

  #resolvePath(path) {
    return path.split('/').filter(Boolean);
  }

  mkdir(path) {
    const parts = this.#resolvePath(path);
    let curr = this.root;

    for (const part of parts) {
      if (!curr.children.has(part)) {
        curr.children.set(part, { type: 'dir', children: new Map() });
      }
      curr = curr.children.get(part);
      if (curr.type !== 'dir') {
        throw new Error(`Path collision: ${part} is a file`);
      }
    }
  }

  writeFile(path, content) {
    const parts = this.#resolvePath(path);
    const fileName = parts.pop();
    let curr = this.root;

    for (const part of parts) {
      if (!curr.children.has(part)) {
        curr.children.set(part, { type: 'dir', children: new Map() });
      }
      curr = curr.children.get(part);
      if (curr.type !== 'dir') throw new Error('Invalid directory path');
    }

    curr.children.set(fileName, { type: 'file', content: String(content) });
  }

  readFile(path) {
    const parts = this.#resolvePath(path);
    let curr = this.root;

    for (const part of parts) {
      if (!curr.children || !curr.children.has(part)) {
        throw new Error('File not found');
      }
      curr = curr.children.get(part);
    }

    if (curr.type !== 'file') throw new Error('Path is a directory, not a file');
    return curr.content;
  }
}

```

---

