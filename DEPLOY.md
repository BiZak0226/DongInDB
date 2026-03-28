# 실행 & 배포 가이드

## 로컬 실행 (CRUD 포함)

```bash
# 1. 의존성 설치
npm install

# 2. 서버 시작
npm start
# → http://localhost:8080

# 개발 중 파일 변경 감지 (Node 18+)
npm run dev
```

admin.html 상단에 **"● API 모드 — 저장 즉시 반영"** 이 표시되면 CRUD가 활성화된 상태예요.

---

## Railway 배포 (무료, 소수 팀)

1. [GitHub](https://github.com)에 이 폴더를 레포로 올리기
   ```bash
   git init
   git add .
   git commit -m "init"
   git remote add origin https://github.com/YOUR/REPO.git
   git push -u origin main
   ```

2. [railway.app](https://railway.app) 접속 → **New Project → Deploy from GitHub**

3. 레포 선택하면 자동 배포 시작 (railway.toml 감지)

4. 배포 완료 후 Settings → Domains에서 URL 확인

> **주의:** Railway 무료 플랜은 월 500시간(~21일) 제공.  
> 행사 기간에만 켜두면 무료로 충분해요.

---

## API 엔드포인트

| Method | URL | 설명 |
|--------|-----|------|
| GET | `/api/booths` | 전체 부스 목록 |
| GET | `/api/booths/:id` | 부스 단일 조회 |
| PUT | `/api/booths/:id` | 부스 수정 (공지 필드 보호) |
| GET | `/api/artists` | 전체 참여자 목록 |
| GET | `/api/artists/:id` | 참여자 단일 조회 |
| POST | `/api/artists` | 참여자 추가 |
| PUT | `/api/artists/:id` | 참여자 수정 (없으면 생성) |
| DELETE | `/api/artists/:id` | 참여자 삭제 |
| GET | `/api/health` | 서버 상태 확인 |

---

## 정적 모드 (API 없이)

서버 없이 HTML 파일만 사용할 때 admin.html이 자동으로 **정적 모드**로 전환됩니다.
편집 후 "JSON 내보내기" 버튼으로 파일을 다운로드해서 `data/` 폴더에 덮어쓰세요.
