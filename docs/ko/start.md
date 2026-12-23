# Bangstick에서 첫 작업하기

PDF에서 필요한 문장을 찾고 원본 페이지와 대조합니다. 직접 고른 문서를 읽기만 하는 예제입니다.

## 처음 설치했다면

[공식 사이트](https://bangstick.space/)에서 Windows용 Bangstick을 내려받고 초기 설정에서 언어를 선택하세요. 설정에서 사용할 AI 서비스, CLI 에이전트 또는 로컬 모델을 연결하세요. 선택한 서비스로 처리해도 되는 문서를 사용하세요.

## 대화로 요청하기

Studio에서 PDF를 열고 해당 탭을 선택한 뒤 에이전트에게 요청하세요.

> 열린 PDF에서 ‘보증’을 찾아서 페이지 번호, 근거 한 문장, 보증 기간을 알려 줘. 문서에 없는 내용은 없다고 표시해 줘.

표지 때문에 문서에 인쇄한 번호와 뷰어의 페이지 번호가 다를 수 있습니다. 원문에서 결과를 확인하세요.

## 에이전트로 직접 확인하기

Bangstick에 연결된 셸에서 설치된 앱과 열린 창을 확인하세요. 일반 운영체제 터미널에서는 연결 기능이 제공되지 않을 수 있습니다.

```bash
bangs app list
bangs ps
```

TARGET에 방금 확인한 Studio 대상 ID를 넣으세요. 작업 중에는 같은 문서 탭을 유지하세요. 영문 예제의 검색어는 실제 문서에 맞게 바꾸세요.

```bash
bangs studio pdf info --target TARGET
bangs studio pdf search --target TARGET --query 'warranty' --limit 5
```

[PDF 가이드](guides/pdf.md)에서 검색된 페이지를 읽는 방법을 확인하세요. 대상이 없으면 Studio에서 파일이 열렸는지 확인하고 대상을 다시 찾으세요. 스캔한 문서는 화면 확인이 필요할 수 있습니다.

## 이어서 보기

[앱 목록](apps.md) · [에이전트 사용법](agents.md) · [명령어 찾기](commands.md)
