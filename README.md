# ksl_quiz 사용방법

## 1. 라이브러리 설치

1. requirements.txt가 있는 폴더로 이동
2. 다음 명령으로 설치

```text
pip install -r requirements.txt
```

---

## 2. 서버 실행

### 2-1. 수화 퀴즈 서버

1. 폴더 이동
```text
cd word_quiz\backend
```

2. 서버 실행
```text
uvicorn main:app --reload --port 8000
```

3. 프런트 열기
- `index\index.html` 을 Live Server로 열기

4. 사용
- 웹캠 허용 → 카테고리 선택 → [시작] 클릭
- 제시된 단어에 맞춰 수화 → 결과 팝업 확인

---

## 3. 참고/문제 해결

- 카메라가 안 잡힘: localhost에서만 카메라 허용되는 브라우저가 있어요. Live Server로 열어보세요.
- 서버 종료: 터미널에서 Ctrl + C
- 한글 경로 주의: 프로젝트 폴더를 `C:\ksl_quiz` 처럼 영문 경로에 두세요
