# bangs chat

Inspect the agent panel and manage text or voice input. Confirm the destination before sending a message.

```bash
bangs chat --help
```



## Reference



| Command | Access | Purpose |
| --- | --- | --- |
| [`chat`](../../../reference/chat.md#bangs-chat) | See help | Check status, open, inspect or control the StartMenu chat. Use voice to transcribe and send a WAV, then bangs chat voice-status… |
| [`chat act`](../../../reference/chat.md#bangs-chat-act) | See help | Execute one inspected chat action; sending a message may start inference. |
| [`chat capture`](../../../reference/chat.md#bangs-chat-capture) | See help | Capture only the open agent chat panel, excluding other windows. |
| [`chat inspect`](../../../reference/chat.md#bangs-chat-inspect) | See help | Inspect the open chat. Use --offset with next_offset for controls and --text-offset with next_text_offset for text. Use bangs… |
| [`chat open`](../../../reference/chat.md#bangs-chat-open) | See help | Open the selected or specified existing StartMenu chat. No message is sent. Inspect after opening. |
| [`chat status`](../../../reference/chat.md#bangs-chat-status) | See help | Read chat, runs, pending question/approval kinds, active and archived Goals without opening or switching conversations. Use… |
| [`chat voice`](../../../reference/chat.md#bangs-chat-voice) | See help | Transcribe a WAV using the selected agent's STT and automatically submit to the open chat. Returns a job ID immediately. Does… |
| [`chat voice-status`](../../../reference/chat.md#bangs-chat-voice-status) | See help | Read a voice job: running, submitted, or failed. Submitted means chat accepted the transcript, not that its answer has… |
