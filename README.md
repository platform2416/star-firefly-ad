# 별 보는 개똥벌래 — 블로그 광고 · 홈페이지 제작 홈페이지

웜 아이보리(`#F6F3EC`) · 딥 포레스트(`#0E1A16`) · 라임/앰버(`#DDF04E` / `#F4C95D`) 톤의 에디토리얼 블로그 광고·홈페이지 제작 원페이지 홈페이지와 정적 어드민입니다.

## 페이지
- `/` — 홈페이지 (`index.html`)
- `/admin/` — 관리자 (`admin/index.html`, 아이디 `admin` / 비밀번호 `000000`)

## 구성
- `index.html` — 히어로(반딧불이 캔버스) · 매니페스토 · 작업물(필터 + 상세 모달) · 서비스(01~04 펼침 리스트) · 왜 별 보는 개똥벌래인가 · 진행 방식 · FAQ · 문의 · 푸터
- `assets/js/content.js` — 기본 콘텐츠와 localStorage 저장소 공통 모듈
- `assets/js/app.js` — 홈페이지 렌더링 · 인터랙션
- `admin/` — 아코디언 관리자 (브라우저 localStorage 저장 · JSON 내보내기/불러오기 · 초기화)
- `assets/img/` — 시안 이미지 (hero-featured, work-01~11)

## 저장 방식
현재 GitHub Pages 정적 호스팅이므로 설정과 문의 내역은 현재 브라우저의 `localStorage`에만 저장됩니다. 방문자 전체에 실시간 반영하거나 실제 문의 접수를 받으려면 추후 DB 연결이 필요합니다.

- 설정 키: `starbug_site_v3`
- 문의 키: `starbug_inquiries_v1`

## 문의
문의 폼은 데모 저장(브라우저 localStorage)이며, 저장 후 어드민의 **문의 접수 내역**에서 확인할 수 있습니다.
