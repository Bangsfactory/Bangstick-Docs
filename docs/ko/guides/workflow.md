# 로컬 AI 워크플로 실행 전 점검

기존 .bflow에 필요한 모델과 연결, 입력값을 확인해 불필요한 생성을 줄입니다.

> 이 컴퓨터에서 내 워크플로를 실행할 수 있는지 부족한 항목부터 알려 줘.

## 그래프 점검

Workflow Studio에서 그래프와 미저장 변경을 확인하세요. PROJECT.bflow는 저장된 문서 경로로 교체합니다. 편집 중인 초안을 검증할 때는 세션 ID를 사용하세요.

```bash
bangs workflow sessions
bangs workflow models
bangs workflow validate --file "PROJECT.bflow"
```

누락된 입력이나 모델 문제를 먼저 해결하세요. 설치 전에는 모델 이용 조건, 다운로드 크기, 장치 요구 사항을 확인하세요.

## 준비되면 한 번 실행

검증을 통과하고 실행하기로 결정했다면 아래 명령으로 실행하세요. 연결이 끊겼을 때는 다시 실행하기 전에 기록을 확인하세요.

```bash
bangs workflow run --file "PROJECT.bflow" --wait
bangs workflow history --file "PROJECT.bflow"
```

반환된 경로에서 실제 결과물을 열어 확인하세요. 워크플로 문서와 생성된 파일은 각각 보관됩니다.
