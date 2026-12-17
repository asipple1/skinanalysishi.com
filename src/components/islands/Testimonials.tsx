import { useState } from 'preact/hooks';

interface Testimonial {
  text: string;
  name: string;
  detail: string;
  rating?: number;
  /** Already formatted, e.g. "October 2026" */
  date?: string;
  photo?: string;
}

interface Props {
  testimonials: Testimonial[];
  googleRating?: number;
  googleReviewCount?: number;
  googleReviewsUrl?: string;
}

function Stars({ rating, size = 18 }: { rating: number; size?: number }) {
  return (
    <span class="inline-flex gap-0.5 text-[#C9A227]" role="img" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }, (_, i) => (
        <svg key={i} viewBox="0 0 20 20" width={size} height={size} aria-hidden="true" fill={i < rating ? 'currentColor' : 'none'} stroke="currentColor" stroke-width="1.2">
          <path d="M10 1.5l2.6 5.3 5.9.9-4.25 4.1 1 5.8L10 14.9l-5.25 2.7 1-5.8L1.5 7.7l5.9-.9z" />
        </svg>
      ))}
    </span>
  );
}

function Avatar({ name, photo }: { name: string; photo?: string }) {
  const [failed, setFailed] = useState(false);
  const initial = name.trim().charAt(0).toUpperCase();
  if (photo && !failed) {
    return (
      <img
        src={`${photo}=s96-c`}
        alt=""
        width={48}
        height={48}
        loading="lazy"
        referrerpolicy="no-referrer"
        onError={() => setFailed(true)}
        class="size-12 rounded-full object-cover bg-sand shrink-0"
      />
    );
  }
  return (
    <span aria-hidden="true" class="size-12 rounded-full bg-sand text-charcoal font-serif text-xl flex items-center justify-center shrink-0">
      {initial}
    </span>
  );
}

export default function Testimonials({ testimonials, googleRating, googleReviewCount, googleReviewsUrl }: Props) {
  const [idx, setIdx] = useState(0);
  const q = testimonials[idx];
  const prev = () => setIdx((idx - 1 + testimonials.length) % testimonials.length);
  const next = () => setIdx((idx + 1) % testimonials.length);
  const long = q.text.length > 220;

  return (
    <div class="max-w-275 mx-auto px-gutter py-[clamp(100px,12vw,180px)]">
      <div class="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-3 mb-12">
        <h2 id="voices-h" class="text-xs tracking-[0.22em] uppercase text-sage font-normal m-0 font-sans">
          In their words
        </h2>
        {googleRating && googleReviewCount && (
          <a
            href={googleReviewsUrl}
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-2.5 text-sm text-charcoal font-sans no-underline hover:text-olivee transition-colors duration-250"
          >
            <Stars rating={Math.round(googleRating)} size={16} />
            <span>
              <strong class="font-medium">{googleRating.toFixed(1)}</strong> on Google · {googleReviewCount} reviews
            </span>
          </a>
        )}
      </div>

      <figure class="m-0 min-h-80 flex flex-col gap-8" aria-live="polite">
        {q.rating && <Stars rating={q.rating} />}
        <blockquote
          class={`m-0 font-serif font-light leading-[1.25] tracking-[-0.015em] ${
            long ? 'text-[clamp(22px,2.6vw,36px)]' : 'text-[clamp(28px,3.6vw,50px)]'
          }`}
        >
          &ldquo;{q.text}&rdquo;
        </blockquote>
        <figcaption class="flex gap-4 items-center font-sans">
          <Avatar key={q.name} name={q.name} photo={q.photo} />
          <span class="flex flex-col gap-0.5">
            <span class="text-[15px] font-medium">{q.name}</span>
            <span class="text-sm text-ink-3">
              {q.detail}
              {q.date && <> · Google review, {q.date}</>}
            </span>
          </span>
        </figcaption>
      </figure>

      <div class="flex flex-wrap items-center gap-5 mt-12 border-t border-taupe-line pt-6">
        <button
          onClick={prev}
          aria-label="Previous review"
          class="w-12 h-12 rounded-pill border border-taupe-line-2 bg-transparent cursor-pointer text-lg text-charcoal transition-all duration-250 hover:bg-charcoal hover:text-ivory hover:border-charcoal"
        >
          ←
        </button>
        <button
          onClick={next}
          aria-label="Next review"
          class="w-12 h-12 rounded-pill border border-taupe-line-2 bg-transparent cursor-pointer text-lg text-charcoal transition-all duration-250 hover:bg-charcoal hover:text-ivory hover:border-charcoal"
        >
          →
        </button>
        <span class="text-sm text-ink-3 font-sans" style="font-variant-numeric:tabular-nums">
          {idx + 1} / {testimonials.length}
        </span>
        {googleReviewsUrl && googleReviewCount && (
          <a
            href={googleReviewsUrl}
            target="_blank"
            rel="noopener noreferrer"
            class="ml-auto text-sm text-charcoal font-sans underline underline-offset-2 hover:text-olivee"
          >
            Read all {googleReviewCount} reviews on Google
          </a>
        )}
      </div>
      <p class="text-xs text-ink-3 font-sans mt-4 mb-0">
        Reviews from Google, shortened where marked (…). Individual results vary.
      </p>
    </div>
  );
}
