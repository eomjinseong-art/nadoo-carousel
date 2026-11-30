# sources — chatgpt-sites-hosting-fee-20261130-1243 (2026-11-30 12:43 KST, 방향 B)

## 공식
- OpenAI ChatGPT Learn — Sites "Usage and cost": https://learn.chatgpt.com/docs/sites/usage-and-cost (2026-11-30 확인)
  - 앱 내 호스팅 사용량 표시 2027-01-01부터(계획), 호스팅 무료 2027-01-31까지, 2027-02-01부터 Plus·Pro·Business 월 한도 초과분 과금(계획). Enterprise는 계약 기준.
  - 사이트 수 제한 없음. 만들기·수정 = Codex 사용량. 호스팅 = 트래픽+저장.
  - 월 한도: Plus 125 / Pro 375 / Business 좌석당 125 크레딧, 모든 사이트가 공유.
  - 요율(근사): 저장 없는 사이트 0, 저장 있는 사이트(빈 DB 포함) 25/월, 트래픽 10만 요청 15, DB 저장 1GiB·월 150, 파일 저장 1GiB·월 3.75, 커스텀 도메인 25/월(등록비 별도), Site–tunnel(Enterprise) 125/30일.
  - 페이지 1회 방문 = 보통 요청 30~50번. 빈 DB 사이트 25 + 1GiB 기록 = 약 175. 1GiB ≈ 1.07GB.
- OpenAI Help Center — Creating and using ChatGPT Sites: https://help.openai.com/en/articles/20001339-creating-and-using-chatgpt-sites
  - 대상: Plus·Pro 계정, Business·Enterprise 워크스페이스. Enterprise 호스팅 요금은 현재 면제.
  - 사이트 DB 최대 10GB, 소스 코드는 Codex에 내보내기 요청, DB 기록+업로드 파일 통째 백업·복원 기능 없음, 삭제 시 복구 불가.
- OpenAI ChatGPT Learn — Pricing: https://learn.chatgpt.com/docs/pricing (크레딧 구매가·할인은 요금제/계약에 따라 다름 — 크레딧당 고정 달러가 Sites 문서에 없음)

## 보도(날짜 확인용)
- ASCII.jp 2026-11-25 "Websites Created with ChatGPT: Continuous Publishing to Incur Additional Fees Starting February 2027"
- Joho no Todai 2026-11-26 (문서 확인일 11/26), whichaicoder 2026-11-26 (11/23~24 X 게시물은 12/31 종료로 잘못 퍼짐 → 공식 문서는 1/31)

## 계산(우리 계산, 슬라이드/캡션에 '계산' 표기)
- 빈 DB 사이트 5개 × 25 = 125 = Plus 월 한도 전부.

## 불확실
- 공식 블로그 발표문은 찾지 못함 → '11월 말 공식 문서 공개'로 표현. 정확한 문서 게시일 미상(11/23~11/25 사이 추정).
- 초과분 결제 방식(자동 크레딧 차감/사이트 중지 여부)·크레딧 달러 환산 미공개.
- 모든 수치는 OpenAI가 'approx.'로 표기한 추정 요율.
