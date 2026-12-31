# Custom Web Component

## video-player.js

```javascript
class VideoPlayer
  extends HTMLElement {

  constructor() {
    super();

    const shadow =
      this.attachShadow({
        mode: "open"
      });

    shadow.innerHTML = `
      <style>

        .player {
          width: 700px;
          background: #111;
          padding: 10px;
          border-radius: 8px;
        }

        video {
          width: 100%;
        }

        button {
          background: #ff0000;
          color: white;
          border: none;
          padding: 8px 16px;
          cursor: pointer;
        }

      </style>

      <div class="player">

        <video>
          
        </video>

        <div>

          <button id="playBtn">
            Play
          </button>

        </div>

      </div>
    `;
  }

  connectedCallback() {

    const video =
      this.shadowRoot.querySelector(
        "video"
      );

    const source =
      this.shadowRoot.querySelector(
        "source"
      );

    const playBtn =
      this.shadowRoot.querySelector(
        "#playBtn"
      );

    source.src =
      this.getAttribute(
        "src"
      );

    video.load();

    playBtn.addEventListener(
      "click",
      () => {

        if (
          video.paused
        ) {

          video.play();

          playBtn.textContent =
            "Pause";

        } else {

          video.pause();

          playBtn.textContent =
            "Play";
        }
      }
    );
  }
}

customElements.define(
  "video-player",
  VideoPlayer
);
```

***

