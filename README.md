# LIFT LOG — Kim's Training App

12주 블록 주기화 운동 기록 앱.

## 배포 (Vercel)

1. 이 폴더의 모든 파일을 GitHub repo에 업로드
2. Vercel에서 New Project → 그 repo 선택 → Deploy
3. 끝. URL 받고 폰 홈 화면에 추가

## 로컬 개발 (선택)

```bash
npm install
npm run dev
```

## 데이터 저장

- 브라우저의 localStorage에만 저장됨
- 서버에는 안 감 (Vercel은 코드만 호스팅)
- 폰 바꿀 때는 헤더 "백업" 버튼으로 JSON 코드 추출 후 신폰에서 "복원"
