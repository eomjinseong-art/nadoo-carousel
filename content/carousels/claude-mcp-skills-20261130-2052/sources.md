# sources — claude-mcp-skills-20261130-2052 (2026-11-30 20:52 KST, 방향 A)

## 공식
- Anthropic (claude.com) — "MCP servers can now ship skills, run tasks, and more with Claude": https://claude.com/resources/articles/skills-over-mcp-tasks-and-more (2026-11-30 확인)
  - Skills over MCP 공개 베타(Claude·Claude Code). Pro·Max·Ultra 기본 켜짐, Team은 관리자 활성화 후, Enterprise 곧.
  - 스킬은 필요할 때만 로드(컨텍스트 절약), 서버와 함께 업데이트, 사용자가 따로 설치할 것 없음.
  - 예시: Shopify(스토어 디자인·업데이트), HubSpot(온보딩), Atlassian(조직 맥락 분석), Carta(지분 발행, 곧).
  - Tasks·Elicitation 정식(GA): Claude·Claude Code Pro·Max·Ultra, Team·Enterprise 순차. Tasks 예 ZoomInfo. Elicitation 예 Supabase(유료 프로젝트 비용 확인·파괴적 SQL 전), Railway(서비스 삭제 전), GitHub(저장소 삭제 전 이름 입력).
  - File Uploads 곧(Pro·Max·Ultra·해당 Team/Enterprise).
  - MCP SDK 월 7억 회+ 다운로드, Claude용 MCP 커넥터 1만 개+. Tool search로 다중 서버 컨텍스트 85%+ 절감 가능.

## 보도(날짜 확인용)
- The Next Web, 2026-11-24 19:22 GMT "Anthropic lets MCP servers ship skills and run background jobs in Claude" (발표: 미국 화요일 11/24): https://thenextweb.com/news/anthropic-claude-skills-over-mcp-tasks-elicitation
- VentureBeat, 2026-11-25 PT: https://venturebeat.com/technology/mcp-servers-can-now-deliver-ai-agent-skills-changing-what-companies-approve-when-they-connect-one
  - 확장 스펙이 서버 제공 스킬을 프롬프트 인젝션 위험으로 명시, 로컬 코드 실행 전 사용자 승인 요구, 스킬 파일이 바뀌면 재승인 → 슬라이드 7 "설명서도 남의 지시문, 믿는 앱만" 근거.
- Kipt 가이드(보조): 확장 ID io.modelcontextprotocol/skills, SEP-2640, 11/24 MCP 2주년에 Claude 공개 베타.
- Carta 블로그 2026-11-24 (스킬 출시 파트너).

## 불확실
- 한국 계정 적용 시점은 별도 언급 없음(요금제 기준 안내만) → 국가 제한 언급 안 함.
- Claude 앱 화면에서 스킬이 어떻게 보이는지(메뉴 위치) 공식 앱 안내 미확인 → 슬라이드에서 메뉴 경로 제시 안 함.
- 슬라이드 8 "'뭘 할 수 있어?' 물어보기"는 우리 제안(공식 기능 아님).

## 다른 후보(이번에 안 고름)
- Claude Ship(앤트로픽 11/23, PR Steward·Claude Approvals 베타, Team·Enterprise·GitHub) — 개발자 한정.
- KT 믿:음 K 3.0 프로(11/30, 120B/활성 12B, B200 1장) — 기업용·프리뷰만, 일반 독자 체감 약함.
- 와포 스노피 브라우저(11/30) — 보도자료 위주, 공식 문서 확인 부족.
- 텐센트 Chatterfly(11/30) — 기간 한정 테스트, 중국어 중심.
