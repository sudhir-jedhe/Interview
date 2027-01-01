# Method 1: Using XMLHttpRequest (Simplest & Most Broadly Supported)

## Method 1: Using `XMLHttpRequest` (Simplest & Most Broadly Supported)

`XMLHttpRequest` provides an `xhr.upload` object that emits continuous `progress` events as bytes are sent to the server.

### Complete Working Example (XHR)

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>XHR File Upload Progress</title>
  <style>
    .progress-container {
      width: 100%;
      background-color: #e0e0e0;
      border-radius: 4px;
      margin: 15px 0;
      display: none;
    }
    .progress-bar {
      width: 0%;
      height: 20px;
      background-color: #4caf50;
      border-radius: 4px;
      transition: width 0.1s ease;
    }
    #status { font-weight: bold; }
  </style>
</head>
<body>

  <h2>Upload File (XHR Method)</h2>
  
  <input type="file" id="fileInput" />
  <button onclick="uploadFileXHR()">Upload</button>

  <div class="progress-container" id="progressContainer">
    <div class="progress-bar" id="progressBar"></div>
  </div>

  <p id="status"></p>

  <script>
    function uploadFileXHR() {
      const fileInput = document.getElementById("fileInput");
      const file = fileInput.files[0];

      if (!file) {
        alert("Please select a file first.");
        return;
      }

      const formData = new FormData();
      formData.append("file", file);

      const xhr = new XMLHttpRequest();

      const progressContainer = document.getElementById("progressContainer");
      const progressBar = document.getElementById("progressBar");
      const statusText = document.getElementById("status");

      progressContainer.style.display = "block";
      progressBar.style.width = "0%";
      statusText.textContent = "Starting upload...";

      // --- Track Upload Progress ---
      xhr.upload.onprogress = (event) => {
        if (event.lengthComputable) {
          // Calculate percentage uploaded
          const percentComplete = Math.round((event.loaded / event.total) * 100);
          
          progressBar.style.width = percentComplete + "%";
          statusText.textContent = `Uploading: ${percentComplete}% (${(event.loaded / 1024 / 1024).toFixed(2)} MB / ${(event.total / 1024 / 1024).toFixed(2)} MB)`;
        }
      };

      // --- Handle Completion ---
      xhr.onload = () => {
        if (xhr.status >= 200 && xhr.status < 300) {
          statusText.textContent = "Upload complete!";
        } else {
          statusText.textContent = `Upload failed with status: ${xhr.status}`;
        }
      };

      // --- Handle Network Errors ---
      xhr.onerror = () => {
        statusText.textContent = "Network error occurred during upload.";
      };

      // Send POST request
      xhr.open("POST", "/upload-endpoint", true);
      xhr.send(formData);
    }
  </script>
</body>
</html>

```

---

