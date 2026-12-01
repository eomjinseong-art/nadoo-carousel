# openset-llm-cpu-20261201-2043 — 출처 (확인 2026-12-01 20:45~21:00 KST)

방향: C (지금 뜨는 깃허브/오픈소스) · 템플릿: pastel (approved beige/cream #FBF6EC)

## 공식 (1차)
- 저장소 README: https://github.com/opensetlabs/openset-llm (raw: https://raw.githubusercontent.com/opensetlabs/openset-llm/HEAD/README.md)
  - "No GPU. 8 GB of RAM", 27B LLM 17–20 tok/s on CPU-only 8 cores/8 GB, "about 4× the next-fastest engine we tested"
  - 표: Ice Lake 8 vCPU/8 GB, openset-llm 19.67 / 16.99 tok/s; ik_llama.cpp 대비 4.33× / 4.17×(요약 4.2–4.3×), PrismML 포크 대비 5.9–6.1× (자체 측정, 2026-11-11·12)
  - 모델: Qwen3.8-27B를 PrismML의 ternary Bonsai-2-27B(5.95 GB)로 실행; 일반 4-bit판 16–19 GB, 보통 GPU 또는 24–32 GB 머신 필요
  - OpenAI 호환 API(/v1), 채팅 페이지 127.0.0.1:8080 ("The chat page is experimental")
  - 요구: Linux 또는 Windows WSL2, x86-64, 8 GB RAM free (16 GB comfortable), 모델 다운로드 ~7.3 GB; Apple Silicon은 install.sh 미지원(PrismML Metal 빌드 사용)
  - "8 GB is the floor" — 그보다 작으면 설치 중단
  - AVX2(AVX-512 없음) 경로: 6.1–7.7 tok/s plain decoding (AVX-512 끈 Ice Lake 서버 VM에서 측정, 실제 노트북 측정 아님)
  - New since launch 0.3.0–0.3.5: 한 줄 설치, 사전 빌드 엔진, 컨테이너 이미지, AVX-512 없는 노트북·데스크톱용 256-bit 커널(3.5×), 커뮤니티 수정 25건
  - 라이선스: MIT(엔진), 가중치 Apache 2.0(허깅페이스에서 다운로드)
- GitHub API (2026-12-01 ~20:55 KST): stargazers_count 2,999 → "2,900개+"로 내림 표기, created_at 2026-11-13T12:45:59Z
- 릴리스 (GitHub API, UTC→KST): v0.1.0 2026-11-26 02:28 KST, v0.2.0 11-26 19:38, v0.3.0 11-27 13:52, v0.3.1 11-27 18:04, v0.3.2 11-27 20:36, v0.3.3 11-27 23:01, v0.3.4 11-28 05:06, v0.3.5 11-30 22:38 KST → "11월 26일 첫 버전, 30일까지 7번 더"
  - https://github.com/opensetlabs/openset-llm/releases

## 참고 (2차, 화제성 근거)
- HasanPortfolio Open-Source Radar (week of 30 Nov 2026): +2,690 stars this week — https://hasanai.net/stories/story/ai-repos-2026-11-30/ (캡션·슬라이드에는 쓰지 않음)

## 불확실/주의
- 속도 수치는 제작사 자체 측정. 일반 소비자 노트북(인텔 12세대 이상 등)은 실측이 아니라 에뮬레이터 검증이라고 README가 밝힘 → "CPU에 따라 초당 6~7토큰대"로만 표기.
- "토큰 요금 없음"은 로컬 실행이라 API 토큰 과금이 없다는 의미(README: "no per-token fee").
- 후보 비교(탈락): Gemini 4 Carbon·Argon 도입가 종료(12/1 2배) — 11/11·10/15에 이미 다룸; MAI Realtime 1(11/17 Ignite, 제한 프리뷰, MAI Code 2와 같은 행사); Claude Ship(Team/Enterprise, A축); MR Office(AI 오피스 — 오늘 12:43 AWS Quick Docs와 겹침); Songe·Open Artifact(일반 독자 체감 낮음).
