# App Component

```jsx
import { useState } from "react";

export default function App() {
  const [selectedImage, setSelectedImage] = useState(null);

  return (
    <>
      <Gallery images={images} onImageClick={setSelectedImage} />

      <Lightbox image={selectedImage} onClose={() => setSelectedImage(null)} />
    </>
  );
}
```

---

