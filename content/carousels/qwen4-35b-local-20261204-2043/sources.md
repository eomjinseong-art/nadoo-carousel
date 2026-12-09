# Sources — Qwen4-35B-A3B (Alibaba Qwen) — 2026-12-04 20:43 KST slot

- Hugging Face model card: https://huggingface.co/Qwen/Qwen4-35B-A3B
  - "35B with 3B activated, plus 20B n-gram embedding and 2B MTP"; vision encoder (text/image/video); native context 1,048,576
  - First of "the Qwen4 open model series", same architecture/training as Qwen4-Max; hybrid linear+sparse attention → faster long-sequence inference
  - Reasoning effort xhigh / high(default) / low / off
  - Local engines: llama.cpp, ollama, unsloth, mlx-vlm, LiteRT-LM
  - Benchmark chart (score.png, Qwen's own table): DeepSWE v1.1 61.8 (Inkling2 Mini 48.2), VideoIndex 52.9 (Flash-Next 51.4, 3.8-27B 51.9, Inkling2 Mini 44.0 → highest), Terminal Bench 4.1 21.2, GPQA 86.9
- HF API (checked 2026-12-04 ~20:50 KST): createdAt 2026-12-03T02:45:46Z (= 12/3 11:45 KST), license apache-2.0, likes 2,924 → "2,900개+"
- HF API models?sort=trendingScore (checked 2026-12-04 ~20:55 KST): Qwen/Qwen4-35B-A3B is #1 → "하루 만에 인기 모델 1위"
- Unsloth docs: https://unsloth.ai/docs/models/qwen4 — "Start with 4-bit UD-IQ4_XS on a Mac with 24 GB of unified memory or a 24 GB GPU"; 3-bit on 18GB RAM w/ 20GB engram on SSD; table 1-bit 10–11GB, 2-bit 12–16GB, 4-bit 21–25GB; "Thank you Qwen for day zero access"; install brew install --cask unsloth / winget install --id UnslothAI.Unsloth -e
- unsloth/Qwen4-35B-A3B-GGUF created 2026-12-03T04:11Z (same day)
- Ollama library: https://ollama.com/library/qwen4 — `ollama run qwen4`, qwen4:latest 36–37GB, 1M context, input Text/Image, Apache 2.0
- Alibaba Cloud Model Studio: https://www.alibabacloud.com/help/en/model-studio/qwen4-35b-a3b — International (Singapore) input $0.06 / output $0.36 per 1M tokens; batch half price

## Uncertain / not used
- Korean language quality/coverage not stated in model card → slide says "직접 확인".
- Free quota: pricing page lists 1M tokens free (Singapore, 90 days) but third-party tracker says none → not mentioned.
- Model Studio console shows 128K context for API vs 1M native in card → API context not mentioned.
- Ollama input lists Text/Image only; video input documented for vLLM → caption says "사진과 영상을 넣고 질문할 수 있고" (model capability per card), not per-app.
- All benchmark scores are Qwen's own table (some cited from Artificial Analysis/Mercor per card notes).
- "24GB 맥" guidance is Unsloth's (engram on SSD), not Ollama default (37GB file).
