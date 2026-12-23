# 화면 녹화와 MP4 저장 확인

공개해도 되는 화면으로 짧은 시연 영상을 만듭니다. 먼저 개인 알림을 닫으세요.

> 시연용 화면을 10초 동안 녹화해 줘. 마이크는 꺼 줘.

## 대상 선택

Screen Recorder에서 모니터나 영역을 선택하고 소리 입력을 확인하세요. 명령 결과에서 녹화 가능한 화면을 골라 소스 ID를 확인합니다.

```bash
bangs record sources
```

## 녹화와 저장 확인

새 파일명을 사용하세요. 시작할 때 반환된 녹화 ID를 보관하고 RECORDING_ID에 넣어 상태를 확인하세요.

```bash
bangs record start --source SOURCE_ID --duration 10 --audio none --savepath "DEMO.mp4"
bangs record status RECORDING_ID
```

완료 상태까지 기다리세요. 일찍 끝내고 싶다면 직접 시작한 녹화에만 다음 명령을 사용하세요.

```bash
bangs record stop RECORDING_ID
```

녹화 창을 닫아도 녹화는 계속될 수 있습니다. 최종 파일을 Media Player에서 열어 화면과 재생 시간, 소리를 확인하세요.
