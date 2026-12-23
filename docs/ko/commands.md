# 명령어 찾기

명령 링크에서 구문·옵션·제약을 확인하세요. 공통 명령에는 하위 메뉴가 포함됩니다. 권한 표기가 없으면 실행 전에 효과를 확인하세요.

## 앱 전용 명령



| 앱 | 명령 수 |
| --- | --- |
| [Studio](apps/studio.md) | 290 |
| [Browser](apps/browser.md) | 15 |
| [3D](apps/3d.md) | 194 |
| [Game](apps/game.md) | 40 |
| [GitHub](apps/github.md) | 42 |
| [Microsoft Tools](apps/microsoft.md) | 44 |
| [Aether Titans](apps/aether-titans.md) | 3 |



## 공통 명령



| 분류 | 기능 |
| --- | --- |
| [`bangs search`](shell/search.md) | 파일·도구·작업 기록·웹 페이지를 찾습니다. 먼저 검색 범위를 선택하세요. |
| [`bangs history`](shell/history.md) | 대화와 작업 기록을 조회합니다. 특정 결과를 확인할 때 참조 ID를 사용하세요. |
| [`bangs read`](shell/read.md) | 파일 또는 결과 참조를 읽습니다. 긴 문서는 페이지나 반환된 커서로 이어서 읽으세요. |
| [`bangs edit`](shell/edit.md) | 파일에서 한 번만 등장하는 구간을 바꿉니다. 수정 후 해당 부분을 다시 읽으세요. |
| [`bangs write`](shell/write.md) | 새 파일을 만듭니다. 대상 경로와 덮어쓰기 여부를 먼저 확인하세요. |
| [`bangs web`](shell/web.md) | 공개 파일을 내려받고 저장 경로를 확인합니다. 웹 페이지 읽기에는 웹 검색을 사용하세요. |
| [`bangs app`](shell/app.md) | 설치 목록을 보거나 앱을 만들고 검증해 로컬에 등록합니다. 스토어 게시는 별도 작업입니다. |
| [`bangs ps`](shell/ps.md) | 실행 중인 창과 탭을 확인합니다. 문서가 여러 개라면 현재 대상 ID를 사용하세요. |
| [`bangs open`](shell/open.md) | 앱·파일·폴더·웹 주소를 엽니다. 새 창 또는 재사용된 창의 대상을 확인하세요. |
| [`bangs capture`](shell/capture.md) | 글자로 구분하기 어려운 화면을 확인합니다. 필요한 창이나 영역만 선택하세요. |
| [`bangs inspect`](shell/inspect.md) | 화면 문구와 사용 가능한 동작을 읽습니다. 화면이 바뀌면 다시 조회하세요. |
| [`bangs click`](shell/click.md) | 최신 캡처의 위치를 클릭합니다. 다음 작업 전에 바뀐 화면을 확인하세요. |
| [`bangs act`](shell/act.md) | 현재 화면에서 받은 동작 ID를 실행합니다. 재시도 전 실제 변경 여부를 확인하세요. |
| [`bangs input`](shell/input.md) | 대상 창에 입력합니다. 텍스트를 입력하기 전에 포커스를 확인하세요. |
| [`bangs call`](shell/call.md) | 등록된 함수 ID와 인수로 호출합니다. 이름이 있는 명령을 먼저 확인하세요. |
| [`bangs mcp`](shell/mcp.md) | 도구 서버와 연결을 관리합니다. 인증 후 연결된 계정과 사용할 수 있는 명령을 확인하세요. |
| [`bangs result`](shell/result.md) | 이전 동작을 반복하지 않고 보관된 결과를 조회합니다. |
| [`bangs select`](shell/select.md) | 등록된 앱을 ID로 선택하고 대상을 확인합니다. |
| [`bangs hub`](shell/hub.md) | AppHub 검색·배포 버전 조회·설치·비공개 초안을 관리합니다. 게시자와 버전부터 확인하세요. |
| [`bangs close`](shell/close.md) | 편집 내용을 저장한 후 선택한 대상을 닫습니다. |
| [`bangs focus`](shell/focus.md) | 앱 창을 활성화하고 작업할 문서가 맞는지 확인합니다. |
| [`bangs host`](shell/host.md) | 허용된 운영체제 창을 조작합니다. 사용 가능한 작업과 대상 창부터 확인하세요. |
| [`bangs observe`](shell/observe.md) | 작업 중 창 하나의 변화를 관찰합니다. 확인이 끝나면 관찰을 종료하세요. |
| [`bangs record`](shell/record.md) | 장치를 확인하고 화면·소리를 녹화하거나 시간별 프레임을 썸네일 모음으로 만듭니다. |
| [`bangs reload`](shell/reload.md) | 미저장 작업을 확인한 뒤 새로고침합니다. 이후 동작 목록을 다시 읽으세요. |
| [`bangs stop`](shell/stop.md) | 실행 중인 앱 대상을 닫습니다. 녹화 종료에는 녹화 전용 명령을 사용하세요. |
| [`bangs window`](shell/window.md) | 대상이 속한 창을 관리합니다. 같은 창에 있는 다른 탭에도 영향을 줄 수 있습니다. |
| [`bangs desktop`](shell/desktop.md) | 바탕화면 간격·격자·라벨을 관리합니다. 변경 전에 현재 설정 버전을 확인하세요. |
| [`bangs theme`](shell/theme.md) | 스타일·색상·배경을 확인하고 변경 후 화면에서 결과를 검토합니다. |
| [`bangs model`](shell/model.md) | 모델 공급자·로컬 엔진·공유 자원을 조회합니다. 설치 전 호환성과 저장 공간을 확인하세요. |
| [`bangs generate`](shell/generate.md) | 단일 생성 작업을 준비하거나 실행하고 결과를 확인합니다. 재사용할 그래프는 workflow로 관리하세요. |
| [`bangs config`](shell/config.md) | 설정 항목을 읽고 변경합니다. 변경 확인에 필요한 현재 설정 버전을 보관하세요. |
| [`bangs workflow`](shell/workflow.md) | 모델 확인부터 .bflow 준비와 실행, 결과 조회까지 지원합니다. 재실행 전 기존 작업 상태를 확인하세요. |
| [`bangs batch`](shell/batch.md) | 여러 작업을 순서대로 실행합니다. 뒤에서 실패해도 앞선 변경이 남을 수 있으니 각 결과를 확인하세요. |
| [`bangs control`](shell/control.md) | 선택한 창에 요청을 전달하고 결과 상태를 확인합니다. 판단 모델 설정이 필요합니다. |
| [`bangs cp`](shell/cp.md) | 캡처나 첨부 참조를 파일로 저장합니다. 대상 파일이 이미 있는지 확인하세요. |
| [`bangs job`](shell/job.md) | 백그라운드 작업 ID로 상태와 로그, 최종 결과를 확인합니다. |
| [`bangs reverse`](shell/reverse.md) | 분석 권한이 있는 자체 앱에서 제공하는 네이티브 진단 범위를 확인합니다. |
| [`bangs script`](shell/script.md) | 로컬 텍스트를 필터링하거나 스크립트를 재사용합니다. 실행 전 입력값과 변경 범위를 확인하세요. |
| [`bangs chat`](shell/chat.md) | 에이전트 패널과 글·음성 입력을 관리합니다. 메시지를 보내기 전에 대상을 확인하세요. |
| [`bangs decision`](shell/decision.md) | 텍스트·화면·이미지에 따라 선택지를 고릅니다. 실제 실행 전에 선택 결과를 검토하세요. |
| [`bangs notify`](shell/notify.md) | 알림 또는 음성 메시지를 준비합니다. 음성으로 읽기 전에 민감한 내용이 있는지 확인하세요. |
