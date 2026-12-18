import { useState } from 'preact/hooks';

interface Img {
  src: string;
  width: number;
  height: number;
}

interface Case {
  id: string;
  title: string;
  description: string;
  timing: string;
  source: 'client' | 'manufacturer';
  credit?: string;
  before: Img;
  after: Img;
}

interface Service {
  id: string;
  label: string;
  href: string;
  cases: Case[];
}

interface Props {
  services: Service[];
}

export default function ResultsSlider({ services }: Props) {
  const [svc, setSvc] = useState(0);
  const [idx, setIdx] = useState(0);
  const [pos, setPos] = useState(50);

  const service = services[svc];
  const c = service.cases[idx];
  const many = service.cases.length > 1;

  const pickService = (i: number) => {
    setSvc(i);
    setIdx(0);
    setPos(50);
  };
  const pickCase = (i: number) => {
    setIdx((i + service.cases.length) % service.cases.length);
    setPos(50);
  };

  const onTabKey = (e: KeyboardEvent) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    e.preventDefault();
    const next = (svc + (e.key === 'ArrowRight' ? 1 : -1) + services.length) % services.length;
    pickService(next);
    (document.getElementById(`results-tab-${services[next].id}`) as HTMLElement | null)?.focus();
  };

  return (
    <div>
      <div
        role="tablist"
        aria-label="Choose a treatment"
        class="flex flex-wrap gap-x-7 gap-y-2 mb-10 pb-4 border-b border-taupe-line-3"
        onKeyDown={onTabKey as any}
      >
        {services.map((s, i) => (
          <button
            key={s.id}
            id={`results-tab-${s.id}`}
            role="tab"
            aria-selected={i === svc}
            aria-controls="results-panel"
            tabIndex={i === svc ? 0 : -1}
            onClick={() => pickService(i)}
            class={`bg-transparent border-0 p-0 cursor-pointer font-sans text-[15px] transition-colors duration-200 ${
              i === svc
                ? 'text-charcoal font-medium underline underline-offset-[6px] decoration-1 decoration-charcoal'
                : 'text-ink-3 hover:text-charcoal'
            }`}
          >
            {s.label}
          </button>
        ))}
      </div>

      <div
        id="results-panel"
        role="tabpanel"
        aria-labelledby={`results-tab-${service.id}`}
        class="grid grid-cols-1 lg:grid-cols-[2fr_3fr] gap-[clamp(28px,4vw,64px)] items-center"
      >
        {/* Left: text */}
        <div class="flex flex-col gap-4 order-2 lg:order-1">
          <span class="eyebrow">{service.label}</span>
          <h3 class="font-serif font-light text-[clamp(30px,3vw,42px)] leading-[1.08] tracking-[-0.01em] m-0" aria-live="polite">
            {c.title}
          </h3>
          <p class="text-[17px] leading-[1.65] text-ink-2 m-0 text-pretty">{c.description}</p>
          <p class="text-sm text-ink-3 m-0">
            <span class="text-charcoal font-medium">Timing:</span> {c.timing}
          </p>

          {c.source === 'manufacturer' && c.credit ? (
            <p class="text-[13px] leading-[1.55] text-ink-2 m-0 bg-ivory border border-taupe-line px-3.5 py-2.5 rounded-sm">
              {c.credit}
            </p>
          ) : (
            <p class="text-[13px] leading-[1.55] text-ink-3 m-0">Skin Analysis client, shared with permission.</p>
          )}

          {many && (
            <div class="flex items-center gap-3 mt-1">
              <button
                type="button"
                onClick={() => pickCase(idx - 1)}
                aria-label="Previous result"
                class="w-10 h-10 rounded-full border border-taupe-line-2 bg-transparent cursor-pointer text-charcoal hover:border-charcoal transition-colors duration-200"
              >
                <span aria-hidden="true">←</span>
              </button>
              <span class="text-sm text-ink-3 tabular-nums" aria-live="polite">
                {idx + 1} / {service.cases.length}
              </span>
              <button
                type="button"
                onClick={() => pickCase(idx + 1)}
                aria-label="Next result"
                class="w-10 h-10 rounded-full border border-taupe-line-2 bg-transparent cursor-pointer text-charcoal hover:border-charcoal transition-colors duration-200"
              >
                <span aria-hidden="true">→</span>
              </button>
            </div>
          )}

          <a
            href={service.href}
            class="self-start mt-2 text-[15px] text-charcoal no-underline border-b border-charcoal pb-0.5 hover:text-olivee hover:border-olivee transition-colors duration-250"
          >
            About {service.label} <span aria-hidden="true">→</span>
          </a>
        </div>

        {/* Right: before/after slider */}
        <div class="order-1 lg:order-2 w-full flex justify-center">
          <div
            key={c.id}
            class="ba-slider relative w-full overflow-hidden rounded-sm bg-ivory select-none"
            style={{
              aspectRatio: `${c.after.width} / ${c.after.height}`,
              maxHeight: '560px',
              maxWidth: `calc(560px * ${c.after.width / c.after.height})`,
            }}
          >
            <img
              src={c.after.src}
              width={c.after.width}
              height={c.after.height}
              alt={`After: ${c.title}`}
              class="absolute inset-0 w-full h-full object-cover"
              loading="lazy"
              draggable={false}
            />
            <img
              src={c.before.src}
              width={c.before.width}
              height={c.before.height}
              alt={`Before: ${c.title}`}
              class="absolute inset-0 w-full h-full object-cover"
              style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
              loading="lazy"
              draggable={false}
            />
            <span class="absolute top-3 left-3 bg-charcoal/80 text-white text-[11px] tracking-[0.14em] uppercase px-2.5 py-1 rounded-sm pointer-events-none">
              Before
            </span>
            <span class="absolute top-3 right-3 bg-charcoal/80 text-white text-[11px] tracking-[0.14em] uppercase px-2.5 py-1 rounded-sm pointer-events-none">
              After
            </span>
            <div
              class="absolute top-0 bottom-0 w-0.5 bg-white pointer-events-none shadow-[0_0_6px_rgba(0,0,0,0.35)]"
              style={{ left: `${pos}%`, transform: 'translateX(-50%)' }}
              aria-hidden="true"
            >
              <span class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white text-charcoal flex items-center justify-center text-[15px] shadow-[0_2px_10px_rgba(0,0,0,0.25)]">
                ‹ ›
              </span>
            </div>
            <input
              type="range"
              min={0}
              max={100}
              step={1}
              value={pos}
              onInput={(e) => setPos(Number((e.target as HTMLInputElement).value))}
              aria-label={`Drag to compare before and after: ${c.title}`}
              aria-valuetext={`${pos}% before`}
              class="ba-range absolute inset-0 w-full h-full m-0 opacity-0 cursor-ew-resize"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
