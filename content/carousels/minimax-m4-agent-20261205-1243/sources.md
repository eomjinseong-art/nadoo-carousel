# Sources — minimax-m4-agent-20261205-1243

Checked 2026-12-05 12:50–13:10 KST.

- MiniMax release notes (Models): https://platform.minimax.io/docs/release-notes/models
  - "Dec. 3, 2026 — MiniMax M4, New Open-Weight Flagship"
- MiniMax blog "MiniMax M4: The Intelligence Frontier Under Compute Constraints": https://www.minimax.io/blog/m4
  - natively multimodal, 2.74T total / 66B active params per token, 1M-token context
  - API $0.80 / M input, $3.10 / M output, $0.05 / M cached input
  - Available via API, M Plan, MiniMax Code; "no 5-hour usage cap on the new model or new tiers"; limited-time 2x off-peak night bonus in MiniMax Code
  - weights: "Following the completion of internal and third-party safety evaluations, we will continue to open-source the model weights. We hope to complete this within the next few weeks."
  - "a substantial gap remains compared with the very best overseas models"
  - showcase: 24h browser from scratch, 120,000 lines Rust, 4,000+ tool calls, Acid3 100/100 (not used on slides)
- Technical report (GitHub MiniMax-AI/MiniMax-M4): https://raw.githubusercontent.com/MiniMax-AI/MiniMax-M4/refs/heads/main/docs/MiniMax_M4_Technical_Report.pdf
  - OSWorld v2.1: M4 80.0, Claude Opus 5.5 81.8 ("1.8 points below Claude Opus 5.5"); first among compared open-weight models
  - M4 evaluated internally (Full Set, Claude Code + MiniMax Computer-Use MCP); competitor scores from K3.1 Pro report → "자체 평가" label
- Pricing overview: https://platform.minimax.io/docs/pricing/overview — MiniMax-M4 $0.80 / $3.10 / cache read $0.05
- MiniMax Code M4 page: https://code.minimax.io/tools/minimax-m4
  - cache reads 6.25% of input price; "M Plan · M4 Launch Offer From $22/month"; "no 5-hour limit on any plan tier, usage drawn only from your weekly quota"; "take M4 to Claude Code, Cursor, Codex and OpenClaw with your subscription key"
  - weights: no exact release date or license specified
- M Plan page: https://www.minimax.io/m-plan — compatible tools list (MiniMax Code, Claude Code, Codex CLI, Cursor, OpenCode …); "API key for AI agents and coding tools" listed under Build/Scale tiers

## Uncertainties / notes
- Benchmark numbers are MiniMax's own evaluation (labelled on slide 7 and caption). Fable 5.2 (89.3, offline set) is not directly comparable, so slide 1 says "최상위급에 근접" rather than "1위".
- Which M Plan tier includes the external-tool API key is not fully clear from the rendered page (checkmarks not in text); slide 5/caption tell readers to check before subscribing.
- "$22/month" is the lowest launch-offer price shown on the MiniMax Code page; tier names/prices per tier not verified individually.
- Release date shown as Dec 3 per MiniMax release notes (timezone not stated).
- Korea-specific availability/pricing in KRW not stated; prices are USD.
- Not covered before in history.md / youtube.md / upload_log.json (grep "minimax" = 0).
