***index.md***

```js
import img1 from './images/1.jpg';
import img2 from './images/2.jpg';
import img3 from './images/3.jpg';
import img4 from './images/4.jpg';
import img5 from './images/5.jpg';

const carouselEl = document.getElementById('carousel');
const leftHandleEl = document.getElementById('leftHandle');
const rightHandleEl = document.getElementById('rightHandle');
const infiniteEl = document.getElementById('infinite');
const autoPlayEl = document.getElementById('autoplay');
const autoPlayIntervalEl = document.getElementById('autoplayInterval');

class Carousel {
  constructor(
    carousel,
    {
      images,
      leftHandle,
      rightHandle,
      isInfinite = true,
      autoPlay = false,
      autoPlayInterval = 5000,
      selected = 0,
    }
  ) {
    this.carousel = carousel;
    this.images = images;
    this.leftHandle = leftHandle;
    this.rightHandle = rightHandle;
    this.selected = selected;
    this.isInfinite = isInfinite;
    this.autoPlay = autoPlay;
    this.autoPlayInterval = autoPlayInterval;

    this.placeImages();
    this.dotHolder = this.createProgress();
    this.addListeners();
    this.setSelection();

    this.startAutoPlay();
  }

  setInfinite(isInfinite) {
    this.isInfinite = isInfinite;
    this.setHandles();
  }

  setAutoPlay(autoPlay, autoPlayInterval) {
    this.autoPlay = autoPlay;
    this.autoPlayInterval = autoPlayInterval;
    this.startAutoPlay();
  }

  startAutoPlay() {
    if (this.autoPlay) {
      clearInterval(this.intervalId);
      this.intervalId = setInterval(this.swipeRight, this.autoPlayInterval);
    } else {
      clearInterval(this.intervalId);
    }
  }

  addListeners() {
    this.leftHandle.addEventListener('click', this.swipeLeft);
    this.rightHandle.addEventListener('click', this.swipeRight);
    this.dotHolder.addEventListener('click', this.dotSelect);
  }

  swipeLeft = () => {
    if (this.selected === 0 && !this.isInfinite) {
      return;
    }

    this.selected -= 1;
    if (this.selected < 0) this.selected += this.images.length;
    this.setSelection();
  };

  swipeRight = () => {
    if (this.selected === this.images.length - 1 && !this.isInfinite) {
      return;
    }
    this.selected += 1;
    this.selected %= this.images.length;
    this.setSelection();
  };

  dotSelect = (event) => {
    if (!event.target.classList.contains('dot')) {
      return;
    }

    this.selected = +event.target.dataset.index;
    this.setSelection();
  };

  setSelection() {
    const imageHolder = this.carousel.querySelector('.img-holder');
    const dot = this.dotHolder.querySelector(`[data-index='${this.selected}']`);

    imageHolder.style.transform = `translateX(${256 * -this.selected}px)`;
    this.dotHolder.querySelector('.selected')?.classList.remove('selected');
    dot.classList.add('selected');
    this.setHandles();
  }

  setHandles() {
    if (this.isInfinite) {
      this.disableHandles({
        isLeftDisabled: false,
        isRightDisabled: false,
      });
    } else {
      this.disableHandles({
        isLeftDisabled: this.selected === 0,
        isRightDisabled: this.selected === this.images.length - 1,
      });
    }
  }

  disableHandles({ isLeftDisabled, isRightDisabled }) {
    this.leftHandle.disabled = isLeftDisabled;
    this.rightHandle.disabled = isRightDisabled;
  }

  placeImages() {
    const imageFrame = document.createElement('div');
    imageFrame.classList.add('img-frame');
    const imageHolder = document.createElement('div');
    imageHolder.classList.add('img-holder');
    this.images.forEach((image) => {
      const img = document.createElement('img');
      img.src = image;
      imageHolder.appendChild(img);
    });
    imageFrame.appendChild(imageHolder);
    this.carousel.appendChild(imageFrame);
  }

  createProgress() {
    const dotHolder = document.createElement('ul');
    dotHolder.classList.add('dot-holder');

    this.images.forEach((_, idx) => {
      const li = document.createElement('li');
      li.role = 'presentation';

      const button = document.createElement('button');
      button.role = 'tab';

      button.dataset.index = idx;
      button.classList.add('dot');

      li.appendChild(button);
      dotHolder.appendChild(li);
    });
    this.carousel.appendChild(dotHolder);
    return dotHolder;
  }
}

const carousel = new Carousel(carouselEl, {
  images: [img1, img2, img3, img4, img5],
  selected: 0,
  leftHandle: leftHandleEl,
  rightHandle: rightHandleEl,
  isInfinite: false,
});

infiniteEl.addEventListener('change', () => {
  carousel.setInfinite(infiniteEl.checked);
});

autoPlayEl.addEventListener('change', () => {
  autoPlayIntervalEl.disabled = !autoPlayEl.checked;
  carousel.setAutoPlay(autoPlayEl.checked, autoPlayIntervalEl.value);
});

autoPlayIntervalEl.addEventListener('change', () => {
  carousel.setAutoPlay(autoPlayEl.checked, autoPlayIntervalEl.value);
});


```

This is a **vanilla JavaScript image carousel** implemented using a JavaScript class.

It supports image navigation, infinite scrolling, autoplay, configurable autoplay intervals, and dot-based navigation.

Let's understand the existing implementation and convert it into React using a reusable custom hook.

# **1. How the existing JavaScript works**

### **Features**

1. Display multiple images.
2. Navigate using Previous and Next buttons.
3. Infinite carousel mode.
4. Disable navigation at the first and last images when infinite mode is off.
5. Navigate using indicator dots.
6. Enable or disable autoplay.
7. Configure autoplay interval.
8. Highlight the currently selected dot.

### **Existing architecture**

\#chatgpt-mermaid-\_r_ku1\_{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";font-size:16px;fill:rgb(13, 13, 13);}@keyframes edge-animation-frame{from{stroke-dashoffset:0;}}@keyframes dash{to{stroke-dashoffset:0;}}#chatgpt-mermaid-\_r_ku1\_ .edge-animation-slow{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 50s linear infinite;stroke-linecap:round;}#chatgpt-mermaid-\_r_ku1\_ .edge-animation-fast{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 20s linear infinite;stroke-linecap:round;}#chatgpt-mermaid-\_r_ku1\_ .error-icon{fill:rgb(243, 243, 243);}#chatgpt-mermaid-\_r_ku1\_ .error-text{fill:rgb(13, 13, 13);stroke:rgb(13, 13, 13);}#chatgpt-mermaid-\_r_ku1\_ .edge-thickness-normal{stroke-width:1px;}#chatgpt-mermaid-\_r_ku1\_ .edge-thickness-thick{stroke-width:3.5px;}#chatgpt-mermaid-\_r_ku1\_ .edge-pattern-solid{stroke-dasharray:0;}#chatgpt-mermaid-\_r_ku1\_ .edge-thickness-invisible{stroke-width:0;fill:none;}#chatgpt-mermaid-\_r_ku1\_ .edge-pattern-dashed{stroke-dasharray:3;}#chatgpt-mermaid-\_r_ku1\_ .edge-pattern-dotted{stroke-dasharray:2;}#chatgpt-mermaid-\_r_ku1\_ .marker{fill:rgb(143, 143, 143);stroke:rgb(143, 143, 143);}#chatgpt-mermaid-\_r_ku1\_ .marker.cross{stroke:rgb(143, 143, 143);}#chatgpt-mermaid-\_r_ku1\_ svg{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";font-size:16px;}#chatgpt-mermaid-\_r_ku1\_ p{margin:0;}#chatgpt-mermaid-\_r_ku1\_ .label{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";color:rgb(13, 13, 13);}#chatgpt-mermaid-\_r_ku1\_ .cluster-label text{fill:rgb(13, 13, 13);}#chatgpt-mermaid-\_r_ku1\_ .cluster-label span{color:rgb(13, 13, 13);}#chatgpt-mermaid-\_r_ku1\_ .cluster-label span p{background-color:transparent;}#chatgpt-mermaid-\_r_ku1\_ .label text,#chatgpt-mermaid-\_r_ku1\_ span{fill:rgb(13, 13, 13);color:rgb(13, 13, 13);}#chatgpt-mermaid-\_r_ku1\_ .node rect,#chatgpt-mermaid-\_r_ku1\_ .node circle,#chatgpt-mermaid-\_r_ku1\_ .node ellipse,#chatgpt-mermaid-\_r_ku1\_ .node polygon,#chatgpt-mermaid-\_r_ku1\_ .node path{fill:rgb(222, 234, 251);stroke:rgb(83, 154, 248);stroke-width:1px;}#chatgpt-mermaid-\_r_ku1\_ .rough-node .label text,#chatgpt-mermaid-\_r_ku1\_ .node .label text,#chatgpt-mermaid-\_r_ku1\_ .image-shape .label,#chatgpt-mermaid-\_r_ku1\_ .icon-shape .label{text-anchor:middle;}#chatgpt-mermaid-\_r_ku1\_ .node .katex path{fill:#000;stroke:#000;stroke-width:1px;}#chatgpt-mermaid-\_r_ku1\_ .rough-node .label,#chatgpt-mermaid-\_r_ku1\_ .node .label,#chatgpt-mermaid-\_r_ku1\_ .image-shape .label,#chatgpt-mermaid-\_r_ku1\_ .icon-shape .label{text-align:center;}#chatgpt-mermaid-\_r_ku1\_ .node.clickable{cursor:pointer;}#chatgpt-mermaid-\_r_ku1\_ .root .anchor path{fill:rgb(143, 143, 143)!important;stroke-width:0;stroke:rgb(143, 143, 143);}#chatgpt-mermaid-\_r_ku1\_ .arrowheadPath{fill:rgb(143, 143, 143);}#chatgpt-mermaid-\_r_ku1\_ .edgePath .path{stroke:rgb(143, 143, 143);stroke-width:1px;}#chatgpt-mermaid-\_r_ku1\_ .flowchart-link{stroke:rgb(143, 143, 143);fill:none;}#chatgpt-mermaid-\_r_ku1\_ .edgeLabel{background-color:rgb(252, 252, 252);text-align:center;}#chatgpt-mermaid-\_r_ku1\_ .edgeLabel p{background-color:rgb(252, 252, 252);}#chatgpt-mermaid-\_r_ku1\_ .edgeLabel rect{opacity:0.5;background-color:rgb(252, 252, 252);fill:rgb(252, 252, 252);}#chatgpt-mermaid-\_r_ku1\_ .labelBkg{background-color:rgba(252, 252, 252, 0.5);}#chatgpt-mermaid-\_r_ku1\_ .cluster rect{fill:rgb(243, 243, 243);stroke:rgba(0, 0, 0, 0.1);stroke-width:1px;}#chatgpt-mermaid-\_r_ku1\_ .cluster text{fill:rgb(13, 13, 13);}#chatgpt-mermaid-\_r_ku1\_ .cluster span{color:rgb(13, 13, 13);}#chatgpt-mermaid-\_r_ku1\_ div.mermaidTooltip{position:absolute;text-align:center;max-width:200px;padding:2px;font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";font-size:12px;background:rgb(243, 243, 243);border:1px solid rgba(0, 0, 0, 0.1);border-radius:2px;pointer-events:none;z-index:100;}#chatgpt-mermaid-\_r_ku1\_ .flowchartTitleText{text-anchor:middle;font-size:18px;fill:rgb(13, 13, 13);}#chatgpt-mermaid-\_r_ku1\_ rect.text{fill:none;stroke-width:0;}#chatgpt-mermaid-\_r_ku1\_ .icon-shape,#chatgpt-mermaid-\_r_ku1\_ .image-shape{background-color:rgb(252, 252, 252);text-align:center;}#chatgpt-mermaid-\_r_ku1\_ .icon-shape p,#chatgpt-mermaid-\_r_ku1\_ .image-shape p{background-color:rgb(252, 252, 252);padding:2px;}#chatgpt-mermaid-\_r_ku1\_ .icon-shape .label rect,#chatgpt-mermaid-\_r_ku1\_ .image-shape .label rect{opacity:0.5;background-color:rgb(252, 252, 252);fill:rgb(252, 252, 252);}#chatgpt-mermaid-\_r_ku1\_ .label-icon{display:inline-block;height:1em;overflow:visible;vertical-align:-0.125em;}#chatgpt-mermaid-\_r_ku1\_ .node .label-icon path{fill:currentColor;stroke:revert;stroke-width:revert;}#chatgpt-mermaid-\_r_ku1\_ .node .neo-node{stroke:rgb(83, 154, 248);}#chatgpt-mermaid-\_r_ku1\_ [data-look="neo"].node rect,#chatgpt-mermaid-\_r_ku1\_ [data-look="neo"].cluster rect,#chatgpt-mermaid-\_r_ku1\_ [data-look="neo"].node polygon{stroke:url(#chatgpt-mermaid-\_r_ku1\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_ku1\_ [data-look="neo"].swimlane.cluster rect{filter:none;}#chatgpt-mermaid-\_r_ku1\_ [data-look="neo"].node path{stroke:url(#chatgpt-mermaid-\_r_ku1\_-gradient);stroke-width:1px;}#chatgpt-mermaid-\_r_ku1\_ [data-look="neo"].node .outer-path{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_ku1\_ [data-look="neo"].node .neo-line path{stroke:rgb(83, 154, 248);filter:none;}#chatgpt-mermaid-\_r_ku1\_ [data-look="neo"].node circle{stroke:url(#chatgpt-mermaid-\_r_ku1\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_ku1\_ [data-look="neo"].node circle .state-start{fill:#000000;}#chatgpt-mermaid-\_r_ku1\_ [data-look="neo"].icon-shape .icon{fill:url(#chatgpt-mermaid-\_r_ku1\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_ku1\_ [data-look="neo"].icon-shape .icon-neo path{stroke:url(#chatgpt-mermaid-\_r_ku1\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_ku1\_ .node text{font-size:14px;font-weight:600;letter-spacing:normal;fill:rgb(0, 79, 153);}#chatgpt-mermaid-\_r_ku1\_ .edgeLabels text{font-size:13px;font-weight:600;letter-spacing:-0.08px;fill:rgb(0, 79, 153);}#chatgpt-mermaid-\_r_ku1\_ .node tspan[font-weight="normal"],#chatgpt-mermaid-\_r_ku1\_ .edgeLabels tspan[font-weight="normal"]{font-weight:600;}#chatgpt-mermaid-\_r_ku1\_ .edgeLabel .label rect{opacity:1;rx:13px;ry:13px;fill:rgb(245, 250, 255);stroke:rgb(206, 219, 229);stroke-width:1px;}#chatgpt-mermaid-\_r_ku1\_ .node rect,#chatgpt-mermaid-\_r_ku1\_ .node circle,#chatgpt-mermaid-\_r_ku1\_ .node ellipse,#chatgpt-mermaid-\_r_ku1\_ .node polygon,#chatgpt-mermaid-\_r_ku1\_ .node path{fill:rgb(229, 243, 255);stroke:rgba(0, 0, 0, 0.1);stroke-width:1px;}#chatgpt-mermaid-\_r_ku1\_ .node rect{rx:16px;ry:16px;}#chatgpt-mermaid-\_r_ku1\_ .mermaid-decision .label-container{fill:rgb(245, 250, 255);stroke:rgb(206, 219, 229);stroke-dasharray:2,2;}#chatgpt-mermaid-\_r_ku1\_ .edgePaths .flowchart-link{stroke:rgb(143, 143, 143);stroke-width:1px;stroke-linecap:round;stroke-linejoin:round;}#chatgpt-mermaid-\_r_ku1\_ .marker{fill:rgb(143, 143, 143);stroke:rgb(143, 143, 143);}#chatgpt-mermaid-\_r_ku1\_ :root{--mermaid-font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";}Carousel ClassPlace ImagesCreate Navigation DotsAdd Event ListenersStart AutoplayPrevious / NextDot SelectionsetIntervalUpdate Selected IndexUpdate Image PositionUpdate Active DotUpdate Navigation Buttons

## **2. Important JavaScript concepts**

### **A. Class-based state**

```javascript
this.selected = selected;
this.isInfinite = isInfinite;
this.autoPlay = autoPlay;
```

These properties maintain the carousel's state.

In React, we replace them with `useState`.

### **B. Arrow functions**

```javascript
swipeRight = () => {
  this.selected += 1;
  this.selected %= this.images.length;
  this.setSelection();
};
```

Arrow functions preserve the lexical `this` binding.

### **C. Timer management**

```javascript
this.intervalId = setInterval(
  this.swipeRight,
  this.autoPlayInterval
);
```

The carousel automatically changes images after the configured interval.

In React, timer setup and cleanup belong in `useEffect`.

### **D. Direct DOM manipulation**

```javascript
imageHolder.style.transform =
  `translateX(${256 * -this.selected}px)`;
```

React can calculate this style directly from the selected index.

# **3. React component architecture**

```plaintext
ImageCarousel
│
├── CarouselHeader
├── CarouselViewport
│   └── CarouselTrack
│       └── CarouselSlide
│
├── PreviousButton
├── NextButton
├── CarouselDots
│
└── CarouselSettings
    ├── InfiniteToggle
    ├── AutoplayToggle
    └── AutoplayInterval
```

# **4. React implementation**

The following implementation uses:

- `useState` for carousel configuration.
- `useEffect` for autoplay.
- `useCallback` for navigation functions.
- `useRef` for timer-related lifecycle management.
- CSS transitions for image movement.

```javascript

import {
  useState,
  useEffect,
  useCallback
} from "react";

import img1 from "./images/1.jpg";
import img2 from "./images/2.jpg";
import img3 from "./images/3.jpg";
import img4 from "./images/4.jpg";
import img5 from "./images/5.jpg";

const images = [img1, img2, img3, img4, img5];

export default function ImageCarousel() {
  const [selected, setSelected] = useState(0);

  const [isInfinite, setIsInfinite] =
    useState(false);

  const [autoPlay, setAutoPlay] =
    useState(false);

  const [autoPlayInterval, setAutoPlayInterval] =
    useState(5000);

  const totalImages = images.length;

  const swipeLeft = useCallback(() => {
    setSelected(current => {
      if (current === 0) {
        return isInfinite
          ? totalImages - 1
          : 0;
      }

      return current - 1;
    });
  }, [isInfinite, totalImages]);

  const swipeRight = useCallback(() => {
    setSelected(current => {
      if (current === totalImages - 1) {
        return isInfinite ? 0 : current;
      }

      return current + 1;
    });
  }, [isInfinite, totalImages]);

  const selectImage = index => {
    setSelected(index);
  };

  useEffect(() => {
    if (!autoPlay || totalImages <= 1) {
      return;
    }

    const intervalId = setInterval(() => {
      setSelected(current => {
        if (current === totalImages - 1) {
          return isInfinite ? 0 : current;
        }

        return current + 1;
      });
    }, autoPlayInterval);

    return () => clearInterval(intervalId);
  }, [
    autoPlay,
    autoPlayInterval,
    isInfinite,
    totalImages
  ]);

  const leftDisabled =
    !isInfinite && selected === 0;

  const rightDisabled =
    !isInfinite && selected === totalImages - 1;

  return (
    <div className="carousel">

      <div className="carousel-controls">

        <button
          onClick={swipeLeft}
          disabled={leftDisabled}
          aria-label="Previous image"
        >
          Previous
        </button>

        <button
          onClick={swipeRight}
          disabled={rightDisabled}
          aria-label="Next image"
        >
          Next
        </button>

      </div>

      <div className="img-frame">
        <div
          className="img-holder"
          style={{
            transform: `translateX(-${selected * 256}px)`
          }}
        >
          {images.map((image, index) => (
            <img
              key={image}
              src={image}
              alt={`Carousel image ${index + 1}`}
              width="256"
            />
          ))}
        </div>
      </div>

      <div className="dot-holder">
        {images.map((_, index) => (
          <button
            key={index}
            className={
              selected === index ? "dot selected" : "dot"
            }
            onClick={() => selectImage(index)}
            aria-label={`Go to image ${index + 1}`}
            aria-current={
              selected === index ? "true" : undefined
            }
          />
        ))}
      </div>

      <div className="carousel-settings">

        <label>
          <input
            type="checkbox"
            checked={isInfinite}
            onChange={e =>
              setIsInfinite(e.target.checked)
            }
          />
          Infinite
        </label>

        <label>
          <input
            type="checkbox"
            checked={autoPlay}
            onChange={e =>
              setAutoPlay(e.target.checked)
            }
          />
          Autoplay
        </label>

        <label>
          Autoplay interval (ms)

          <input
            type="number"
            min="500"
            step="500"
            disabled={!autoPlay}
            value={autoPlayInterval}
            onChange={e =>
              setAutoPlayInterval(
                Math.max(500, Number(e.target.value) || 500)
              )
            }
          />
        </label>

      </div>

    </div>
  );
}

```

## **5. CSS implementation**

```css

.carousel {
  width: 256px;
  margin: 30px auto;
}

.img-frame {
  width: 256px;
  overflow: hidden;
}

.img-holder {
  display: flex;
  transition: transform 0.4s ease;
}

.img-holder img {
  width: 256px;
  height: 200px;
  flex: 0 0 256px;
  object-fit: cover;
}

.carousel-controls {
  display: flex;
  justify-content: space-between;
  margin-bottom: 12px;
}

.dot-holder {
  display: flex;
  justify-content: center;
  gap: 8px;
  padding: 15px 0;
}

.dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  border: 0;
  background: #aaa;
  cursor: pointer;
}

.dot.selected {
  background: #2563eb;
}

.carousel-settings {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

```

**Important production improvements:** This example preserves the original fixed-width layout. For responsive carousels, calculate slide width from the viewport using `ResizeObserver` or use CSS scroll snapping. Also consider pausing autoplay when the carousel is hovered, focused, or the browser tab is hidden.

# **6. Senior React interview questions**

Here are 10 practical questions based on this implementation.

1. Why use `useEffect` instead of calling `setInterval` directly inside the component?
2. How do you prevent multiple autoplay intervals from running simultaneously?
3. Why should we use functional state updates inside `setInterval`?
4. How would you pause autoplay when the user manually clicks Next or Previous?
5. How would you implement swipe gestures for mobile devices?
6. How would you handle autoplay when the browser tab becomes inactive?
7. How would you implement infinite scrolling without visible jumps?
8. How would you optimize a carousel containing 1,000 images?
9. How would you support dynamic images fetched from an API?
10. How would you implement a reusable `useCarousel` custom hook?

# **7. Advanced challenge – Enterprise product carousel**

Imagine an e-commerce application with these requirements:

1. Products are fetched from multiple REST APIs.
2. Carousel supports thousands of products.
3. Autoplay and manual navigation are supported.
4. Users can filter products while the carousel is running.
5. Product data changes through WebSocket updates.
6. Users can add products to their wishlist.
7. Multiple browser tabs must synchronize wishlist changes.
8. Old API responses must not overwrite newer product data.
9. Images should load lazily.
10. Carousel should remain responsive during frequent updates.

**Interview question:** How would you design the React component architecture, state management, API caching, rendering optimization, autoplay lifecycle, WebSocket synchronization, and cross-tab communication?

# **8. One particularly important senior-level question**

**What happens if the user changes the product filter while autoplay is running?**

Example:

1. Carousel has 100 products.
2. Current selected index is 75.
3. User applies a filter.
4. Only 10 products remain.
5. The old selected index is now invalid.
6. The autoplay interval is still running.

A robust solution should:

- Reconcile the selected item against the new product collection.
- Prefer preserving the selected product by stable product ID.
- Reset to the first product if the selected product is no longer available.
- Ensure only one autoplay timer is active.
- Avoid rendering stale product data.

This tests whether you understand the difference between an array index and stable entity identity—an important distinction in senior React development.

# **Senior React system design: Enterprise product carousel**

For this application, I would design the carousel as a **server-driven product collection with a lightweight client-side presentation layer**.

The most important architectural decisions are:

1. Keep product data separate from carousel navigation state.
2. Use stable product IDs instead of array indexes.
3. Use TanStack Query or RTK Query for API caching.
4. Use WebSockets for product-change notifications.
5. Use IndexedDB or a backend-backed store for durable cross-tab wishlist synchronization.
6. Virtualize large product collections.
7. Make autoplay a lifecycle-managed feature, not an independent timer running inside every component.
8. Treat the backend as authoritative for product data and wishlist changes.

## **1. High-level architecture**

**React Product Carousel**

Product cards · Filters · Navigation · Wishlist

**Server state**

TanStack Query / RTK Query

**UI state**

useReducer / custom hooks

**REST APIs**

Catalog · Search · Wishlist

**WebSocket**

Product and inventory events

**Backend services and database**

Product catalog · Inventory · Wishlist · Event publisher

## **2. React component architecture**

```plaintext
ProductCarouselPage
│
├── ProductFilters
│   ├── CategoryFilter
│   ├── PriceFilter
│   └── SortSelector
│
├── ProductCarousel
│   ├── CarouselControls
│   ├── CarouselViewport
│   │   └── VirtualizedProductTrack
│   │       └── ProductCard
│   │           ├── ProductImage
│   │           ├── ProductDetails
│   │           └── WishlistButton
│   │
│   ├── CarouselIndicators
│   └── AutoplayControls
│
└── WishlistSummary
```

Recommended custom hooks:

| Hook                  | Responsibility                |
| --------------------- | ----------------------------- |
| `useProducts`         | Fetch and cache products      |
| `useProductFilters`   | Filter and sorting state      |
| `useCarousel`         | Navigation and active product |
| `useCarouselAutoplay` | Timer lifecycle               |
| `useWishlist`         | Wishlist mutations            |
| `useProductEvents`    | WebSocket updates             |
| `useCrossTabSync`     | Cross-tab notifications       |

## **3. State management strategy**

Do not put everything into one large Redux store or React Context.

Separate state according to its responsibility.

| State                         | Recommended approach          |
| ----------------------------- | ----------------------------- |
| Product API data              | TanStack Query                |
| Filter and sorting            | URL parameters or local state |
| Active product ID             | Local state                   |
| Autoplay settings             | Local state                   |
| Wishlist                      | Query cache + server          |
| WebSocket connection          | Shared connection service     |
| Cross-tab notifications       | BroadcastChannel              |
| Very large product collection | Paginated/infinite query      |

For example:

```javascript
const [filters, setFilters] = useState({
  category: "electronics",
  sort: "price-asc"
});

const [activeProductId, setActiveProductId] =
  useState(null);

const [isAutoplay, setIsAutoplay] =
  useState(true);
```

The product collection should not be duplicated in multiple state systems.

## **4. Fetch products from multiple REST APIs**

Suppose products come from:

- Product Catalog API.
- Pricing API.
- Inventory API.
- Promotion API.

I would preferably create a backend aggregation endpoint, or use a frontend aggregation layer if the services have independent client-facing contracts.

Example backend response:

```json
{
  "products": [
    {
      "id": "p101",
      "name": "Laptop",
      "price": 65000,
      "stock": 12,
      "discount": 10,
      "version": 8
    }
  ],
  "nextCursor": "cursor-101"
}
```

This avoids making every product card independently coordinate four APIs.

### **React Query implementation**

```javascript
function useProducts(filters) {
  return useInfiniteQuery({
    queryKey: ["products", filters],

    initialPageParam: null,

    queryFn: async ({ pageParam, signal }) => {
      const response = await api.get("/products", {
        params: {
          ...filters,
          cursor: pageParam
        },
        signal
      });

      return response.data;
    },

    getNextPageParam: lastPage =>
      lastPage.nextCursor ?? undefined,

    staleTime: 30_000
  });
}
```

Why use cursor pagination?

- Avoid downloading thousands of products at once.
- Reduce initial loading time.
- Support efficient infinite scrolling.
- Allow the backend to control pagination consistently.

If separate APIs must be called from React, use `Promise.all` or `useQueries` with independent query keys. Avoid making one request per product card.

## **5. Rendering thousands of products**

Rendering thousands of DOM elements is unnecessary.

I would use virtualization so that only visible products and a small overscan region are mounted.

For a horizontally scrolling carousel:

```plaintext
Total products: 10,000

Visible viewport:
[ Product 101 ] [ Product 102 ] [ Product 103 ]

Overscan:
[ Product 100 ] [ Product 104 ]

Other products:
Not mounted until needed
```

Recommended techniques:

- `react-window` or another suitable virtualizer.
- Stable product IDs as React keys.
- `React.memo` for expensive product cards.
- Lazy-loaded images.
- Cursor pagination.
- Avoid rebuilding all product objects when one product changes.
- Keep filter state separate from product rendering state.

Example:

```javascript
const ProductCard = React.memo(function ProductCard({
  product,
  isWishlisted,
  onToggleWishlist
}) {
  return (
    <article>
      <img
        src={product.image}
        alt={product.name}
        loading="lazy"
        decoding="async"
      />

      <h3>{product.name}</h3>
      <p>{product.price}</p>

      <button
        onClick={() => onToggleWishlist(product.id)}
        aria-pressed={isWishlisted}
      >
        {isWishlisted ? "Wishlisted" : "Add to wishlist"}
      </button>
    </article>
  );
});
```

`loading="lazy"` is useful for images outside the initial viewport. For the first visible product images, consider eager loading or higher fetch priority where appropriate.

For a carousel, I would also consider CSS scroll snapping if the interaction requirements permit it. It can reduce the amount of custom positioning and animation code.

## **6. Autoplay lifecycle**

The main problem with autoplay is creating multiple intervals or allowing stale closures.

Use one effect whose lifecycle follows the autoplay configuration.

```javascript
function useCarouselAutoplay({
  enabled,
  interval,
  onNext,
  paused
}) {
  useEffect(() => {
    if (!enabled || paused) return;

    const timer = setInterval(() => {
      onNext();
    }, interval);

    return () => clearInterval(timer);
  }, [enabled, paused, interval, onNext]);
}
```

The `onNext` callback should have a stable identity, typically using `useCallback`.

### **When should autoplay pause?**

- User hovers over the carousel.
- Keyboard focus enters the carousel.
- User manually navigates.
- Browser tab becomes hidden.
- User enables reduced motion.
- Carousel has fewer than two available products.

A visibility hook:

```javascript
function usePageVisibility() {
  const [visible, setVisible] = useState(
    () => document.visibilityState === "visible"
  );

  useEffect(() => {
    const update = () => {
      setVisible(
        document.visibilityState === "visible"
      );
    };

    document.addEventListener(
      "visibilitychange",
      update
    );

    return () => {
      document.removeEventListener(
        "visibilitychange",
        update
      );
    };
  }, []);

  return visible;
}
```

Then include visibility in the autoplay pause condition.

For accessibility, provide an explicit pause/play control. Do not force users to follow automatic movement.

## **7. WebSocket product synchronization**

Suppose the backend sends:

```json
{
  "eventId": "evt-101",
  "type": "PRODUCT_UPDATED",
  "productId": "p101",
  "version": 9,
  "changes": {
    "price": 62000,
    "stock": 8
  }
}
```

The frontend should update only the affected product, rather than replacing the entire collection.

Conceptually:

```javascript
queryClient.setQueriesData(
  { queryKey: ["products"] },
  oldData => {
    if (!oldData) return oldData;

    return {
      ...oldData,
      pages: oldData.pages.map(page => ({
        ...page,
        products: page.products.map(product => {
          if (product.id !== event.productId) {
            return product;
          }

          if (event.version <= product.version) {
            return product;
          }

          return {
            ...product,
            ...event.changes,
            version: event.version
          };
        })
      }))
    };
  }
);
```

This is illustrative: production code should validate event schemas, deduplicate event IDs, and update every relevant cache shape consistently.

**Important version rule:**

- Incoming version 9 replaces version 8.
- Incoming version 8 must not replace version 9.
- Duplicate event IDs should be ignored.
- A detected event sequence gap should trigger reconciliation with the backend.

A WebSocket event is a notification, not proof that the client has received every update.

If the connection disconnects, reconnect and fetch an authoritative snapshot or replay missed events from a server-supported cursor.

## **8. Wishlist synchronization across browser tabs**

I would make the backend the authoritative wishlist store.

Each wishlist mutation should have:

- A unique operation ID.
- Product ID.
- User ID derived from authentication.
- Operation type: ADD or REMOVE.
- Expected version if concurrent modifications need conflict detection.

Example:

```javascript
{
  operationId: "wishlist-op-101",
  productId: "p101",
  action: "ADD"
}
```

Use a mutation:

```javascript
function useAddToWishlist() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ productId, operationId }) => {
      const response = await api.post("/wishlist/items", {
        productId,
        operationId
      });

      return response.data;
    },

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["wishlist"]
      });
    }
  });
}
```

### **Cross-tab communication**

Use `BroadcastChannel` to notify other tabs that the wishlist changed.

```javascript
const channel = new BroadcastChannel("wishlist");

channel.postMessage({
  type: "WISHLIST_UPDATED",
  productId: "p101"
});
```

Other tabs listen:

```javascript
channel.onmessage = event => {
  if (event.data.type === "WISHLIST_UPDATED") {
    queryClient.invalidateQueries({
      queryKey: ["wishlist"]
    });
  }
};
```

Close the channel during cleanup.

```javascript
channel.close();
```

The message should contain notification metadata, not sensitive wishlist or account information.

For reliable cross-device synchronization, the backend and its event system are essential. `BroadcastChannel` only coordinates tabs within the same browser origin.

## **9. Handling stale API responses**

Consider:

1. Request A fetches products for category A.
2. User switches to category B.
3. Request B returns category B products.
4. Request A returns later.

The UI must not display category A data as category B.

Use query keys containing the complete filter parameters:

```javascript
[
  "products",
  {
    category: "electronics",
    sort: "price-asc"
  }
]
```

TanStack Query keeps the results in separate cache entries.

Also:

- Pass `AbortSignal` to HTTP requests.
- Cancel obsolete requests where appropriate.
- Validate server product versions.
- Avoid manually writing old responses into the latest cache.
- Reconcile WebSocket events with REST responses using version numbers.

For example:

```javascript
function shouldApplyProductUpdate(current, incoming) {
  return !current || incoming.version > current.version;
}
```

The backend should provide a monotonically increasing version for each product or another comparable revision mechanism.

## **10. Image lazy loading**

For product images:

```javascript
<img
  src={product.image}
  alt={product.name}
  loading="lazy"
  decoding="async"
/>
```

Additional improvements:

- Use responsive image sources with `srcSet`.
- Serve appropriately sized thumbnails.
- Use a CDN.
- Reserve image dimensions to avoid layout shifts.
- Display a placeholder while loading.
- Handle image failures with a fallback.
- Prioritize only the initial visible images.

For thousands of products, don't preload every image when the page opens.

# **Part 3: The critical filter + autoplay problem**

This is the most important part of the challenge.

Consider:

**Before filtering**

100 products

Active product: P076

# **75**

Old array index

**User applies a filter**

10 products remain

Index 75 is invalid

**Correct reconciliation**

Preserve P076 if it still exists in the filtered products.

Otherwise select the first available product.

## **Why array indexes are dangerous**

Suppose the original list is:

```javascript
[
  { id: "P001" },
  { id: "P002" },
  { id: "P003" },
  { id: "P004" }
]
```

After filtering:

```javascript
[
  { id: "P002" },
  { id: "P004" }
]
```

Index 1 previously represented P002, but now represents P004.

An index identifies a position, not a product.

Therefore, maintain the active product ID as the logical selection.

## **Recommended implementation**

```javascript
function useProductCarousel(products) {
  const [activeProductId, setActiveProductId] =
    useState(null);

  const activeIndex = products.findIndex(
    product => product.id === activeProductId
  );

  useEffect(() => {
    if (products.length === 0) {
      setActiveProductId(null);
      return;
    }

    const stillExists = products.some(
      product => product.id === activeProductId
    );

    if (!stillExists) {
      setActiveProductId(products[0].id);
    }
  }, [products, activeProductId]);

  const next = useCallback(() => {
    if (products.length === 0) return;

    const currentIndex = products.findIndex(
      product => product.id === activeProductId
    );

    const nextIndex =
      (currentIndex + 1) % products.length;

    setActiveProductId(products[nextIndex].id);
  }, [products, activeProductId]);

  const previous = useCallback(() => {
    if (products.length === 0) return;

    const currentIndex = products.findIndex(
      product => product.id === activeProductId
    );

    const previousIndex =
      (currentIndex - 1 + products.length) %
      products.length;

    setActiveProductId(products[previousIndex].id);
  }, [products, activeProductId]);

  return {
    activeProductId,
    activeIndex,
    next,
    previous,
    setActiveProductId
  };
}
```

This is a useful starting point, but there is an important production refinement.

**Don't rely on an effect to prevent an invalid selection from being rendered for one intermediate render.**

Derive a safe active ID synchronously:

```javascript
const safeActiveProductId = products.some(
  product => product.id === activeProductId
)
  ? activeProductId
  : products[0]?.id ?? null;
```

Use `safeActiveProductId` for rendering and navigation. An effect can then synchronize the stored selection.

Also, if a filter is applied, preserve the old selected ID where possible. Do not reset to the first product merely because the array order changed.

## **Autoplay with the filtered collection**

The timer should always use the latest filtered product collection.

```javascript
const next = useCallback(() => {
  setActiveProductId(currentId => {
    const currentIndex = products.findIndex(
      product => product.id === currentId
    );

    if (products.length === 0) return null;

    const nextIndex =
      currentIndex < 0
        ? 0
        : (currentIndex + 1) % products.length;

    return products[nextIndex].id;
  });
}, [products]);
```

The timer effect should depend on the current `next` callback, so it is cleaned up and recreated when the product collection changes.

This ensures that:

- An old interval is cleared.
- Only one interval is active.
- The next navigation uses the current filtered list.
- An empty list does not cause an error.

For a carousel that should stop at the last item rather than loop, change the navigation policy accordingly.

## **Part 4: Production architecture and failure handling**

| Problem                        | Solution                                   |
| ------------------------------ | ------------------------------------------ |
| Thousands of products          | Virtualization + cursor pagination         |
| Multiple REST APIs             | Backend aggregation or coordinated queries |
| Duplicate timers               | `useEffect` cleanup                        |
| Stale product response         | Query keys + version checks                |
| WebSocket duplicate event      | Event ID deduplication                     |
| Missing WebSocket events       | Snapshot/replay reconciliation             |
| Wishlist across tabs           | BroadcastChannel + server state            |
| Wishlist across devices        | Backend persistence                        |
| Filter changes during autoplay | Stable product ID                          |
| Slow images                    | Lazy loading + CDN                         |
| Frequent product updates       | Targeted cache updates                     |
| Concurrent wishlist updates    | Idempotency + server concurrency rules     |

### **Testing strategy**

I would include these tests:

1. Previous/Next navigation at carousel boundaries.
2. Autoplay starts and stops correctly.
3. No duplicate interval after changing autoplay settings.
4. Filtering preserves the active product when possible.
5. Filtering to an empty collection doesn't crash.
6. A stale API response cannot replace a newer product version.
7. Duplicate WebSocket events are ignored.
8. Wishlist updates appear in another tab.
9. A failed image displays a fallback.
10. Virtualized product lists maintain stable selection while scrolling.

## **Part 5: Interview-ready senior-level answer**

You can explain the complete design like this:

> I would separate server state, UI state, and real-time synchronization.
>
> For server state, I would use TanStack Query with cursor-based pagination and query keys based on product filters. For UI state, I would use local state or a custom carousel hook.
>
> Since the carousel supports thousands of products, I would implement virtualization, lazy image loading, stable product IDs, and memoized product cards where profiling justifies them.
>
> Autoplay would be managed through `useEffect` with proper cleanup. It would pause when the user interacts, the page becomes inactive, or reduced-motion preferences require it.
>
> For real-time updates, I would use WebSockets with event IDs and product versions. I would reject stale events and reconcile missed events through REST APIs.
>
> Wishlist changes would be persisted by the backend and synchronized across tabs using BroadcastChannel notifications.
>
> Finally, I would maintain the selected product using its stable ID rather than its array index. When filters change, I would preserve the selected product if it remains available; otherwise, I would select a valid fallback. This prevents invalid indexes, stale selection, and autoplay errors.

## **Part 6: What makes this a senior-level solution?**

The key distinction is between three different kinds of state:

| State type            | Example                             | Authority              |
| --------------------- | ----------------------------------- | ---------------------- |
| Server state          | Product price, stock, wishlist      | Backend                |
| UI state              | Active product, filter, autoplay    | React                  |
| Synchronization state | Event version, last processed event | Client/server protocol |

A senior developer should avoid mixing these responsibilities.

**The most important takeaway:** A carousel is not just an image slider when it handles thousands of products and real-time updates. It becomes a small client-side distributed system, where identity, ordering, caching, lifecycle management, and consistency matter.
