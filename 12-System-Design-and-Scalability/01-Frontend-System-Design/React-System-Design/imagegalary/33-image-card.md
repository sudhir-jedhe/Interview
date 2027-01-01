# Image Card

```js
import React from "react";

function ImageCard({
  image,
  onClick
}) {
  return (
    {image.download_url} =>
        onClick(image)
      }
    />
  );
}

export default React.memo(
  ImageCard
);
```

---
