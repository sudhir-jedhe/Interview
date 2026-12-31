# 4. Responsive Images: `srcset`, `sizes`, and `<picture>`

## `srcset`

Provides multiple image options:

photo.jpg![Visualization](../../../../Assets/images/extracted/05-4-responsive-images-srcset-sizes-and-picture-d2289cb6-01.png)

Browser selects the most appropriate image for the device and viewport.

***

## `sizes`

Describes how much page space the image occupies:

(max-width: 600px) 100vw,800px![Visualization](../../../../Assets/images/extracted/05-4-responsive-images-srcset-sizes-and-picture-d2289cb6-02.png)

The browser combines this with device characteristics to choose an image candidate.

***

## `<picture>`

Used for:

```text
Format switching
Art direction
Different crops
```

Example:

&lt;picture&gt;&nbsp; mobile.webp&nbsp; desktop.jpg&lt;/picture&gt;![Visualization](../../../../Assets/images/extracted/05-4-responsive-images-srcset-sizes-and-picture-d2289cb6-03.png)

The `<picture>` element is specifically designed for format switching and art-direction scenarios.

***

