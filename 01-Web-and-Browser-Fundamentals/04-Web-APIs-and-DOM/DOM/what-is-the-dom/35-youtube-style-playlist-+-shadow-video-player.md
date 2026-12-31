# YouTube-Style Playlist + Shadow Video Player

```jsx
const videos = [
  {
    title: "React",
    src: "/videos/react.mp4"
  },
  {
    title: "JavaScript",
    src: "/videos/js.mp4"
  }
];

function App() {

  const [currentVideo,
         setCurrentVideo] =
    useState(videos[0]);

  return (

    <>
      <div>

        {videos.map(video => (

          <button
            key={video.src}
            onClick={() =>
              setCurrentVideo(
                video
              )
            }
          >
            {video.title}
          </button>

        ))}

      </div>

      <video-player
        src={
          currentVideo.src
        }
      />

    </>

  );
}
```

***

