# 테스트용 로컬 앱 등록하기

새 작업 폴더에 작은 앱을 만듭니다. APP_PATH를 실제 폴더로 바꾸고 사용하지 않는 소문자 ID를 고르세요. 예제에서는 demo-notes를 사용합니다.

## 검증부터 시작

```bash
bangs app init "APP_PATH" --id demo-notes --title "Demo Notes"
bangs app validate "APP_PATH"
```

매니페스트, 스크립트, 선언된 동작을 확인하세요. 검증은 실행 코드를 호출하지 않고 패키지를 검사합니다. 기존 프로젝트는 init을 건너뛰고 폴더를 바로 검증하세요.

## 확인한 앱 등록

등록하면 로컬 앱 목록이 바뀝니다. 대상 폴더를 확인하고 진행하세요.

```bash
bangs app register local "APP_PATH" --manifest
bangs demo-notes --help
bangs demo-notes cmd list
```

등록 ID로 함수 목록을 확인하고 실제 빌드의 명령 이름을 따르세요. 쓰기 기능을 추가하기 전 읽기 동작과 오류 처리를 확인하세요. AppHub 공개는 별도 과정입니다.

## 에이전트가 쓰기 편한 명령

기능마다 짧은 목적과 입력 조건, 권한, 결과를 다시 읽는 방법을 제공하세요. 오래 걸리는 작업에는 취소 상태와 진행 조회 명령을 두세요.
