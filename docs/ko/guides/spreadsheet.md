# 스프레드시트 합계 검증과 CSV 내보내기

통합 문서 전체를 읽지 않고 현재 시트의 범위와 합계를 확인합니다. 수식을 넣어 볼 때는 사본을 사용하세요.

> B2부터 B6까지 확인하고 B7이 비어 있을 때만 합계를 넣어 줘.

## 시트 확인

Studio에서 시트를 선택하세요. 시트 이름과 사용 범위, 결과를 넣을 셀을 확인합니다. TARGET은 현재 창 ID로 바꾸세요.

```bash
bangs studio spreadsheet doc info --target TARGET
bangs studio spreadsheet used range --target TARGET
bangs studio spreadsheet get --target TARGET --range B2:B7
```

## 수식 입력 및 검산

B7에 값이나 수식이 있으면 중단하세요. B2부터 B6까지 값이 10, 20, 30, 40, 50이라면 다음 계산 결과는 150입니다. 실제 원본 값의 합계와 대조하세요.

```bash
bangs studio spreadsheet formula --target TARGET --address B7 --formula '=SUM(B2:B6)'
bangs studio spreadsheet get --target TARGET --range B7
```

## 현재 시트 내보내기

새 .csv 경로를 선택하세요. 수식·서식·다른 시트가 필요하면 원래 통합 문서를 보관하세요.

```bash
bangs studio spreadsheet export csv --target TARGET --path "OUTPUT.csv"
```

생성된 CSV를 열어 첫 행과 합계를 확인하세요.
