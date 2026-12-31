# 3. Reducing Image Bytes

## Resize Images

Bad:

```text
4000px image
displayed at 400px
```

Good:

```text
Serve the correct dimensions
```

Serving images at the appropriate display size reduces unnecessary transfer.

***

## Use Modern Formats

```text
JPEG
PNG
WebP
AVIF
```

WebP and AVIF generally provide more efficient compression than older formats.

***

## Compression

```text
Lossy
Lossless
```

Typical target:

```text
75–85% quality
```

Compression is one of the primary ways to reduce transferred image bytes.

***

## Metadata Removal

Remove:

```text
EXIF
GPS
Camera Information
```

to reduce image size.

***

