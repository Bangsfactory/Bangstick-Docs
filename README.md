# Bangstick

[English docs](https://bangsfactory.github.io/Bangstick-Docs/) · [한국어 문서](https://bangsfactory.github.io/Bangstick-Docs/ko/) · [Get Bangstick](https://bangstick.space/) · [Windows releases](https://github.com/Bangsfactory/bangstick/releases) · [한국어](#한국어)

Bring a browser, documents, media tools and AI agents into one Windows workspace. Use an assistant to find a clause, prepare a video or check a local workflow. Each guide pairs a request you can try with the commands an agent can use to verify the result.

![Bangstick workspace with apps and an agent panel](https://bangstick.space/assets/01-workspace.webp)

[First task](docs/en/start.md) · [All apps](docs/en/apps.md) · [Command finder](docs/en/commands.md) · [Developers](docs/en/developers.md) · [Coverage](docs/en/changes.md)

## Pick a task

| I want to… | English | 한국어 |
| --- | --- | --- |
| Fix subtitle timing | [Shift one subtitle track](docs/en/guides/subtitles.md) | [자막 싱크 맞추기](docs/ko/guides/subtitles.md) |
| Produce a vertical MP4 | [Export 1080 × 1920](docs/en/guides/export.md) | [세로 MP4 내보내기](docs/ko/guides/export.md) |
| Check an invoice total | [Verify a sum and export CSV](docs/en/guides/spreadsheet.md) | [합계 확인 및 CSV 저장](docs/ko/guides/spreadsheet.md) |
| Check a contract | [Cite a PDF page](docs/en/guides/pdf.md) | [PDF 근거 찾기](docs/ko/guides/pdf.md) |
| Make an image preview | [Resize a PNG copy](docs/en/guides/paint.md) | [PNG 사본 만들기](docs/ko/guides/paint.md) |
| Inspect a local AI graph | [Validate a workflow](docs/en/guides/workflow.md) | [생성 전 모델과 입력 확인](docs/ko/guides/workflow.md) |
| Record a demo | [Record a screen](docs/en/guides/record.md) | [화면 녹화하기](docs/ko/guides/record.md) |
| Check a Word document | [Read DOCX](docs/en/guides/docx.md) | [DOCX 읽기](docs/ko/guides/docx.md) |
| Work with a website | [Select the right tab](docs/en/guides/browser.md) | [브라우저 탭 확인](docs/ko/guides/browser.md) |
| Review a 3D model | [Check GLB export](docs/en/guides/3d.md) | [3D 모델 점검](docs/ko/guides/3d.md) |
| Prepare a game build | [Validate a game project](docs/en/guides/game.md) | [게임 프로젝트 진단](docs/ko/guides/game.md) |

## For agents

[Agent guide](docs/en/agents.md) · [SKILL.md](skills/bangstick/SKILL.md) · [llms.txt](llms.txt) · [capabilities.json](capabilities.json)

Search a downloaded copy without a network connection or npm install. Run `node scripts/lookup.mjs "subtitle shift"` from the repository root.

Inside a connected Bangstick shell, start with read-only discovery. Look up the exact command for the installed version before executing a change.

```bash
bangs app list
bangs ps
bangs studio media subtitle shift --help
```

Use the current target, check the intended file, make one change and verify the result. Never reuse a temporary target from an earlier session.

## 한국어

Bangstick은 브라우저, 문서, 이미지, 영상과 AI 에이전트를 한 작업 공간에서 사용할 수 있는 Windows 앱입니다. 위 표에서 해 보고 싶은 작업을 고르세요. 각 가이드에는 요청 예시와 실행 명령, 결과 확인 방법이 있습니다.

[공식 사이트](https://bangstick.space/)에서 앱을 설치하고 초기 설정에서 사용할 AI를 선택하세요. 명령어는 Bangstick에 연결된 셸에서 실행합니다. 예제의 TARGET은 현재 창 ID로 바꾸세요.


[시작하기](docs/ko/start.md) · [앱 목록](docs/ko/apps.md) · [에이전트 사용법](docs/ko/agents.md) · [명령어 찾기](docs/ko/commands.md) · [앱 개발](docs/ko/developers.md) · [수록 범위](docs/ko/changes.md)

## Coverage and contributions

The 2026-12-23 Windows sample includes 31 app guides, 628 app commands and 335 shell help topics. This catalog records supported syntax and examples. The installed command set depends on the build, app versions and connected services. See [maintenance and verification](CONTRIBUTING.md) to update the docs.
