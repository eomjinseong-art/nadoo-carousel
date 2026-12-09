# Sources — mai-transcribe-25-20261206-1243

Checked 2026-12-06 12:55–13:10 KST.

- Microsoft Tech Community (Azure AI Foundry Blog), Naomi Moneypenny, "MAI-Transcribe-2.5: #1 on multilingual accuracy and speed, at $0.10 per hour of audio", Dec 03, 2026:
  https://techcommunity.microsoft.com/blog/azure-ai-foundry-blog/mai-transcribe-2-5-1-on-multilingual-accuracy-and-speed-at-0-10-per-hour-of-audi/4578746
  - "now in public preview"; 65 languages; up to 10,000 bias keywords; an hour of audio in under 6 seconds; $0.10 per hour of audio
  - 2x faster than MAI-Transcribe-2; word diarization error rate cut by 66% in complex meetings vs MAI-Transcribe-2
  - FLEURS avg WER 4.5% across 64 languages (No. 1, ahead of Scribe v3, Gemini-3.5-Transcribe, GPT-Transcribe, Whisper v3 Large) — not used on slides
  - available via Azure Speech in Microsoft Foundry, OpenRouter and Vercel
- Microsoft AI model page: https://microsoft.ai/models/mai-transcribe-2-5/
  - $0.10/hr "Promo price until end of year" / "Pricing (limited time)"; 10,000 custom keywords; 65 languages incl. 한국어; 1hr audio → 6s (Transcribe 2: 10s, 60 languages)
  - web demo (MAI Labs limited preview): sign-in required; record or upload one MP3/WAV up to 25 MB and 60 minutes; "For personal use only. Not for commercial, school or work use."
- Microsoft Learn, "MAI-Transcribe": https://learn.microsoft.com/en-us/azure/ai-services/speech-service/mai-transcribe
  - 2.5 = 65 languages (ko ✅), 2 = 60; keyword biasing 2.5 up to 10,000 words vs 2 up to 200 keywords (→ 50배)
  - diarization, word-level timestamps, transcribeStyle clean (removes fillers) / verbatim; automatic language detection
  - regions: centralindia, centralus, eastus, northeurope, southeastasia, swedencentral, westeurope, westus, westus2 (no Korea region)
- Azure Speech pricing page: https://azure.microsoft.com/en-us/pricing/details/speech/ — MAI pricing footnote "Limited-time promotional offer till 12/31/2026"

## Uncertainties / notes
- Foundry model catalog page labels lifecycle "Generally available", while the 12/3 announcement says "public preview" — slides use the announcement wording (시험 단계/공개 프리뷰).
- Diarization, word timestamps and clean style also existed in MAI-Transcribe-2; what's new in 2.5 is speed (2x), 65 languages, 10,000 keywords, and 66% lower diarization error. Slides 4·6 describe capabilities, the "new" claims are only the numbers.
- Price after 2026-12-31 not announced.
- All benchmark/speed numbers are Microsoft's own claims (stated in caption).
- Not covered before: history has Scribe v3 (ElevenLabs, 11/12) and Buzz (10/6) — different products.
