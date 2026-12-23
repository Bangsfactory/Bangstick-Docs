# 이미지 크기를 바꾸고 PNG 사본 저장하기

Studio Paint에서 16:9 사진을 축소해 PNG 사본을 만듭니다.

> 원본은 유지하고 모든 레이어가 보이는 1280 × 720 미리보기를 만들어 줘.

## 캔버스 확인

작업 사본을 열고 레이어 수와 가로세로 비율을 확인하세요. 16:9가 아니라면 원본 비율에 맞는 크기를 선택하거나 자를 영역을 먼저 정하세요.

```bash
bangs studio paint doc info --target TARGET
bangs studio paint layer list --target TARGET
```

## 모든 레이어 크기 변경

열린 문서가 바뀝니다. 저장하기 전에 너비, 높이, 레이어를 다시 확인하세요.

```bash
bangs studio paint image resize --target TARGET --width 1280 --height 720 --scope all --mode lanczos
bangs studio paint doc info --target TARGET
```

## 별도 이미지로 저장

새 경로를 지정하세요. 결과물은 레이어를 합친 이미지입니다. 이후에도 레이어를 수정하려면 편집용 프로젝트를 따로 보관하세요.

```bash
bangs studio paint doc save path --target TARGET --path "PREVIEW.png"
```

반환된 이미지를 Photos로 열고 가장자리와 작은 글씨, 투명 부분을 확인하세요.
