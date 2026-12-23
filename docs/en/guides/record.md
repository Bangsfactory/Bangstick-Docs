# Record a screen and check the saved MP4

Capture a short demonstration of a screen you can share. Close private notifications first.

> Record ten seconds of the demo screen. Keep the microphone off.

## Pick a source

Open Screen Recorder and choose a monitor or region. Review the audio selection. In the command output choose a screen with recording enabled and use its source ID.

```bash
bangs record sources
```

## Record and finalize

Use a new output filename. Keep the recording ID returned by start. Replace RECORDING_ID with that ID when checking state.

```bash
bangs record start --source SOURCE_ID --duration 10 --audio none --savepath "DEMO.mp4"
bangs record status RECORDING_ID
```

Wait until the state is completed. To finish early, use the following only for your own active session.

```bash
bangs record stop RECORDING_ID
```

Closing the recorder panel does not end the session. Open the final path in Media Player and check the picture, duration and audio.
