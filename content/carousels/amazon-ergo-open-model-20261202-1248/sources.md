# sources — amazon-ergo-open-model-20261202-1248 (2026-12-02 12:43 슬롯, 12:48 KST 제작, 방향 A)

## 후보 (훑은 것)
- Amazon Ergo (아마존, 12/1 re:Invent, 오픈 웨이트 코딩·에이전트 모델) ← 선택
- OpenAI × AWS: GPT-6 Cyber(Daybreak Red)·GPT-6 Sol/Luna(Daybreak Blue) Bedrock, GPT-6.2 Cyber 예고 (12/1) — 보안팀 한정·자격 심사, 독자 체감 낮음
- Ai2 DR Tulu 2 (12/1, 4B 오픈 딥리서치 에이전트) — 연구자용
- Google DeepMind CellGemma (12/1, 세포 반응 예측 오픈 모델) — 바이오 연구용
- AWS Greenlight·AWS Context·Bedrock Gateway (re:Invent) — 기업 인프라, 시험판
- 중복 확인: history.md·upload_log.json·youtube.md에 Ergo 없음. 12/1 aws-quick-docs(문서 도구)와 다른 주제.

## 공식
- About Amazon, "Introducing Amazon Ergo" (Amazon Frontier Model Research, Published December 01, 2026): https://www.aboutamazon.com/amazon-ergo
  - 에이전트 추론 모델, 기업 에이전트·소프트웨어 개발용, 완전 오픈 웨이트.
  - 1.1T 전체 / 토큰당 55B 활성 MoE, 문맥 1M 토큰, 최대 출력 128K.
  - Bedrock: 입력 $1/100만 토큰, 캐시 입력 $0.03, 출력 $3, 초당 400+ 출력 토큰(Trainium3). 제로 데이터 보존(프롬프트·출력 저장 안 함, 학습 사용 안 함).
  - 자체 하드웨어: SGLang·vLLM 첫날 지원. 코딩 툴: Claude Code, Codex, OpenCode, Kiro. SageMaker AI 미세조정.
  - Turbo mode(Trainium3SR) 초당 2,200토큰, 제한 프리뷰, 가격 추후.
  - AI SWE(FMR-Bench 내부): 작업당 평균 14.3분·$1.41, Kimi K3.1 Pro 대비 50% 빠르고 약 10% 저렴.
  - 라이선스: Amazon Ergo Open-Weights License, 무료, 실행·미세조정·수정·재배포·상업 제품 탑재 가능(허용 사용 정책 준수).
- AWS News Blog, "AWS builds for more ambitious agents": https://aws.amazon.com/blogs/aws/aws-builds-for-more-ambitious-agents/
  - "Compared with Opus 5.5, it completed tasks 3.5 times as fast at one-tenth the cost." (아마존 홀드백 평가 = 자체 평가)
- Hugging Face 모델 카드 Amazon-FMR/Ergo-mxfp8: https://huggingface.co/Amazon-FMR/Ergo-mxfp8
  - 다운로드: MXFP4 Amazon-FMR/Ergo 626 GB, MXFP8 1.17 TB, BF16 2.22 TB.
  - 한계: 텍스트 전용(이미지·스크린샷·도표 못 읽음), 항상 추론(단순 작업에 출력 토큰 더 씀), 첫 시도 정확도는 최강 폐쇄형보다 낮음, 일반 지식·과학 추론은 상대적으로 낮음.
- Amazon Bedrock 모델 카드 Amazon Ergo-1.0: https://docs.aws.amazon.com/bedrock/latest/userguide/model-card-amazon-ergo-1-0.html
  - US Geo·Global 교차 리전 추론만(리전 내 추론 미지원), 모델 ID global.amazon.ergo-1.0 / us.amazon.ergo-1.0. 입력 텍스트·출력 텍스트.
  - Claude Code는 LiteLLM 프록시 필요.
- Kiro 블로그 (2026-12-01): https://kiro.dev/blog/ergo/
  - Pro·Pro+·Pro Max·Power·엔터프라이즈 실험적 프리뷰, 무료 등급 미지원, 추론은 미국 지역만, 크레딧 1.2배.

## 보도
- 연합뉴스 2026-12-02 05:32 "아마존, 자체AI '에르고' 공개…中주도 개방형 모델 시장 도전": https://www.yna.co.kr/view/AKR20261202005400017 — 한글 표기 '에르고', 피터 디산티스 수석부사장 re:Invent 기조연설.

## 불확실/주의
- '비용 10분의 1·3.5배 빠름'은 아마존 자체(홀드백) 평가 기준 → 슬라이드·캡션에 '자체 평가' 명시.
- 1장 '최상위'는 클로드 오퍼스 5.5(아마존 비교 대상) 의미 — 4장에서 명시.
- 서울 리전에서 Global 교차 리전 프로필 사용 가능 여부는 모델 카드 표가 잘려 확인 못 함 → 슬라이드에서 언급하지 않음.
- '고객 데이터를 밖으로 안 보내도 됨'은 자체 호스팅(가중치 다운로드) 시 일반적 성질. 공식 문구: 자체 호스팅 시 런타임 데이터 보호는 고객 책임.
