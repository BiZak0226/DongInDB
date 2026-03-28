# 코믹월드 331 부산 — 부스 인포 모음 사이트

비공식 팬메이드 사이트. 행사 참여 서클의 인포 이미지·굿즈·참여자 정보를 한 곳에서 확인할 수 있습니다.

---

## 파일 구조

```
comicworld-331/
│
├── index.html        부스 목록 (메인)
├── booth.html        부스 상세 페이지
├── artists.html      참여자 목록
├── artist.html       참여자 상세 페이지
├── map.html          인터랙티브 배치도
├── admin.html        인라인 편집 패널
├── converter.html    TSV/CSV → JSON 변환기
│
└── data/
    ├── booths.json   부스 데이터 (381개 서클)
    └── artists.json  참여자 데이터
```

---

## 실행 방법

파일을 직접 더블클릭하면 `fetch()`가 CORS 오류를 냅니다.  
반드시 **로컬 서버**를 통해 열어야 합니다.

```bash
# Python 3
python -m http.server 8080

# Node.js (npx 있을 때)
npx serve .
```

브라우저에서 `http://localhost:8080` 접속

---

## 데이터 구조

### booths.json — 부스 한 항목

```json
{
  "id": "ba-01",
  "name": "파란나비",
  "numbers": ["BA_01", "BA_02"],
  "displayNumber": "BA_01~BA_02",
  "spec": "전문",
  "days": ["토", "일"],
  "description": "서클 소개 한 줄",
  "infoImage": "https://... 또는 images/xxx.jpg",
  "tags": ["블루아카이브", "원피스"],
  "links": [
    { "type": "payment",   "label": "위치폼",          "url": "https://forms.gle/..." },
    { "type": "official",  "label": "코믹월드 홍보",    "url": "https://comicworld.co.kr/..." },
    { "type": "community", "label": "트위터 홍보글",    "url": "https://twitter.com/..." },
    { "type": "twitter",   "label": "",                 "url": "https://twitter.com/..." },
    { "type": "other",     "label": "기타 링크",        "url": "https://..." }
  ],
  "goods": [
    { "name": "단편집 Vol.1", "type": "동인지", "price": 8000 },
    { "name": "아크릴 키링",  "type": "굿즈",   "price": 12000 }
  ],
  "artists": ["artist_id_1", "artist_id_2"]
}
```

**spec 값:** `전문` / `청년` / `성덕` / `문구전문` / `문구청년` / `코스어성덕`  
**days 값:** `["토", "일"]` / `["토"]` / `["일"]`  
**links.type 값:** `payment` / `official` / `community` / `twitter` / `other`

### artists.json — 참여자 한 항목

```json
{
  "id": "twitter_handle",
  "nickname": "닉네임",
  "bio": "한 줄 소개",
  "tags": ["블루아카이브", "오리지널"],
  "links": {
    "twitter":   "https://twitter.com/handle",
    "pixiv":     "https://pixiv.net/users/12345678",
    "instagram": "https://instagram.com/handle",
    "youtube":   "https://youtube.com/@handle",
    "bluesky":   "https://bsky.app/profile/handle.bsky.social"
  },
  "events": [
    { "name": "코믹월드 331 부산", "booth": "ba-01", "days": ["토", "일"] }
  ],
  "avatar": ""
}
```

---

## 현재 구현 기능

### 공개 페이지

| 페이지 | 기능 |
|--------|------|
| **index.html** | 부스 목록, 이름 검색, 토·일 필터, 스펙 필터(전문/청년 등) |
| **booth.html** | 인포 이미지, 외부 링크(결제·홍보·커뮤니티), 굿즈 목록, 참여자 카드 |
| **artists.html** | 참여자 목록, 이름 검색, 태그 필터 |
| **artist.html** | 참여자 상세 — SNS 링크, 참여 행사 목록 |
| **map.html** | Canvas 배치도 — 클릭으로 사이드바에 부스 정보 표시, 토·일 필터, 확대/축소·드래그 |

### 관리 도구

| 페이지 | 기능 |
|--------|------|
| **admin.html** | 부스 목록 좌측 탐색, 우측에서 설명·인포URL·작품 태그·굿즈·참여자·외부링크 편집, 완료 후 JSON 내보내기 |
| **converter.html** | 구글 시트/엑셀 TSV·CSV 붙여넣기 → JSON 변환 (부스·참여자·굿즈 탭), 기존 JSON과 병합·업데이트·교체 선택, 다운로드 |

---

## 미구현 / 향후 과제

| 항목 | 설명 |
|------|------|
| **실제 배치도 좌표** | map.html의 mapX/mapY가 자동 계산 값. 실제 배치도 이미지 확보 후 좌표 수동 입력 필요 |
| **배치도 이미지 오버레이** | 현재 Canvas에 격자만 있음. 실제 홀 도면 이미지를 배경으로 깔 수 있음 |
| **인포 이미지 호스팅** | infoImage는 URL 직링크 방식. 이미지 파일을 images/ 폴더에 넣고 상대경로로 지정 가능 |
| **즐겨찾기 / 북마크** | localStorage 기반으로 구현 가능 |
| **SNS 공유** | 부스 상세 URL 복사 버튼 |
| **서버 배포** | GitHub Pages (정적 파일 그대로 업로드) 또는 Netlify/Vercel |
| **admin 인증** | 현재 비밀번호 없음. 배포 시 간단한 패스워드 체크 추가 권장 |
| **다중 이미지** | 인포 이미지가 여러 장인 경우 갤러리/슬라이더 |

---

## 데이터 수집 흐름 (권장)

```
구글 시트 작성
    ↓ (Ctrl+C 복사)
converter.html 붙여넣기
    ↓ (변환 → 다운로드)
data/booths.json 덮어쓰기
    ↓
admin.html 에서 부스별
인포URL·굿즈·링크 추가 편집
    ↓ (JSON 내보내기)
data/booths.json 최종 저장
```

---

*팬메이드 비공식 사이트 — 코믹월드 공식 사이트와 무관합니다*
