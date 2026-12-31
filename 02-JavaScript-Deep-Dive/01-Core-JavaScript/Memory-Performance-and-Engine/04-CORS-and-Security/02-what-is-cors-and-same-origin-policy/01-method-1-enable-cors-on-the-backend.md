# Method 1: Enable CORS on the Backend Server (Production Solution)

### Method 1: Enable CORS on the Backend Server (Production Solution)

Update your server code or reverse proxy (Nginx, API Gateway) to return the correct `Access-Control-Allow-Origin` headers.

- **Express.js (Node.js):**

```javascript
const cors = require("cors");
app.use(cors({ origin: "https://myapp.com" }));
```

- **Python (FastAPI):**

```python
from fastapi.middleware.cors import CORSMiddleware

app.add_middleware(
    CORSMiddleware,
    allow_origins=["https://myapp.com"],
    allow_methods=["*"],
    allow_headers=["*"],
)

```

