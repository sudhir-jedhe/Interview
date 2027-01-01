# Method 2: Using the Modern Fetch API with TransformStream

## Method 2: Using the Modern `Fetch API` with `TransformStream`

Standard `fetch()` does not expose an `onprogress` callback for uploads. However, modern browsers allow passing a **`ReadableStream`** directly as the `body` parameter of a request. By reading a file chunk-by-chunk and tracking read bytes, you can monitor upload progress natively using `fetch`.

### Complete Working Example (`fetch` Streams)

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>Fetch API Upload Progress</title>
  <style>
    progress { width: 100%; height: 20px; display: none; }
  </style>
</head>
<body>

  <h2>Upload File (Fetch API Method)</h2>

  <input type="file" id="fileInputFetch" />
  <button onclick="uploadFileFetch()">Upload</button>

  <br/><br/>
  <progress id="fetchProgress" value="0" max="100"></progress>
  <p id="fetchStatus"></p>

  <script>
    async function uploadFileFetch() {
      const fileInput = document.getElementById("fileInputFetch");
      const file = fileInput.files[0];

      if (!file) {
        alert("Please select a file first.");
        return;
      }

      const progressBar = document.getElementById("fetchProgress");
      const statusText = document.getElementById("fetchStatus");

      progressBar.style.display = "block";
      progressBar.value = 0;

      let uploadedBytes = 0;
      const totalBytes = file.size;

      // 1. Create a readable stream from the file blob
      const fileStream = file.stream();

      // 2. Pass stream through a TransformStream to observe byte progress
      const progressStream = new TransformStream({
        transform(chunk, controller) {
          uploadedBytes += chunk.length;
          
          // Calculate percentage
          const percentComplete = Math.round((uploadedBytes / totalBytes) * 100);
          progressBar.value = percentComplete;
          statusText.textContent = `Uploaded ${percentComplete}%`;

          // Forward chunk to destination
          controller.enqueue(chunk);
        }
      });

      // 3. Pipe file stream into the transform stream
      const uploadBody = fileStream.pipeThrough(progressStream);

      try {
        const response = await fetch("/upload-endpoint", {
          method: "POST",
          headers: {
            "Content-Type": file.type || "application/octet-stream",
            "X-File-Name": encodeURIComponent(file.name)
          },
          body: uploadBody,
          // 'duplex: half' is required by modern browser engines when stream body is passed
          duplex: "half" 
        });

        if (response.ok) {
          statusText.textContent = "Upload successful!";
        } else {
          statusText.textContent = `Upload failed: ${response.statusText}`;
        }
      } catch (err) {
        statusText.textContent = `Error: ${err.message}`;
      }
    }
  </script>
</body>
</html>

```

---

## Comparison Matrix

| Feature                   | `XMLHttpRequest` (XHR)                  | `Fetch API` (with Streams)                                                            |
| ------------------------- | --------------------------------------- | ------------------------------------------------------------------------------------- |
| **Setup Complexity**      | Very Low (Native `onprogress` callback) | Moderate (Requires Web Streams API & `duplex: 'half'`)                                |
| **Browser Compatibility** | Excellent (Legacy and modern browsers)  | Modern Browsers                                                                       |
| **Syntax Style**          | Event-based / Callbacks                 | Promise / `async-await` based                                                         |
| **Multipart `FormData**`  | Native support with upload progress     | Stream uploads require custom backend stream parsing (or manual multipart boundaries) |

> **Recommendation:** If uploading standard HTML forms with `FormData` and multiple files, **`XMLHttpRequest`** remains the cleaner and most reliable choice for tracking progress. For streaming large binary payloads in modern architectures, use the **`Fetch API`** with streams.
