야린이 도감 — 1단계 공통 UI 분리 테스트본
기준: revision05. 기존 GitHub main에 바로 덮어쓰는 최종본이 아닙니다.
변경: index.html의 인라인 CSS와 실제 로드되던 site.css, feedback-r4.css를 legacy-layout.css로 통합. 상단 헤더, 메뉴, 시즌 선택 버튼 관련 선택자 164개 제거. shared-ui.css에서 해당 컴포넌트를 독립 관리. 기존 CSS 파일은 참조용으로 보존하되 index.html에서 로드하지 않음.
기존 JavaScript, 데이터, 이미지, 크레딧, SEO 설정은 보존. JS 재구축은 다음 단계.
검수: Chromium에 HTML/CSS/JS를 직접 삽입하는 방식으로 인트로, HOME, 구단 비교, 선수 도감, GAME 메뉴 이동, 시즌 선택 및 hover 확인. 외부 네트워크 폰트와 동적으로 로딩되는 이미지/데이터, 전체 게임 기능은 미검증. 브라우저의 로컬 주소 접속 정책으로 실제 HTTP 배포 테스트는 하지 못함.
