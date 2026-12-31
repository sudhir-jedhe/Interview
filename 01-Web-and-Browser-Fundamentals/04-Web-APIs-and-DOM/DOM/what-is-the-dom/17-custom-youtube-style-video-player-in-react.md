# Custom YouTube-Style Video Player in React

Features:

✅ Video playlist above player  
✅ Click thumbnail/title to load video  
✅ Play/Pause  
✅ Progress Bar  
✅ Current Time / Duration  
✅ Auto-play selected video  
✅ Accessible controls

***

## App.jsx

```jsx
import { useState } from "react";
import CustomVideoPlayer from "./CustomVideoPlayer";

const VIDEOS = [
  {
    id: 1,
    title: "React Tutorial",
    thumbnail:
      "https://picsum.photos/300/150?1",
    src:
      "https://www.w3schools.com/html/mov_bbb.mp4"
  },
  {
    id: 2,
    title: "JavaScript Tutorial",
    thumbnail:
      "https://picsum.photos/300/150?2",
    src:
      "https://www.w3schools.com/html/movie.mp4"
  },
  {
    id: 3,
    title: "TypeScript Tutorial",
    thumbnail:
      "https://picsum.photos/300/150?3",
    src:
      "https://www.w3schools.com/html/mov_bbb.mp4"
  }
];

export default function App() {
  const [selectedVideo, setSelectedVideo] =
    useState(VIDEOS[0]);

  return (
    <div
      style={{
        maxWidth: "900px",
        margin: "0 auto"
      }}
    >
      <h1>
        Custom Video Player
      </h1>

      {/* Playlist */}

      <div
        style={{
          display: "flex",
          gap: "20px",
          marginBottom: "20px"
        }}
      >
        {VIDEOS.map(video => (
          <div
            key={video.id}
            onClick={() =>
              setSelectedVideo(video)
            }
            style={{
              cursor: "pointer",
              width: "200px",
              border:
                selectedVideo.id ===
                video.id
                  ? "2px solid blue"
                  : "1px solid #ddd",
              padding: "10px"
            }}
          >
            {

            <p>{video.title}</p>
          </div>
        ))}
      </div>

      {/* Video Player */}

      <CustomVideoPlayer
        video={selectedVideo}
      />
    </div>
  );
}
```

***

