# 에이전트로 Bangstick 사용하기

이 문서는 Bangstick 관리 셸 또는 연결한 데스크톱 도구에서 사용합니다. 문서를 읽는 것만으로는 앱 연결이나 실행 권한이 생기지 않습니다.

## 기능 찾기

오프라인에서도 이 저장소를 내려받고 최상위 폴더에서 Node.js로 검색할 수 있습니다. 아래 검색은 로컬 색인만 사용합니다.

```bash
node scripts/lookup.mjs "subtitle shift"
node scripts/lookup.mjs --exact "bangs studio media subtitle shift"
```

Bangstick에서 현재 명령 구조와 설치된 앱 ID를 확인하세요. 자연어 도구 검색은 일부 결과만 반환합니다.

```bash
bangs --help
bangs app list
bangs search tool "bangs studio media subtitle shift"
bangs studio media subtitle shift --help
```

명령이 다르면 현재 설치된 도움말을 따르세요. 외부 서비스는 로그인이 필요할 수 있습니다. 전용 함수가 없다면 [앱 목록](apps.md)에서 화면 조작이나 관련 공통 명령을 확인하세요.

## 작업할 문서 확인

TARGET은 현재 세션의 창 ID로 바꾸세요. 제목과 편집 모드, 선택한 탭, 미저장 변경을 확인하세요. 화면을 이동한 후에는 동작 ID를 새로 읽으세요. 예제 ID를 실제 창에 그대로 사용하면 안 됩니다.

```bash
bangs ps
bangs inspect --target TARGET --query "Open"
```

## 작업 완료 기준

1. 변경 전 문서와 트랙, 셀 범위 또는 계정을 확인합니다.
2. 필요한 부분만 변경하세요. 덮어쓰기, 비용 발생, 업로드, 메시지 발송은 요청 범위에 포함되는지 확인합니다.
3. 작업이 대기열에 들어가면 ID를 보관하고 해당 상태 명령으로 조회합니다.
4. 변경된 상태를 다시 읽거나 결과물을 엽니다. 시간이 초과되면 쓰기를 반복하기 전에 완료 여부를 확인합니다.
5. 결과 경로와 변경한 내용, 확인하지 못한 부분을 보고합니다.

## 색인 사용법

[capabilities.json](../../capabilities.json)에서 명령을 찾으세요. reference는 저장소의 문서 위치이며 markdown은 빌드한 문서 사이트의 상대 경로입니다. 권한 표시는 앱이 제공한 값입니다. unspecified는 효과를 별도 확인해야 한다는 의미입니다. 그룹 항목 아래에는 여러 동작이 있을 수 있습니다.
