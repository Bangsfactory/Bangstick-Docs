# 게임 빌드 전 프로젝트 진단

내보내기 전에 게임 패키지를 검사하고 누락 파일이나 모듈 경로 오류를 찾습니다.

> 빌드 전에 막히는 부분을 확인하고 처음 실패한 경로와 수정할 내용을 알려 줘.

Game에서 프로젝트를 연 뒤 정확한 대상 ID를 사용하세요. 검증 결과에서 첫 번째 구체적인 오류를 확인하세요.

```bash
bangs game project info --target TARGET
bangs game project validate --target TARGET --syntax
```

패키지 진입점과 에셋, 모듈 경로의 대소문자를 확인하세요. 이미 실행한 게임은 로그에서 시작 단계의 오류와 플레이 중 문제를 구분할 수 있습니다.

```bash
bangs game runtime logs --target TARGET --limit 20
```

문제를 수정한 뒤 검증을 반복하세요. 통과한 프로젝트도 대상 플랫폼에서 플레이 테스트가 필요합니다.
