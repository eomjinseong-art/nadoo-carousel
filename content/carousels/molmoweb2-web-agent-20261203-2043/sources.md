# Sources — MolmoWeb 2 (Ai2) — 2026-12-03 20:43 KST slot

- Ai2 blog "Introducing MolmoWeb 2" (2026-12-02): https://allenai.org/blog/molmoweb2
  - 4B~27B, weights+training data+training code+data pipeline+eval harness released
  - Odysseys perfect completion 27B 46.0% vs Claude Opus 4.6 reported 44.5%
  - Online-Mind2Web 27B 75.3% (SFT 64.8% → RL), 4B 60.3%; WebVoyager 94.2%
  - WebTailBench-Refusals 61.9% → 95.5% after adding 4K one-step refusal examples
  - Example: Seattle Capitol Hill restaurants on Resy, table for four Saturday 7 p.m., compare cuisines/price ranges/ratings
- GitHub README: https://github.com/allenai/molmoweb
  - Sizes 4B/9B/27B (base Qwen3.5-4B, Qwen3.5-9B, Qwen3.6-27B per README table), last 30 steps + current screenshot
  - Apache 2.0; vLLM serving; 27B: --tensor-parallel-size 2 on 80 GB GPUs
  - Chrome extension (side panel, allowlist of sites only), extension/README: not in Chrome Web Store, load unpacked; needs a MolmoWeb server (GPU)
- GitHub API 2026-12-03 ~20:50 KST: allenai/molmoweb stargazers 634 → "별 600개+", license apache-2.0
- Hugging Face model cards: https://huggingface.co/allenai/molmoweb2_4B (license apache-2.0, Language: English, "intended for research and educational use" per Ai2 Responsible Use Guidelines); molmoweb2_9B, molmoweb2_27B (apache-2.0)

## Uncertain / not used
- Blog says builds on Qwen3.5; README lists 27B base as Qwen3.6-27B → caption says only "큐웬 기반".
- Blog says MolmoWebMix 2 ~34,000 trajectories; README says 62K → number not used.
- Demo molmoweb.allen.ai redirects to Google sign-in (IAP) → not presented as public demo.
- Benchmarks are Ai2's own evaluations (Online-Mind2Web/Odysseys for 27B judged by benchmark authors per README).
