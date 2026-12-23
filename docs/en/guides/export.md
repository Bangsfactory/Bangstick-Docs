# Render a vertical 1080 × 1920 video

Produce a vertical MP4 from a Studio Media project. The editable .bmedia file keeps references to source files. It is separate from the final movie.

## Check sources and framing

> Keep the whole frame, preserve my project dimensions and export a new vertical video.

Open the timeline, check for missing media and choose a new output path ending in .mp4. Replace TARGET and OUTPUT.mp4. A named destination may be overwritten.

```bash
bangs studio media project info --target TARGET
bangs studio media media validate --target TARGET
```

`contain` retains the frame and can add empty space. Use `cover` if filling the frame matters more than preserving its edges. The export settings apply to this output.

```bash
bangs studio media export start --target TARGET --path "OUTPUT.mp4" --output-width 1080 --output-height 1920 --output-fit contain
```

## Follow the existing render

Keep the same window open. Replace JOB with the returned jobId. A job ID only confirms that the job entered the queue.

```bash
bangs studio media export status --target TARGET --job-id JOB
```

Check the final state and actual output location. Verify duration, first and last scene and audio in Media Player. For size-limit errors, select a shorter range or lower the bitrate after reviewing `bangs studio media export start --help`.
