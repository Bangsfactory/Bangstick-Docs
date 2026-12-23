# PDF에서 조항과 근거 페이지 찾기

검색어를 찾은 다음 문단 전체를 읽고 근거 페이지를 확인합니다.

> 보증 조항과 예외 조건을 각각 찾아서 근거 페이지와 같이 보여 줘.

Studio에서 PDF 탭을 선택하고 `bangs ps`로 대상 ID를 확인하세요. 아래 검색어를 문서에 적힌 짧은 구절로 바꾸세요.

```bash
bangs studio pdf info --target TARGET
bangs studio pdf search --target TARGET --query 'warranty' --limit 5
```

검색 결과의 뷰어 페이지 번호를 PAGE에 넣으세요. 첫 페이지는 1입니다.

```bash
bangs studio pdf page text --target TARGET --page PAGE
```

문장이 다음 페이지로 이어지면 그 부분도 읽으세요. 뷰어와 인쇄 페이지 번호는 구분해서 기록하세요. 스캔 문서에서 검색 결과가 비어 있으면 화면을 확인해야 합니다. 검색 결과만으로 조항이 없다고 결론 내리기 어렵습니다.
