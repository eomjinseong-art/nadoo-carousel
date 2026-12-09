# Sources — orca-bots-20261205-2043

Checked 2026-12-05 20:53–20:58 KST. Direction C (지금 뜨는 오픈소스), template pastel (approved beige/cream #FBF6EC).

- GitHub repo stablyai/orca: https://github.com/stablyai/orca
  - GitHub API (gh api repos/stablyai/orca, 2026-12-05 ~20:55 KST): stargazers_count 157,386 → "15.7만", license MIT, created 2026-03-17T03:28:57Z
  - README: "Orca lets you run a fleet of bots with your own subscription (e.g. Claude Code, Grok, Agy, Codex). Available on desktop, mobile and remote runtime."; Orca Bots (Slack/Linear/GitHub), Parallel Worktrees, Review AI Output (notes on exact changed lines), Mobile App (iOS/Android), Install: brew install --cask stablyai/orca/orca
- GitHub Trending weekly: https://github.com/trending?since=weekly (read 2026-12-05 ~20:56 KST)
  - stablyai/orca "14,211 stars this week" — highest of the 13 repos listed (next: obra/superpowers 6,175) → "별 증가 1위", "1.4만 개 넘게"
  - Third-party trackers agree (opensourcedex.com +13K over 11/28–12/5; moststarred.com +41,992 over 30 days) — not cited on slides
- Orca changelog: https://www.orca.dev/changelog
  - "November 19, 2026 — Orca Bots, Hermes in Chat, and browser extension panels, Version 1.4.265" → "11월 19일 '봇' 기능 추가"
  - "December 1, 2026 — MCP servers in Orca and more ways to work with Bots, Version 1.4.286" ("Add MCP servers directly in Orca")
  - Bots updates continued 11/21, 11/22, 11/24, 11/27, 12/2, 12/4 (v1.4.290)
- Orca Bots page: https://www.orca.dev/bots
  - "Your sub — It runs on the subscription you already pay for. No new model bill, no markup."; "Your code — MIT, open source."; connects to Slack, Linear, GitHub, Gmail, Google Calendar, webhooks; macOS/Windows/Linux + iOS/Android
- Bots quickstart: https://www.orca.dev/docs/bots
  - "A bot takes jobs from its chat, Slack, Linear, GitHub or a schedule. It works on your computer with your own Claude Code or Codex ... and reports back where you asked. When it needs a decision, it waits for you in Orca."
  - "The bot runs on it, so its work counts against that plan." → "쓴 만큼 내 한도에서 차감"
  - "To reach the bot from Slack, GitHub or Linear: sign in to Orca."; "24 templates"; code changes go to a worker in its own git worktree
- Bot security: https://www.orca.dev/docs/bots/security — "A bot works on your behalf, with your access. Read this page before you let other people ask your bot, or connect it to mail..."; Slack/GitHub/Linear/webhooks via Orca Cloud
- Install docs: https://www.orca.dev/docs/install — macOS (Apple Silicon/Intel), Windows (x64/ARM64), Linux (AppImage/.deb/.rpm); Homebrew cask
- YC profile: https://www.ycombinator.com/companies/stably-ai-orca — maker Stably AI

## Uncertainties / notes
- "주간 1위" = GitHub's own weekly trending page, ranked by stars gained this week, at read time; the list changes daily.
- Changelog dates have no timezone stated (shown as written).
- Orca app itself is MIT/free to download; whether any Orca Cloud features become paid later is not stated — slides don't say "무료", only "새 모델 요금·웃돈 없음" (official wording "No new model bill, no markup").
- Stably AI's HQ country not verified → not mentioned.
- Not covered before: grep -i orca in history.md / youtube.md / upload_log.json = 0.
