# 앙드레방문요양센터 — 1페이지 홈페이지

경기도 안양시 동안구 관양동 **앙드레방문요양센터**의 소개용 1페이지 정적 홈페이지입니다.
서버·데이터베이스가 없는 정적 사이트(HTML/CSS/JS)로, 무료 호스팅에서 운영합니다.

- 서비스: 방문요양 · 댁내 2인 1조 방문목욕 · 장기요양등급 신청 도움 · 복지용구 상담
- 상담 전화: 010-3083-2031 (월~토 09:00~20:00)
- 요금 기준: 2026년 보건복지부 고시 제2026-189호
- 라이브(미리보기): https://andrehomecare2031-sys.github.io/andre-home/

## 파일 구성

| 파일 | 설명 |
| --- | --- |
| `index.html` | 1페이지 전체 (Hero → 강점 → 서비스 → 절차 → 비용 → FAQ → 오시는 길 → 상담) |
| `style.css` | 디자인 (모바일 우선, 본문 17~18px, 브랜드 그린+노랑) |
| `script.js` | 카카오톡·상담 신청서 링크 설정, FAQ 아코디언 |
| `privacy.html` | 개인정보처리방침 |
| `404.html` | 없는 주소 안내 |
| `sitemap.xml`, `robots.txt` | 검색엔진용 |
| `assets/` | 로고, 상담·케어 사진(WebP+JPG), 공유 이미지(og-image.png) |

## 운영 시 자주 하는 수정

### 1) 카카오톡 채널·상담 신청서 링크 연결
`script.js` 맨 위 `window.SITE_CONFIG`의 빈 값을 채우면 해당 버튼이 자동으로 나타납니다.

```js
window.SITE_CONFIG = {
  kakaoUrl: "https://pf.kakao.com/_xxxxxxxx",
  formUrl: ""
};
```
값이 비어 있으면 버튼은 화면에서 빠집니다(깨진 링크 방지).

### 2) 검색 노출 켜기 (대표님 최종 확인 후)
지금은 미리보기 단계라 검색 수집을 막아 두었습니다. 공개가 확정되면 아래 두 곳을 수정합니다.

- `index.html`의 `<meta name="robots" content="noindex, nofollow">` 줄 삭제
- `robots.txt`의 `Disallow: /` 삭제

### 3) 요금표 갱신 (2027년 수가 적용 시)
`index.html`의 `S5 2026 비용 안내` 표 3개(시간별 급여비·등급별 월 한도액·예시 계산)의 숫자를 바꾸고,
같은 섹션의 `2026년 고시` 표기를 새 고시 연도로 함께 수정합니다.

### 4) 사진 교체
`assets/hero-consult.*`(상단 상담 사진), `assets/care-1to1.*`(서비스 섹션 케어 사진)를 같은 이름으로 교체하면 됩니다.
실제 센터 사진으로 바꿀 때는 서면 초상권 동의를 먼저 받습니다. WebP와 JPG 두 형식을 함께 넣어 주세요.

## 지켜야 할 표기 원칙

- 본인부담금 **면제·할인·감면 유인 표현 금지** (감경은 공단이 결정)
- 방문목욕은 **댁내 2인 1조**로만 표기 (차량 목욕 금지)
- 0%는 **의료급여 1종 수급자**에 한함, 2종은 감경(9%·6%)
- **인지지원등급은 방문요양 이용 불가** 안내 유지
- 확인되지 않은 실적·인원·경력 수치 기재 금지
- 다른 센터 사진·문구 사용 금지

## 배포

- **현재 미리보기**: GitHub Pages — https://andrehomecare2031-sys.github.io/andre-home/
  (`main` 브랜치 루트를 그대로 올리는 방식. 푸시하면 1분 안에 반영됩니다.)
- **최종 목표**: Vercel 프로젝트 `andrehomecare` (Hobby, 무료) → https://andrehomecare.vercel.app
  저장소 import까지 완료했으나, Vercel이 프로젝트 생성 시 본인 확인(sudo mode, `andrehomecare2031@gmail.com`으로 6자리 코드)을 요구해 대표님 확인 후 진행 대기 중.

### 주소를 Vercel로 옮길 때
`index.html`·`sitemap.xml`·`robots.txt`의 `https://andrehomecare2031-sys.github.io/andre-home` 을
`https://andrehomecare.vercel.app` 으로 바꾸면 됩니다(아래 명령 한 줄).

```sh
sed -i 's|https://andrehomecare2031-sys.github.io/andre-home|https://andrehomecare.vercel.app|g' index.html sitemap.xml robots.txt
```
