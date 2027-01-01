# Approach 1: Generate a cache key

### **Approach 1: Generate a cache key**

The cache key should include:

- Original image identity.
- Rotation.
- Crop coordinates.
- Scale.
- Output format and quality.

```javascript
function createCacheKey(file, settings) {
  return JSON.stringify({
    name: file.name,
    size: file.size,
    lastModified: file.lastModified,
    rotation: settings.rotation,
    crop: settings.crop,
    scale: settings.scale,
    format: settings.format,
  });
}
```

