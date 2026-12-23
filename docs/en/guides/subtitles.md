# Fix subtitles that appear half a second early

Move SRT or VTT subtitles later in Studio Media. A cue that started at 12.0 seconds should start at about 12.5 seconds afterward.

> Shift the Korean subtitles 0.5 seconds later. Leave my title cards and other tracks alone.

## Check the track

Open the project in Studio Media. Pick a clearly spoken line near the beginning and another near the end. If the timing error grows over time, a single offset will only fix part of the video. Save a project copy before editing.

Choose the Studio target from `bangs ps`. Replace TRACK with the exact subtitle track ID. Ordinary text overlays are excluded.

```bash
bangs studio media track list --target TARGET
bangs studio media subtitle list --target TARGET --track TRACK
```

## Apply one change

Only proceed if the listed cues are on the intended track. Omitting the track would move all marked subtitles.

```bash
bangs studio media subtitle shift --target TARGET --track TRACK --seconds 0.5
bangs studio media subtitle list --target TARGET --track TRACK
```

## Verify before export

Compare the same cue IDs and counts. Times are rounded to frames. A negative offset moves subtitles earlier and fails if any resulting time is below zero. If a response is interrupted, list cues before retrying to avoid applying the offset twice. Play both sample lines, then [export the video](export.md).
