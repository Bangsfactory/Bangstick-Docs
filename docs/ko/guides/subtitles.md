# 0.5초 먼저 뜨는 자막 맞추기

Studio Media에서 SRT·VTT 자막을 늦춥니다. 12초에 나오던 자막이 약 12.5초에 나오는지 확인하는 예제입니다.

> 한국어 자막만 0.5초 늦춰 줘. 제목과 다른 트랙은 그대로 둬.

## 트랙 확인

Studio Media에서 프로젝트를 열고 영상 앞쪽과 뒤쪽에서 발음이 분명한 대사를 하나씩 찾으세요. 뒤로 갈수록 오차가 커진다면 일괄 이동으로는 일부 구간만 맞습니다. 수정 전 프로젝트 사본을 저장하세요.

`bangs ps`의 Studio 대상을 TARGET에, 한국어 자막 트랙 ID를 TRACK에 넣으세요. 일반 텍스트는 자막 목록에 포함되지 않습니다.

```bash
bangs studio media track list --target TARGET
bangs studio media subtitle list --target TARGET --track TRACK
```

## 한 번만 이동

목록이 의도한 트랙과 일치하는지 확인하고 실행하세요. 트랙 옵션을 생략하면 모든 자막 트랙이 이동합니다.

```bash
bangs studio media subtitle shift --target TARGET --track TRACK --seconds 0.5
bangs studio media subtitle list --target TARGET --track TRACK
```

## 내보내기 전에 검증

같은 자막 ID의 시각과 전체 개수를 비교하세요. 시간은 프레임 단위로 반올림됩니다. 음수로 지정하면 앞당길 수 있으며 결과 시각이 0초 미만이면 실패합니다. 응답이 끊겼을 때는 목록을 다시 읽어 이중 이동을 방지하세요. 앞뒤 대사를 재생한 뒤 [영상으로 내보내세요](export.md).
