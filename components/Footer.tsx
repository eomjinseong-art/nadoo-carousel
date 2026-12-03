import { CoupangBanner } from "@/components/CoupangBanner";
import { Disclosure } from "@/components/Disclosure";
import { SISTER_LINKS, withUtm } from "@/lib/shared";

export function Footer() {
  return (
    <footer className="mt-8 border-t border-line bg-card">
      <div className="mx-auto max-w-5xl px-4 py-8 pb-[max(2rem,env(safe-area-inset-bottom))]">
        <CoupangBanner className="mb-3" />
        <Disclosure />
        <a
          href="https://nadoo-traffic-ai.vercel.app/?utm_source=nadoo-carousel&utm_medium=footer&utm_campaign=traffic-light"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 flex items-center gap-3 rounded-xl border border-line px-4 py-3 no-underline transition-colors hover:border-moss"
        >
          <span className="flex shrink-0 items-center gap-1" aria-hidden="true">
            <span className="inline-block h-2.5 w-2.5 rounded-full bg-emerald-500" />
            <span className="inline-block h-2.5 w-2.5 rounded-full bg-amber-400" />
            <span className="inline-block h-2.5 w-2.5 rounded-full bg-rose-500" />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block text-sm font-bold">나두 유튜브 신호등 · AI툴</span>
            <span className="mt-0.5 block text-xs text-muted">보기 전에 AI 요약 · 초록은 볼 만, 빨강은 패스</span>
          </span>
          <span className="shrink-0 text-sm text-muted">열기 →</span>
        </a>
        <h2 className="mt-6 text-sm font-bold">함께 보면 좋은 사이트</h2>
        <ul className="mt-3 flex flex-col gap-2 text-sm">
          {SISTER_LINKS.map((item) => (
            <li key={item.href}>
              <a href={withUtm(item.href)} target="_blank" rel="noopener noreferrer" className="text-moss underline-offset-2 hover:underline">
                {item.label}
              </a>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-xs text-muted">© 나두Ai 캐러셀</p>
      </div>
    </footer>
  );
}
