# 세로 영상을 1080 × 1920으로 내보내기

Studio Media에서 세로 MP4 파일을 만듭니다. 편집용 .bmedia에는 원본 미디어 경로가 들어갑니다. 완성 영상은 별도 파일로 저장하세요.

## 원본과 화면 배치 확인

> 프로젝트 크기는 유지하고 원본이 잘리지 않게 세로 영상으로 만들어 줘.

타임라인에서 누락된 원본을 확인하세요. TARGET은 창 ID, OUTPUT.mp4는 새 파일 경로로 교체하세요. 같은 이름의 파일은 덮어쓸 수 있습니다.

```bash
bangs studio media project info --target TARGET
bangs studio media media validate --target TARGET
```

`contain`은 원본 전체를 담으며 여백이 생길 수 있습니다. 가장자리를 잘라도 화면을 채우려면 `cover`를 선택하세요. 내보내기 설정은 출력물에 적용됩니다.

```bash
bangs studio media export start --target TARGET --path "OUTPUT.mp4" --output-width 1080 --output-height 1920 --output-fit contain
```

## 같은 작업을 끝까지 조회

같은 창을 유지하고 반환된 jobId를 JOB에 넣으세요. 작업 ID는 대기열에 등록됐다는 의미입니다.

```bash
bangs studio media export status --target TARGET --job-id JOB
```

완료 상태와 실제 경로를 확인하세요. Media Player에서 재생 길이, 처음과 마지막 장면, 소리를 점검하세요. 크기 제한 오류가 나면 `bangs studio media export start --help`를 확인하고 출력 구간을 줄이거나 비트레이트를 낮추세요.
