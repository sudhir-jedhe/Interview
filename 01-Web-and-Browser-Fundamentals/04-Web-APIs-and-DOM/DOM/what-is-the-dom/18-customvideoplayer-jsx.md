# CustomVideoPlayer.jsx

```jsx
import {
  useRef,
  useState,
  useEffect
} from "react";

export default function CustomVideoPlayer({
  video
}) {
  const videoRef =
    useRef(null);

  const [playing,
         setPlaying] =
    useState(false);

  const [progress,
         setProgress] =
    useState(0);

  const [duration,
         setDuration] =
    useState(0);

  const [currentTime,
         setCurrentTime] =
    useState(0);

  // Auto load new video
  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.load();
      videoRef.current.play();
      setPlaying(true);
    }
  }, [video]);

  const togglePlay =
    () => {
      const player =
        videoRef.current;

      if (!player) return;

      if (player.paused) {
        player.play();
        setPlaying(true);
      } else {
        player.pause();
        setPlaying(false);
      }
    };

  const handleTimeUpdate =
    () => {
      const player =
        videoRef.current;

      const percent =
        (player.currentTime /
          player.duration) *
        100;

      setProgress(percent);
      setCurrentTime(
        player.currentTime
      );
    };

  const handleLoadedMetadata =
    () => {
      setDuration(
        videoRef.current
          .duration
      );
    };

  const handleSeek = e => {
    const player =
      videoRef.current;

    const seekTime =
      (e.target.value /
        100) *
      player.duration;

    player.currentTime =
      seekTime;

    setProgress(
      e.target.value
    );
  };

  const formatTime =
    seconds => {
      const mins =
        Math.floor(
          seconds / 60
        );

      const secs =
        Math.floor(
          seconds % 60
        );

      return `${mins}:${String(
        secs
      ).padStart(2, "0")}`;
    };

  return (
    <div>
      <h2>{video.title}</h2>

      <video
        ref={videoRef}
        width="100%"
        onTimeUpdate={
          handleTimeUpdate
        }
        onLoadedMetadata={
          handleLoadedMetadata
        }
      >
        {video.src}
      </video>

      <div
        style={{
          marginTop: "10px"
        }}
      >
        <button
          onClick={togglePlay}
        >
          {playing
            ? "Pause"
            : "Play"}
        </button>

        <span
          style={{
            marginLeft: "15px"
          }}
        >
          {formatTime(
            currentTime
          )}
          {" / "}
          {formatTime(duration)}
        </span>
      </div>

      <input
        type="range"
        min="0"
        max="100"
        value={progress}
        onChange={handleSeek}
        style={{
          width: "100%",
          marginTop: "10px"
        }}
      />
    </div>
  );
}
```

***

