# Gallery Component

```jsx
import { useEffect, useRef, useState } from "react";

import ImageCard from "./ImageCard";

import Lightbox from "./Lightbox";

import { useDebounce } from "../hooks/useDebounce";

export default function Gallery() {
  const [images, setImages] = useState([]);

  const [page, setPage] = useState(1);

  const [selectedIndex, setSelectedIndex] = useState(null);

  const [search, setSearch] = useState("");

  const debouncedSearch = useDebounce(search);

  const loaderRef = useRef(null);

  async function fetchImages() {
    const response = await fetch(
      `https://picsum.photos/v2/list?page=${page}&limit=20`,
    );

    const data = await response.json();

    setImages((prev) => [...prev, ...data]);
  }

  useEffect(() => {
    fetchImages();
  }, [page]);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        setPage((prev) => prev + 1);
      }
    });

    const loader = loaderRef.current;

    if (loader) {
      observer.observe(loader);
    }

    return () => observer.disconnect();
  }, []);

  const filteredImages = images.filter((image) =>
    image.author.toLowerCase().includes(debouncedSearch.toLowerCase()),
  );

  return (
    <>
      <input
        placeholder="Search image author..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="gallery">
        {filteredImages.map((image, index) => (
          <ImageCard
            key={image.id}
            image={image}
            onClick={() => setSelectedIndex(index)}
          />
        ))}
      </div>

      <div ref={loaderRef}>Loading...</div>

      <Lightbox
        images={filteredImages}
        currentIndex={selectedIndex}
        setCurrentIndex={setSelectedIndex}
        onClose={() => setSelectedIndex(null)}
      />
    </>
  );
}
```

---

# App Component

```jsx
import Gallery from "./components/Gallery";

import "./styles.css";

export default function App() {
  return <Gallery />;
}
```

---

