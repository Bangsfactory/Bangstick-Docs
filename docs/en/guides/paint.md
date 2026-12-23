# Resize an image and save a PNG copy

Make a smaller copy of a 16:9 image in Studio Paint while keeping the original file.

> Create a 1280 × 720 preview that includes all layers. Leave the original untouched.

## Check the canvas

Open a working copy. Confirm the layer count and aspect ratio. If the canvas is not 16:9, choose proportional dimensions or agree on a crop before resizing.

```bash
bangs studio paint doc info --target TARGET
bangs studio paint layer list --target TARGET
```

## Resize all layers

This edits the open document. Recheck its width, height and layers before saving.

```bash
bangs studio paint image resize --target TARGET --width 1280 --height 720 --scope all --mode lanczos
bangs studio paint doc info --target TARGET
```

## Write a separate image

Choose a fresh destination. This produces a flattened file. Keep the editable project separately for future layer edits.

```bash
bangs studio paint doc save path --target TARGET --path "PREVIEW.png"
```

Open the returned image in Photos. Check the edges, small lettering and transparency.
