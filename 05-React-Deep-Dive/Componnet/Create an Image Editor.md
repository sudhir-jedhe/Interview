# **React Image Editor – Crop, Rotate & Scale with Web Workers**

Let's build a practical image editor using **React, HTML Canvas, Web Workers, and OffscreenCanvas**.

The key architectural requirement is that large image-processing operations should not block the browser's main thread. We'll move the final image transformation and export into a Web Worker.

## **1. Features to implement**

**Crop image**

Adjust crop position and dimensions.

**Rotate image**

Rotate in 90-degree increments.

**Scale image**

Control exported image dimensions.

**Export image**

Download processed PNG or JPEG.

**Web Worker**

Process large images off the main thread.

**Live preview**

Preview transformations before exporting.

## **2. Architecture**

**React UI – Main Thread**

Upload · Crop controls · Rotate · Scale · Preview

Send image Blob + transformation settings

**Web Worker**

Decode image · Rotate · Crop · Scale · Render

Return processed Blob

**React UI**

Display result · Download image

### **Project structure**

```plaintext
image-editor/
│
├── src/
│   ├── components/
│   │   ├── ImageEditor.jsx
│   │   ├── ImagePreview.jsx
│   │   └── EditorControls.jsx
│   │
│   ├── workers/
│   │   └── image.worker.js
│   │
│   ├── hooks/
│   │   └── useImageProcessor.js
│   │
│   ├── App.jsx
│   └── index.css
│
└── package.json
```

We'll use Vite so the worker can be imported as a module using `new Worker(new URL(...), { type: "module" })`.

## **3. Web Worker – Image processing engine**

This is the most important part.

Create `src/workers/image.worker.js`.

The worker will:

1. Decode the uploaded image.
2. Rotate it using Canvas transformations.
3. Apply crop coordinates.
4. Scale the cropped image.
5. Convert the final canvas into a Blob.
6. Send the Blob back to React.

```javascript
self.onmessage = async (event) => {
  const { blob, rotation, crop, scale, format, quality } = event.data;

  let bitmap;

  try {
    // 1. Decode image inside the worker
    bitmap = await createImageBitmap(blob);

    const radians = (rotation * Math.PI) / 180;

    const sin = Math.abs(Math.sin(radians));
    const cos = Math.abs(Math.cos(radians));

    // 2. Calculate rotated dimensions
    const rotatedWidth = Math.ceil(bitmap.width * cos + bitmap.height * sin);

    const rotatedHeight = Math.ceil(bitmap.width * sin + bitmap.height * cos);

    // 3. Rotate image
    const rotatedCanvas = new OffscreenCanvas(rotatedWidth, rotatedHeight);

    const rotatedCtx = rotatedCanvas.getContext("2d");

    rotatedCtx.translate(rotatedWidth / 2, rotatedHeight / 2);

    rotatedCtx.rotate(radians);

    rotatedCtx.drawImage(bitmap, -bitmap.width / 2, -bitmap.height / 2);

    // 4. Calculate crop dimensions
    const cropX = Math.floor((rotatedWidth * crop.x) / 100);

    const cropY = Math.floor((rotatedHeight * crop.y) / 100);

    const cropWidth = Math.max(
      1,
      Math.min(
        rotatedWidth - cropX,
        Math.round((rotatedWidth * crop.width) / 100),
      ),
    );

    const cropHeight = Math.max(
      1,
      Math.min(
        rotatedHeight - cropY,
        Math.round((rotatedHeight * crop.height) / 100),
      ),
    );

    // 5. Apply scaling
    const outputWidth = Math.max(1, Math.round(cropWidth * scale));

    const outputHeight = Math.max(1, Math.round(cropHeight * scale));

    const outputCanvas = new OffscreenCanvas(outputWidth, outputHeight);

    const outputCtx = outputCanvas.getContext("2d");

    outputCtx.imageSmoothingEnabled = true;
    outputCtx.imageSmoothingQuality = "high";

    // 6. Crop and scale
    outputCtx.drawImage(
      rotatedCanvas,
      cropX,
      cropY,
      cropWidth,
      cropHeight,
      0,
      0,
      outputWidth,
      outputHeight,
    );

    // 7. Export image
    const outputBlob = await outputCanvas.convertToBlob({
      type: format,
      quality,
    });

    // 8. Return result
    self.postMessage({
      success: true,
      blob: outputBlob,
      width: outputWidth,
      height: outputHeight,
    });
  } catch (error) {
    self.postMessage({
      success: false,
      error: error.message,
    });
  } finally {
    bitmap?.close();
  }
};
```

**Why OffscreenCanvas?**

Unlike a regular HTML Canvas, `OffscreenCanvas` can be used inside a Web Worker. This allows image rendering and export to happen independently of the main UI thread.

## **4. Create a reusable image-processing hook**

Create `src/hooks/useImageProcessor.js`.

This hook manages communication between React and the Web Worker.

```javascript
import { useCallback, useRef, useState } from "react";

export function useImageProcessor() {
  const workerRef = useRef(null);

  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState(null);

  const processImage = useCallback((blob, settings) => {
    return new Promise((resolve, reject) => {
      // Terminate previous worker if one exists
      workerRef.current?.terminate();

      const worker = new Worker(
        new URL("../workers/image.worker.js", import.meta.url),
        { type: "module" },
      );

      workerRef.current = worker;

      setProcessing(true);
      setError(null);

      worker.onmessage = (event) => {
        const result = event.data;

        worker.terminate();
        workerRef.current = null;

        setProcessing(false);

        if (result.success) {
          resolve(result);
        } else {
          setError(result.error);
          reject(new Error(result.error));
        }
      };

      worker.onerror = (event) => {
        worker.terminate();
        workerRef.current = null;

        setProcessing(false);

        const err = new Error(event.message || "Image processing failed");

        setError(err.message);
        reject(err);
      };

      worker.postMessage({
        blob,
        ...settings,
      });
    });
  }, []);

  const cancelProcessing = useCallback(() => {
    workerRef.current?.terminate();
    workerRef.current = null;
    setProcessing(false);
  }, []);

  return {
    processImage,
    cancelProcessing,
    processing,
    error,
  };
}
```

Notice that each export uses a dedicated worker instance. This makes cancellation straightforward.

## **5. Build the React Image Editor**

Create `src/App.jsx`.

This component handles:

- File upload.
- Image preview.
- Rotation.
- Crop controls.
- Scaling.
- Export.
- Download.

```javascript
import React, { useEffect, useRef, useState } from "react";

import { useImageProcessor } from "./hooks/useImageProcessor";
import "./index.css";

const INITIAL_CROP = {
  x: 0,
  y: 0,
  width: 100,
  height: 100,
};

export default function App() {
  const canvasRef = useRef(null);
  const bitmapRef = useRef(null);
  const downloadUrlRef = useRef(null);

  const [file, setFile] = useState(null);
  const [rotation, setRotation] = useState(0);
  const [scale, setScale] = useState(1);
  const [crop, setCrop] = useState(INITIAL_CROP);
  const [format, setFormat] = useState("image/png");
  const [result, setResult] = useState(null);

  const { processImage, cancelProcessing, processing, error } =
    useImageProcessor();

  // Decode image for lightweight preview
  useEffect(() => {
    if (!file) return;

    let active = true;
    let bitmap;

    createImageBitmap(file)
      .then((image) => {
        bitmap = image;

        if (active) {
          bitmapRef.current = image;
          setRotation(0);
          setScale(1);
          setCrop(INITIAL_CROP);
        } else {
          image.close();
        }
      })
      .catch(console.error);

    return () => {
      active = false;

      bitmap?.close();

      if (bitmapRef.current === bitmap) {
        bitmapRef.current = null;
      }
    };
  }, [file]);

  // Draw lightweight preview
  useEffect(() => {
    const bitmap = bitmapRef.current;
    const canvas = canvasRef.current;

    if (!bitmap || !canvas) return;

    const radians = (rotation * Math.PI) / 180;

    const cos = Math.abs(Math.cos(radians));
    const sin = Math.abs(Math.sin(radians));

    const width = Math.ceil(bitmap.width * cos + bitmap.height * sin);

    const height = Math.ceil(bitmap.width * sin + bitmap.height * cos);

    // Limit preview resolution
    const previewScale = Math.min(1, 900 / width, 600 / height);

    const rotatedWidth = Math.max(1, Math.round(width * previewScale));

    const rotatedHeight = Math.max(1, Math.round(height * previewScale));

    const preview = document.createElement("canvas");

    preview.width = rotatedWidth;
    preview.height = rotatedHeight;

    const ctx = preview.getContext("2d");

    ctx.translate(rotatedWidth / 2, rotatedHeight / 2);

    ctx.rotate(radians);

    ctx.drawImage(
      bitmap,
      (-bitmap.width * previewScale) / 2,
      (-bitmap.height * previewScale) / 2,
      bitmap.width * previewScale,
      bitmap.height * previewScale,
    );

    const x = Math.floor((rotatedWidth * crop.x) / 100);

    const y = Math.floor((rotatedHeight * crop.y) / 100);

    const w = Math.max(
      1,
      Math.min(rotatedWidth - x, Math.round((rotatedWidth * crop.width) / 100)),
    );

    const h = Math.max(
      1,
      Math.min(
        rotatedHeight - y,
        Math.round((rotatedHeight * crop.height) / 100),
      ),
    );

    canvas.width = Math.max(1, Math.round(w * scale));
    canvas.height = Math.max(1, Math.round(h * scale));

    const previewCtx = canvas.getContext("2d");

    previewCtx.imageSmoothingEnabled = true;
    previewCtx.imageSmoothingQuality = "high";

    previewCtx.drawImage(
      preview,
      x,
      y,
      w,
      h,
      0,
      0,
      canvas.width,
      canvas.height,
    );
  }, [file, rotation, crop, scale]);

  // Update crop while keeping it inside the image
  function updateCrop(key, value) {
    setCrop((previous) => {
      const next = {
        ...previous,
        [key]: value,
      };

      if (key === "width") {
        next.x = Math.min(next.x, 100 - next.width);
      }

      if (key === "height") {
        next.y = Math.min(next.y, 100 - next.height);
      }

      if (key === "x") {
        next.width = Math.min(next.width, 100 - next.x);
      }

      if (key === "y") {
        next.height = Math.min(next.height, 100 - next.y);
      }

      return next;
    });
  }

  function rotateImage(direction) {
    setRotation((previous) => (previous + direction + 360) % 360);
  }

  // Process final image in Web Worker
  async function exportImage() {
    if (!file) return;

    try {
      if (downloadUrlRef.current) {
        URL.revokeObjectURL(downloadUrlRef.current);
        downloadUrlRef.current = null;
      }

      setResult(null);

      const processed = await processImage(file, {
        rotation,
        crop,
        scale,
        format,
        quality: 0.92,
      });

      const url = URL.createObjectURL(processed.blob);

      downloadUrlRef.current = url;

      setResult({
        url,
        width: processed.width,
        height: processed.height,
      });
    } catch (err) {
      console.error(err);
    }
  }

  useEffect(() => {
    return () => {
      cancelProcessing();

      if (downloadUrlRef.current) {
        URL.revokeObjectURL(downloadUrlRef.current);
      }
    };
  }, [cancelProcessing]);

  return (
    <div className="editor">
      <header>
        <h1>React Image Editor</h1>
        <p>Crop, rotate, scale and export images</p>
      </header>

      <section className="upload">
        <input
          type="file"
          accept="image/*"
          onChange={(e) => {
            const selected = e.target.files?.[0];

            if (selected) {
              setFile(selected);
              setResult(null);
            }

            e.target.value = "";
          }}
        />
      </section>

      {file && (
        <div className="workspace">
          <section className="preview">
            <h2>Image Preview</h2>

            <canvas ref={canvasRef} />
          </section>

          <section className="controls">
            <h2>Image Controls</h2>

            <div className="control-group">
              <label>Rotation: {rotation}°</label>

              <button onClick={() => rotateImage(-90)}>Rotate Left ↶</button>

              <button onClick={() => rotateImage(90)}>Rotate Right ↷</button>
            </div>

            <div className="control-group">
              <label>Crop X: {crop.x}%</label>

              <input
                type="range"
                min="0"
                max={100 - crop.width}
                value={crop.x}
                onChange={(e) => updateCrop("x", Number(e.target.value))}
              />
            </div>

            <div className="control-group">
              <label>Crop Y: {crop.y}%</label>

              <input
                type="range"
                min="0"
                max={100 - crop.height}
                value={crop.y}
                onChange={(e) => updateCrop("y", Number(e.target.value))}
              />
            </div>

            <div className="control-group">
              <label>Crop Width: {crop.width}%</label>

              <input
                type="range"
                min="1"
                max="100"
                value={crop.width}
                onChange={(e) => updateCrop("width", Number(e.target.value))}
              />
            </div>

            <div className="control-group">
              <label>Crop Height: {crop.height}%</label>

              <input
                type="range"
                min="1"
                max="100"
                value={crop.height}
                onChange={(e) => updateCrop("height", Number(e.target.value))}
              />
            </div>

            <div className="control-group">
              <label>Scale: {scale.toFixed(2)}x</label>

              <input
                type="range"
                min="0.25"
                max="2"
                step="0.05"
                value={scale}
                onChange={(e) => setScale(Number(e.target.value))}
              />
            </div>

            <div className="control-group">
              <label>Export format</label>

              <select
                value={format}
                onChange={(e) => setFormat(e.target.value)}
              >
                <option value="image/png">PNG</option>
                <option value="image/jpeg">JPEG</option>
                <option value="image/webp">WebP</option>
              </select>
            </div>

            <button
              className="primary"
              onClick={exportImage}
              disabled={processing}
            >
              {processing ? "Processing..." : "Export Image"}
            </button>

            {processing && (
              <button onClick={cancelProcessing}>Cancel Processing</button>
            )}

            {error && <p className="error">{error}</p>}
          </section>
        </div>
      )}

      {result && (
        <section className="result">
          <h2>Export Successful</h2>

          <p>
            Dimensions: {result.width} × {result.height}
          </p>

          <img src={result.url} alt="Processed result" />

          <a
            href={result.url}
            download={`edited-image.${format.split("/")[1]}`}
          >
            Download Image
          </a>
        </section>
      )}
    </div>
  );
}
```

## **6. Add the editor styling**

Create `src/index.css`.

```css
* {
  box-sizing: border-box;
}

body {
  margin: 0;
  font-family: Arial, sans-serif;
  background: #f3f4f6;
  color: #222;
}

.editor {
  max-width: 1200px;
  margin: 30px auto;
  padding: 24px;
}

header {
  margin-bottom: 25px;
}

header h1 {
  margin-bottom: 5px;
}

.workspace {
  display: grid;
  grid-template-columns: 1.5fr 1fr;
  gap: 25px;
  margin-top: 25px;
}

.preview,
.controls,
.result {
  background: white;
  border-radius: 12px;
  padding: 20px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.06);
}

.preview canvas {
  display: block;
  max-width: 100%;
  max-height: 550px;
  margin: 20px auto;
  object-fit: contain;
  background: repeating-conic-gradient(#ddd 0% 25%, white 0% 50%) 0 0 / 20px
    20px;
}

.control-group {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-bottom: 20px;
}

input[type="range"] {
  width: 100%;
}

button,
select {
  padding: 10px 14px;
  margin: 4px;
  border-radius: 6px;
  border: 1px solid #ccc;
  cursor: pointer;
}

button.primary {
  width: 100%;
  background: #2563eb;
  color: white;
  border: none;
  margin-top: 15px;
}

button:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.result {
  margin-top: 25px;
}

.result img {
  display: block;
  max-width: 100%;
  max-height: 400px;
  margin-bottom: 15px;
}

.result a {
  display: inline-block;
  background: #16a34a;
  color: white;
  padding: 12px 20px;
  border-radius: 6px;
  text-decoration: none;
}

.error {
  color: #dc2626;
}

@media (max-width: 768px) {
  .workspace {
    grid-template-columns: 1fr;
  }
}
```

## **7. Important preview initialization fix**

The image decoding is asynchronous. Add a state variable to ensure the preview redraws after decoding finishes.

In `App.jsx`, add:

```javascript
const [imageReady, setImageReady] = useState(false);
```

Inside the image-loading effect:

```javascript
useEffect(() => {
  if (!file) return;

  let active = true;
  let bitmap;

  setImageReady(false);

  createImageBitmap(file)
    .then((image) => {
      bitmap = image;

      if (active) {
        bitmapRef.current = image;
        setRotation(0);
        setScale(1);
        setCrop(INITIAL_CROP);
        setImageReady(true);
      } else {
        image.close();
      }
    })
    .catch(console.error);

  return () => {
    active = false;
    bitmap?.close();

    if (bitmapRef.current === bitmap) {
      bitmapRef.current = null;
    }
  };
}, [file]);
```

Then update the preview effect dependency:

```javascript
}, [file, imageReady, rotation, crop, scale]);
```

This ensures the preview renders after the bitmap is ready.

## **8. Run the application**

Create the project:

```bash
npm create vite@latest image-editor -- --template react

cd image-editor

npm install

npm run dev
```

No external image-processing library is required.

## **9. Main thread vs Web Worker**

This is an important senior-level concept.

| Operation                  | Execution   |
| -------------------------- | ----------- |
| File selection             | Main thread |
| Image decoding for preview | Main thread |
| Lightweight preview        | Main thread |
| Crop settings              | Main thread |
| Rotation settings          | Main thread |
| Final image decoding       | Web Worker  |
| Full-resolution rotation   | Web Worker  |
| Final crop                 | Web Worker  |
| Image scaling              | Web Worker  |
| Blob generation            | Web Worker  |
| Download                   | Main thread |

Expected benefit

&#x20;Large image transformations won't occupy the main thread while the worker is processing.

## **10. Important interview questions**

1. Why should image processing happen inside a Web Worker?
2. What is the difference between Web Workers and Service Workers?
3. Can a Web Worker directly access the DOM?
4. What is OffscreenCanvas?
5. How do you transfer image data between the main thread and worker?
6. What is the difference between `ImageBitmap`, `Blob`, and `ImageData`?
7. How would you cancel an ongoing worker operation?
8. How would you handle multiple image uploads concurrently?
9. How would you prevent memory leaks caused by Object URLs?
10. How would you implement undo/redo functionality?
11. How would you implement draggable crop boundaries?
12. How would you process a 50 MB image without freezing the UI?

### **Key interview concepts**

| API                     | Purpose                            |
| ----------------------- | ---------------------------------- |
| `Worker`                | Background JavaScript execution    |
| `OffscreenCanvas`       | Canvas processing outside the DOM  |
| `createImageBitmap()`   | Efficient image decoding           |
| `drawImage()`           | Crop, rotate and scale             |
| `convertToBlob()`       | Export processed image             |
| `URL.createObjectURL()` | Display downloadable result        |
| `terminate()`           | Stop worker execution              |
| `postMessage()`         | Main thread ↔ worker communication |

**Production considerations:**

- Check browser support for OffscreenCanvas and provide a fallback.
- Validate file type and maximum file size.
- Limit output dimensions to avoid excessive memory usage.
- Revoke Object URLs when no longer needed.
- For multiple simultaneous jobs, use a worker pool rather than creating unlimited workers.
- For undo/redo, maintain transformation history rather than repeatedly processing the original image.
- The current crop interface uses percentage sliders; draggable crop handles would be a useful next enhancement.

**Senior React takeaway:** The main design principle is to keep React responsible for UI state and user interactions, while the Web Worker handles CPU-intensive image transformations. This separation improves responsiveness, maintainability, and scalability.

# **Senior React Interview: Web Workers & Image Processing**

These questions are based on the React image editor we discussed. Below are practical answers with real-world examples and important interview points.

## **1. Why should image processing happen inside a Web Worker?**

Image processing involves CPU-intensive operations such as:

- Resizing large images.
- Rotating images.
- Cropping images.
- Applying filters.
- Encoding images into PNG, JPEG, or WebP.

If these operations run on the main thread, they can block the browser's event loop and make the UI unresponsive.

**Solution:** Move heavy processing into a Web Worker.

```javascript
// Main thread
const worker = new Worker(new URL("./image.worker.js", import.meta.url), {
  type: "module",
});

worker.postMessage({
  action: "resize",
  width: 800,
  height: 600,
});
```

```javascript
// image.worker.js
self.onmessage = (event) => {
  const { action, width, height } = event.data;

  if (action === "resize") {
    // Perform image processing here.
    self.postMessage({
      success: true,
      width,
      height,
    });
  }
};
```

**Interview point:** Web Workers improve responsiveness, not necessarily processing speed. They allow the main thread to continue rendering and responding to user interactions.

## **2. Difference between Web Workers and Service Workers**

| Feature              | Web Worker                | Service Worker                 |
| -------------------- | ------------------------- | ------------------------------ |
| Purpose              | Background computation    | Network and offline management |
| Lifetime             | Usually tied to its owner | Browser-managed lifecycle      |
| DOM access           | No                        | No                             |
| Communication        | `postMessage`             | `postMessage`                  |
| Network interception | No                        | Yes, using Fetch events        |
| Caching              | Not built in              | Cache API                      |
| Typical use          | Image processing          | Offline support, PWA           |

**Example:**

- Web Worker: Resize a 50 MB image.
- Service Worker: Cache application assets and support offline browsing.

**Interview point:** A Service Worker acts as a programmable network proxy, whereas a Web Worker performs background computation.

## **3. Can a Web Worker directly access the DOM?**

No.

A Web Worker runs in a separate JavaScript execution context and does not have access to browser DOM APIs such as:

```javascript
document.querySelector();
window.alert();
document.createElement();
```

However, it can communicate with the main thread using messages.

```javascript
// Main thread
worker.postMessage({
  status: "processing",
});

// Worker
self.onmessage = (event) => {
  self.postMessage({
    status: "completed",
  });
};
```

The React component receives the response and updates the UI.

```javascript
worker.onmessage = (event) => {
  setStatus(event.data.status);
};
```

**Interview point:** Workers cannot manipulate React components or DOM elements directly. They can use APIs available in worker contexts, including `fetch`, `createImageBitmap`, and `OffscreenCanvas` where supported.

## **4. What is OffscreenCanvas?**

`OffscreenCanvas` allows canvas rendering and image processing outside the DOM.

Normally, canvas operations happen on the main thread:

```javascript
const canvas = document.createElement("canvas");
const ctx = canvas.getContext("2d");
```

With `OffscreenCanvas`, we can perform rendering inside a Web Worker.

```javascript
// Worker
const canvas = new OffscreenCanvas(800, 600);

const ctx = canvas.getContext("2d");

ctx.fillStyle = "blue";
ctx.fillRect(0, 0, 800, 600);

const blob = await canvas.convertToBlob({
  type: "image/png",
});

self.postMessage({ blob });
```

**Real-world use cases:**

- Image editors.
- Video processing.
- Chart rendering.
- Canvas-based games.
- Large image transformations.

**Interview point:** OffscreenCanvas helps move canvas rendering work away from the main thread. Browser support should be checked before using it.

## **5. How do you transfer image data between the main thread and worker?**

There are several approaches.

**Approach 1: Send a Blob**

```javascript
const blob = file;

worker.postMessage({ blob });
```

The structured clone mechanism allows the Blob to be shared without manually transferring its underlying buffer.

**Approach 2: Transfer an ArrayBuffer**

```javascript
const buffer = await file.arrayBuffer();

worker.postMessage({ buffer }, [buffer]);
```

The ArrayBuffer is transferred rather than copied. The original buffer becomes detached from the main thread.

**Approach 3: Transfer an ImageBitmap**

```javascript
const bitmap = await createImageBitmap(file);

worker.postMessage({ bitmap }, [bitmap]);
```

**Interview point:** Transferable objects help avoid expensive memory copies. Use them when transferring large binary data.

## **6. Difference between ImageBitmap, Blob, and ImageData**

| Feature      | ImageBitmap           | Blob            | ImageData          |
| ------------ | --------------------- | --------------- | ------------------ |
| Represents   | Decoded image         | Raw file data   | Pixel data         |
| Decoded      | Yes                   | No              | Yes                |
| Pixel access | No direct pixel array | No              | Yes                |
| Typical use  | Drawing               | Upload/download | Pixel manipulation |
| Transferable | Yes                   | No              | Yes                |

### **ImageBitmap**

An efficient representation of a decoded image.

```javascript
const bitmap = await createImageBitmap(file);

ctx.drawImage(bitmap, 0, 0);
```

### **Blob**

Represents immutable binary data.

```javascript
const blob = new Blob(["Hello"], { type: "text/plain" });
```

Useful for image export and downloads.

### **ImageData**

Contains actual pixel information in an RGBA array.

```javascript
const imageData = ctx.getImageData(0, 0, 100, 100);

console.log(imageData.data);
```

Useful for:

- Applying filters.
- Changing individual pixels.
- Image analysis.

**Interview point:** Prefer ImageBitmap for efficient drawing, Blob for file handling, and ImageData when individual pixel manipulation is required.

## **7. How would you cancel an ongoing worker operation?**

There are two common approaches.

**Approach 1: Terminate the worker**

```javascript
worker.terminate();
```

This immediately stops the worker. It cannot be reused, so create a new worker for the next operation.

**Approach 2: Cooperative cancellation**

Send a cancellation message:

```javascript
worker.postMessage({
  action: "cancel",
  jobId: 101,
});
```

Worker:

```javascript
let cancelledJobs = new Set();

self.onmessage = (event) => {
  const { action, jobId } = event.data;

  if (action === "cancel") {
    cancelledJobs.add(jobId);
  }
};
```

For cooperative cancellation, the processing function must periodically check the cancellation state.

```javascript
async function processImage(jobId) {
  for (let i = 0; i < 100; i++) {
    if (cancelledJobs.has(jobId)) {
      cancelledJobs.delete(jobId);
      return;
    }

    // Process a small chunk.
    await new Promise((resolve) => setTimeout(resolve, 0));
  }

  self.postMessage({
    jobId,
    status: "completed",
  });
}
```

**Important:** A worker cannot process a cancellation message while executing one long, uninterrupted synchronous operation. Break the work into chunks or use termination.

## **8. How would you handle multiple image uploads concurrently?**

I would use a job queue and a worker pool.

Instead of creating an unlimited number of workers, I would create a fixed number of workers and distribute image-processing jobs among them.

**Worker pool architecture**

**React application**

Upload 5 images

**Job queue**

Image 1 · Image 2 · Image 3 · Image 4 · Image 5

Worker 1

Worker 2

Worker 3

Workers pick up the next job when available.

Example worker-pool concept:

```javascript
const MAX_WORKERS = 3;

const workers = Array.from(
  { length: MAX_WORKERS },
  () =>
    new Worker(new URL("./image.worker.js", import.meta.url), {
      type: "module",
    }),
);

const queue = [];

function addImageJob(file) {
  queue.push(file);
  processQueue();
}

function processQueue() {
  workers.forEach((worker) => {
    if (worker.busy || queue.length === 0) {
      return;
    }

    const file = queue.shift();

    worker.busy = true;

    worker.postMessage({ file });
  });
}
```

The worker's completion handler should mark it as available and call `processQueue()` again.

**Interview point:** Use bounded concurrency, track job IDs and statuses, and handle worker errors and cancellation.

## **9. How would you prevent memory leaks caused by Object URLs?**

When we create an Object URL, the browser retains a reference to the underlying Blob until the URL is revoked.

```javascript
const url = URL.createObjectURL(blob);
```

If we repeatedly create Object URLs without releasing them, memory usage can grow.

**Solution:**

```javascript
const url = URL.createObjectURL(blob);

setPreviewUrl(url);
```

Cleanup using `useEffect`:

```javascript
useEffect(() => {
  if (!previewUrl) return;

  return () => {
    URL.revokeObjectURL(previewUrl);
  };
}, [previewUrl]);
```

For downloads:

```javascript
const url = URL.createObjectURL(blob);

const link = document.createElement("a");
link.href = url;
link.download = "processed-image.png";
link.click();

setTimeout(() => {
  URL.revokeObjectURL(url);
}, 1000);
```

Also remember to release decoded image resources:

```javascript
bitmap.close();
```

**Interview point:** Clean up Object URLs, ImageBitmap instances, event listeners, and workers when they are no longer required.

## **10. How would you implement undo/redo functionality?**

I would use a history stack to store image transformation states.

For example:

```javascript
const initialState = {
  rotation: 0,
  scale: 1,
  crop: {
    x: 0,
    y: 0,
    width: 100,
    height: 100,
  },
};
```

History structure:

```javascript
const history = [
  { rotation: 0, scale: 1 },
  { rotation: 90, scale: 1 },
  { rotation: 90, scale: 1.5 },
];
```

React implementation:

```javascript
const [history, setHistory] = useState([{ rotation: 0, scale: 1 }]);

const [index, setIndex] = useState(0);

const currentState = history[index];

function updateState(newState) {
  const nextHistory = history.slice(0, index + 1);

  nextHistory.push(newState);

  setHistory(nextHistory);
  setIndex(nextHistory.length - 1);
}

function undo() {
  setIndex((i) => Math.max(0, i - 1));
}

function redo() {
  setIndex((i) => Math.min(history.length - 1, i + 1));
}
```

**Interview point:** Store transformation metadata instead of duplicating the entire image after every operation. Re-render the image from the original source using the selected state.

This is more memory-efficient.

## **11. How would you implement draggable crop boundaries?**

I would use pointer events.

The user should be able to drag the crop rectangle using its edges or corner handles.

[Image Cropper Online – Crop Image & Crop Photos Online](https://images.openai.com/static-rsc-4/bOs-7o0N3hW2KtE-BNzH8__Me6BgUGfAhd0Stlb1HHQHhXQJ4IjIa5PUAMrn_S-yCRN0iodvbv7k6A8M_GOfSZPsnU-Hej_G55T4ktDiy32h0i3GDRCKu5Roqa_BQkh9TwRuqLNzyNdwNVU-nTY9czZeyECAq0m0jLK0htH0YDw?purpose=inline)

[photocut.net](https://photocut.net/tools/crop-image?utm_source=chatgpt.com)

Basic React example:

```javascript
const [crop, setCrop] = useState({
  x: 50,
  y: 50,
  width: 200,
  height: 150,
});

const [dragging, setDragging] = useState(false);

function handlePointerDown(event) {
  event.currentTarget.setPointerCapture(event.pointerId);

  setDragging(true);
}

function handlePointerMove(event) {
  if (!dragging) return;

  const rect = event.currentTarget.getBoundingClientRect();

  const x = event.clientX - rect.left;
  const y = event.clientY - rect.top;

  setCrop((previous) => ({
    ...previous,
    x: Math.max(0, Math.min(x, rect.width - previous.width)),
    y: Math.max(0, Math.min(y, rect.height - previous.height)),
  }));
}

function handlePointerUp() {
  setDragging(false);
}
```

```javascript
<div
  className="crop-area"
  onPointerMove={handlePointerMove}
  onPointerUp={handlePointerUp}
>
  <div
    className="crop-box"
    style={{
      left: crop.x,
      top: crop.y,
      width: crop.width,
      height: crop.height,
    }}
    onPointerDown={handlePointerDown}
  />
</div>
```

For a production implementation:

- Add separate corner and edge handles.
- Support moving and resizing.
- Maintain minimum crop dimensions.
- Prevent crop boundaries from exceeding the image.
- Convert preview coordinates into original image coordinates.
- Support touch and mouse through Pointer Events.

**Interview point:** The preview might be scaled down, so crop coordinates must be converted back to the original image dimensions before processing.

## **12. How would you process a 50 MB image without freezing the UI?**

I would combine several optimization techniques.

1. **Web Worker:** Move CPU-intensive processing off the main thread.
2. **OffscreenCanvas:** Perform canvas operations inside the worker.
3. **ImageBitmap:** Decode images into a representation suitable for drawing.
4. **Transferable objects:** Avoid unnecessary binary data copies.
5. **Downscaled preview:** Show a smaller preview instead of rendering the full-resolution image on every interaction.
6. **Chunk processing:** Break expensive work into smaller tasks when possible.
7. **Memory management:** Close ImageBitmap instances and revoke Object URLs.
8. **Concurrency limits:** Avoid processing too many large images simultaneously.

Example:

```javascript
// Main thread
async function processLargeImage(file) {
  const bitmap = await createImageBitmap(file);

  worker.postMessage({ bitmap }, [bitmap]);
}
```

```javascript
// Worker
self.onmessage = async (event) => {
  const { bitmap } = event.data;

  try {
    const canvas = new OffscreenCanvas(bitmap.width, bitmap.height);

    const ctx = canvas.getContext("2d");

    ctx.drawImage(bitmap, 0, 0);

    const result = await canvas.convertToBlob({
      type: "image/webp",
      quality: 0.85,
    });

    self.postMessage({ result });
  } finally {
    bitmap.close();
  }
};
```

**Important:** A 50 MB compressed image can require considerably more memory after decoding. For example, a 6000 × 4000 RGBA image needs approximately 96 MB for its pixel buffer alone.

## **Senior React interview: Key concepts to remember**

| Topic           | Important concept                        |
| --------------- | ---------------------------------------- |
| Web Worker      | Main-thread responsiveness               |
| Service Worker  | Offline support and network interception |
| OffscreenCanvas | Background canvas rendering              |
| ImageBitmap     | Decoded image representation             |
| Blob            | Binary file data                         |
| ImageData       | Pixel-level manipulation                 |
| Transferable    | Avoid unnecessary copies                 |
| Cancellation    | Termination or cooperative cancellation  |
| Worker Pool     | Controlled concurrency                   |
| Object URL      | Explicit cleanup                         |
| Undo/Redo       | History stack                            |
| Crop Editor     | Pointer events and coordinate conversion |
| Large Images    | Memory and processing optimization       |

## **Follow-up questions for a senior developer**

Try answering these without looking at the solutions:

1. What happens if a worker crashes while processing an image?
2. How would you prevent an older image-processing result from overwriting a newer result?
3. How would you implement progress reporting from a worker?
4. How would you support image rotation at arbitrary angles such as 45°?
5. How would you maintain crop accuracy after rotation and scaling?
6. How would you implement undo/redo without storing every image copy?
7. How would you support browsers that don't support OffscreenCanvas?
8. How would you avoid processing the same image multiple times?

These follow-ups are particularly useful for a senior React developer interview because they test architecture, performance, memory management, and concurrency—not just React syntax.

# **Senior React Interview: Advanced Web Worker Scenarios**

Let's answer these using our image editor application, with practical React and JavaScript examples.

## **1. What happens if a worker crashes while processing an image?**

A worker can fail because of:

- Unhandled JavaScript exceptions.
- Out-of-memory errors.
- Invalid image data.
- Browser resource limitations.

The main thread can listen for worker errors using `onerror` and `onmessageerror`.

**Example:**

```javascript
const worker = new Worker(new URL("./image.worker.js", import.meta.url), {
  type: "module",
});

worker.onerror = (event) => {
  console.error("Worker failed:", event.message);

  setError("Image processing failed.");
  setProcessing(false);

  worker.terminate();
};

worker.onmessageerror = (event) => {
  console.error("Message could not be deserialized:", event);

  setError("Unable to receive worker response.");
  setProcessing(false);

  worker.terminate();
};
```

Worker:

```javascript
self.onmessage = async (event) => {
  try {
    const result = await processImage(event.data);

    self.postMessage({
      success: true,
      result,
    });
  } catch (error) {
    self.postMessage({
      success: false,
      error: error.message,
    });
  }
};
```

**Senior-level consideration:**

- Mark the current job as failed.
- Release resources.
- Retry only when appropriate.
- Recreate the worker if necessary.
- Provide a main-thread fallback if supported by the application architecture.

Remember: `onerror` handles uncaught worker errors; errors caught and reported through `postMessage` need separate application-level handling.

## **2. How would you prevent an older image-processing result from overwriting a newer result?**

This is a race condition.

**Real-world scenario:**

1. User uploads Image A.
2. Processing Image A takes 5 seconds.
3. User uploads Image B.
4. Processing Image B takes 1 second.
5. Image B finishes first.
6. Image A finishes later and incorrectly replaces Image B.

**Solution: Use job IDs or request IDs.**

Main thread:

```javascript
const latestJobId = useRef(0);

function processImage(file) {
  const jobId = ++latestJobId.current;

  worker.postMessage({
    jobId,
    file,
  });
}

worker.onmessage = (event) => {
  const { jobId, result } = event.data;

  if (jobId !== latestJobId.current) {
    return;
  }

  setProcessedImage(result);
};
```

Worker:

```javascript
self.onmessage = async (event) => {
  const { jobId, file } = event.data;

  const result = await processImageFile(file);

  self.postMessage({
    jobId,
    result,
  });
};
```

**Interview point:** Request IDs ensure that only the latest request updates the UI.

For multiple independent images, maintain a separate latest job ID per image rather than one global ID.

## **3. How would you implement progress reporting from a worker?**

Use `postMessage()` to send progress updates from the worker to the main thread.

Worker:

```javascript
self.onmessage = async (event) => {
  const { jobId, file } = event.data;

  for (let progress = 0; progress <= 100; progress += 10) {
    // Simulate a processing stage.
    await new Promise((resolve) => setTimeout(resolve, 100));

    self.postMessage({
      jobId,
      type: "progress",
      progress,
    });
  }

  self.postMessage({
    jobId,
    type: "completed",
    progress: 100,
  });
};
```

React:

```javascript
const [progress, setProgress] = useState(0);

worker.onmessage = (event) => {
  const { type, progress: value } = event.data;

  if (type === "progress") {
    setProgress(value);
  }

  if (type === "completed") {
    setProgress(100);
  }
};
```

Display progress:

```javascript
<progress value={progress} max="100" />

<p>{progress}% completed</p>
```

**Important:** The example simulates progress. In production, report progress based on actual processing stages or completed chunks.

For example:

- 10% — Image decoded.
- 30% — Rotation completed.
- 60% — Cropping completed.
- 80% — Resizing completed.
- 100% — Export completed.

**Interview point:** Include a `jobId` in progress messages so updates from different jobs cannot get mixed up.

## **4. How would you support image rotation at arbitrary angles such as 45°?**

For arbitrary rotation, use the canvas transformation API.

```javascript
function rotateImage(bitmap, angle) {
  const radians = (angle * Math.PI) / 180;

  const sin = Math.abs(Math.sin(radians));
  const cos = Math.abs(Math.cos(radians));

  const width = bitmap.width * cos + bitmap.height * sin;

  const height = bitmap.width * sin + bitmap.height * cos;

  const canvas = new OffscreenCanvas(Math.ceil(width), Math.ceil(height));

  const ctx = canvas.getContext("2d");

  ctx.translate(width / 2, height / 2);

  ctx.rotate(radians);

  ctx.drawImage(bitmap, -bitmap.width / 2, -bitmap.height / 2);

  return canvas;
}
```

Usage:

```javascript
const rotatedCanvas = rotateImage(bitmap, 45);
```

**Why calculate new width and height?**

When rotating an image, its original rectangular boundaries may no longer contain the complete image.

For an angle \\(\theta\\):

\\[ W' = |W\cos\theta| + |H\sin\theta| \\]

\\[ H' = |W\sin\theta| + |H\cos\theta| \\]

This ensures that the rotated image fits inside the new canvas without clipping.

[JavaScript - Rotate canvas image, corners are clipped off - Stack Overflow](https://images.openai.com/static-rsc-4/5Vqj-P7j6wLfItCG67pbmHeV36OI-R1yozFJblH6tb66SOt8_FWolW9CW2TGr42EtVag0gGXikc1BEpPJYW4ryih18TItAvfR87t908TuhfTlmx4T4mW6lq9hcTohUtq0syrkXlk8MCoLzC957vQY12Jw-DBCfh5KKWCrWk3G2s?purpose=inline)

[2. Common Operations When Working with Images | The Computer Vision Workshop](https://images.openai.com/static-rsc-4/-g3kTT3wpDoHOrJeplkOxm2M4-Ct3hqfO4NBxxK96_2PnVcN5fiZm75cZ4Pzf9_NH7RQ9a6TT5hkMl4ohopQn3cQUzIFiyAF_nv0sbBVBvwa01b_3eSz3pzN9V1hFB95EUPiESgkw_cKVvEVRFvyz6jOvg1LHTrlF7VVf49VP28?purpose=inline)

[Rotating an image (45°) - General - Xojo Programming Forum](https://images.openai.com/static-rsc-4/DL_t760Iv6F5THAsJZ7Q5rpYyBxBtyxZqJXoZKTMkyuqCZcygTdxhzTKXjyZtceCniFQWEw2G6gFydq6W0jbaGYmPytO4JK2qoHEIuUC7g4R9JB3pIr9729RoYKk9Vsa9d7qgL7GGszUsO7LAn6UoJEe6geZiP3fq6V8GbByjSE?purpose=inline)

12

**Interview point:** Calculate the rotated bounding box before drawing, otherwise the image may be clipped.

## **5. How would you maintain crop accuracy after rotation and scaling?**

This is an important image-editor architecture question.

The main problem is that the preview image and original image have different coordinate systems.

For example:

- Original image: 4000 × 3000.
- Preview image: 800 × 600.
- Preview scale: 0.2.

If the user selects a crop rectangle on the preview, we must convert its coordinates into the original image's coordinate system.

### **Step 1: Convert preview coordinates to original coordinates**

```javascript
const scaleX = originalWidth / previewWidth;
const scaleY = originalHeight / previewHeight;

const originalCrop = {
  x: previewCrop.x * scaleX,
  y: previewCrop.y * scaleY,
  width: previewCrop.width * scaleX,
  height: previewCrop.height * scaleY,
};
```

### **Step 2: Account for rotation**

For arbitrary rotations, simply multiplying coordinates by a scale factor is not enough.

Use inverse coordinate transformation:

1. Convert the crop rectangle's four corners from preview coordinates into canvas coordinates.
2. Apply the inverse rotation around the image center.
3. Map the resulting coordinates into the original image coordinate system.
4. Determine the valid crop region and clip it to the image boundaries.

The inverse rotation is:

\\[ \begin{bmatrix} x'\\\ y' \end{bmatrix} = \begin{bmatrix} \cos\theta & \sin\theta\\\ -\sin\theta & \cos\theta \end{bmatrix} \begin{bmatrix} x-c_x\\\ y-c_y \end{bmatrix} + \begin{bmatrix} c_x\\\ c_y \end{bmatrix} \\]

Where \\(c_x,c_y\\) represent the rotation center.

**Interview point:** Keep transformations in a consistent coordinate system and use transformation matrices to convert crop coordinates correctly.

A robust editor should also define whether cropping happens before or after rotation, because the two operations can produce different results.

## **6. How would you implement undo/redo without storing every image copy?**

Use the **Command Pattern** or a transformation history.

Instead of saving the processed image after every operation, save only the operations or transformation metadata.

Example:

```javascript
const history = [
  { type: "rotate", angle: 90 },
  { type: "scale", value: 1.5 },
  {
    type: "crop",
    x: 100,
    y: 100,
    width: 500,
    height: 400,
  },
];
```

Maintain the current history index:

```javascript
const [history, setHistory] = useState([]);
const [index, setIndex] = useState(-1);

function addOperation(operation) {
  const updated = history.slice(0, index + 1);

  updated.push(operation);

  setHistory(updated);
  setIndex(updated.length - 1);
}

function undo() {
  setIndex((current) => Math.max(-1, current - 1));
}

function redo() {
  setIndex((current) => Math.min(history.length - 1, current + 1));
}
```

To render the image:

```javascript
const operations = history.slice(0, index + 1);

const result = await applyOperations(originalImage, operations);
```

**Advantages:**

- Less memory consumption.
- Easy undo/redo.
- Operations can be replayed.
- Original image remains unchanged.

**Senior-level consideration:** For expensive transformations, use periodic checkpoints. A checkpoint stores an intermediate image, reducing the amount of history that must be replayed.

## **7. How would you support browsers that don't support OffscreenCanvas?**

Use feature detection and a fallback strategy.

```javascript
const supportsOffscreenCanvas = typeof OffscreenCanvas !== "undefined";
```

Architecture:

**Image processing strategy**

**Check browser support**

Supported

**Web Worker**

OffscreenCanvas processing

Fallback

**HTML Canvas**

Canvas processing on main thread

Example:

```javascript
async function processImage(file) {
  if (typeof OffscreenCanvas !== "undefined") {
    return processUsingWorker(file);
  }

  return processUsingCanvas(file);
}
```

Main-thread fallback:

```javascript
async function processUsingCanvas(file) {
  const bitmap = await createImageBitmap(file);

  const canvas = document.createElement("canvas");

  canvas.width = bitmap.width;
  canvas.height = bitmap.height;

  const ctx = canvas.getContext("2d");

  ctx.drawImage(bitmap, 0, 0);

  bitmap.close();

  return new Promise((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (!blob) {
        reject(new Error("Image export failed"));
        return;
      }

      resolve(blob);
    }, "image/png");
  });
}
```

**Important:** OffscreenCanvas support and worker support are separate capabilities. Feature-detect both. Also consider whether `createImageBitmap()` is available.

For large images, avoid blindly processing everything on the main thread. You may need to limit image dimensions or offer a reduced-resolution fallback.

## **8. How would you avoid processing the same image multiple times?**

Use caching and request deduplication.

**Real-world scenario:**

The user uploads an image, applies a rotation, then selects the same transformation again. We don't want to repeat expensive processing unnecessarily.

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

### **Approach 2: Cache processed results**

```javascript
const imageCache = new Map();

async function processWithCache(file, settings) {
  const key = createCacheKey(file, settings);

  if (imageCache.has(key)) {
    return imageCache.get(key);
  }

  const result = await processImage(file, settings);

  imageCache.set(key, result);

  return result;
}
```

### **Approach 3: Deduplicate ongoing requests**

```javascript
const pendingJobs = new Map();

async function processDeduplicated(file, settings) {
  const key = createCacheKey(file, settings);

  if (pendingJobs.has(key)) {
    return pendingJobs.get(key);
  }

  const promise = processImage(file, settings);

  pendingJobs.set(key, promise);

  try {
    return await promise;
  } finally {
    pendingJobs.delete(key);
  }
}
```

**Production considerations:**

- Use a content hash for stronger image identity.
- Limit cache size with an LRU strategy.
- Revoke Object URLs when evicting cached Blob previews.
- Include every transformation parameter in the cache key.
- Handle failed promises so they are not cached permanently.

## **Important concepts for your senior React interview**

| Question                  | Core concept                      |
| ------------------------- | --------------------------------- |
| Worker crash              | Error handling and recovery       |
| Old result overwrites new | Race conditions and job IDs       |
| Progress reporting        | Worker messaging                  |
| Arbitrary rotation        | Canvas transformations            |
| Accurate cropping         | Coordinate transformations        |
| Undo/redo                 | Command Pattern and history       |
| Browser compatibility     | Feature detection and fallback    |
| Duplicate processing      | Caching and request deduplication |

## **Practical coding challenge**

Senior-level exercise

Build an image editor with these requirements:

1. Upload multiple images.
2. Process images using a worker pool of three workers.
3. Show individual progress for each image.
4. Support arbitrary rotation and cropping.
5. Implement undo/redo.
6. Cancel an individual processing job.
7. Prevent stale results from updating the UI.
8. Cache completed transformations.
9. Recover gracefully if a worker crashes.

**My recommendation:** Implement the worker pool, job IDs, cancellation, and progress tracking first. These four concepts demonstrate a strong understanding of asynchronous architecture and concurrency in JavaScript.

I'll build this as a **React + Vite image editor** with a fixed pool of three Web Workers. It will include per-image progress, arbitrary rotation, crop controls, undo/redo, individual cancellation, stale-result protection, caching, and worker recovery.

The implementation will keep the original uploaded files unchanged and store transformation settings as history, rather than keeping a full copy of every edited image.

**Project files created**

**React Image Editor**

Vite · React · Web Workers · ZIP project

Ready

Download the complete project

### **What's included**

| Requirement             | Implementation                           |
| ----------------------- | ---------------------------------------- |
| Multiple uploads        | Multiple file input                      |
| Three workers           | Fixed worker pool and queue              |
| Individual progress     | Per-image progress and status            |
| Rotation and cropping   | Arbitrary angles and crop controls       |
| Undo/redo               | Transformation history                   |
| Individual cancellation | Job cancellation and worker replacement  |
| Stale-result protection | Job IDs and settings keys                |
| Transformation cache    | In-memory cache, limited to 12 entries   |
| Worker crash recovery   | Replace failed worker and continue queue |

### **Run the application**

Extract the ZIP, open the project directory, and run:

```bash
npm install
npm run dev
```

### **Important implementation notes**

- Crop coordinates are relative to the rotated image.
- The preview is downscaled; final processing uses the original image.
- Crop controls currently use sliders rather than draggable handles.
- Worker crashes mark the affected job as failed and replace the worker. You can retry the job.
- Very large images can consume substantial memory after decoding.

**Validation:** The worker and worker-pool JavaScript passed Node syntax checks. I couldn't complete the Vite production build because dependency installation timed out in this environment.

A useful next enhancement would be draggable crop handles with accurate coordinate conversion after arbitrary rotation.
