# 8. Playlist Accessibility

For your YouTube-style playlist:

```jsx
<div
  role="listbox"
  aria-label="Video Playlist"
>
  {videos.map(video => (

    <button
      key={video.id}
      role="option"
      aria-selected={
        selectedVideo.id ===
        video.id
      }
    >
      {video.title}
    </button>

  ))}
</div>
```

Screen Reader:

```text
Video Playlist
React Tutorial Selected
```

***

