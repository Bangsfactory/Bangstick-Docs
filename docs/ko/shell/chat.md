# bangs chat

에이전트 패널과 글·음성 입력을 관리합니다. 메시지를 보내기 전에 대상을 확인하세요.

```bash
bangs chat --help
```



## 명령어 상세



| 명령 | 권한 | 기능 원문 |
| --- | --- | --- |
| [`chat`](../../../reference/chat.md#bangs-chat) | 도움말 확인 | Check status, open, inspect or control the StartMenu chat. Use voice to transcribe and send a WAV, then bangs chat voice-status… |
| [`chat act`](../../../reference/chat.md#bangs-chat-act) | 도움말 확인 | Execute one inspected chat action; sending a message may start inference. |
| [`chat capture`](../../../reference/chat.md#bangs-chat-capture) | 도움말 확인 | Capture only the open agent chat panel, excluding other windows. |
| [`chat inspect`](../../../reference/chat.md#bangs-chat-inspect) | 도움말 확인 | Inspect the open chat. Use --offset with next_offset for controls and --text-offset with next_text_offset for text. Use bangs… |
| [`chat open`](../../../reference/chat.md#bangs-chat-open) | 도움말 확인 | Open the selected or specified existing StartMenu chat. No message is sent. Inspect after opening. |
| [`chat status`](../../../reference/chat.md#bangs-chat-status) | 도움말 확인 | Read chat, runs, pending question/approval kinds, active and archived Goals without opening or switching conversations. Use… |
| [`chat voice`](../../../reference/chat.md#bangs-chat-voice) | 도움말 확인 | Transcribe a WAV using the selected agent's STT and automatically submit to the open chat. Returns a job ID immediately. Does… |
| [`chat voice-status`](../../../reference/chat.md#bangs-chat-voice-status) | 도움말 확인 | Read a voice job: running, submitted, or failed. Submitted means chat accepted the transcript, not that its answer has… |
