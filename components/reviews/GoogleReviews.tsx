import { GOOGLE_REVIEWS } from "@/lib/reviews";
import { wrap } from "@/lib/ui";
import { GoogleG, Stars } from "./bits";
import ReviewSlider from "./ReviewSlider";

/** "What People Say": Google rating and a slider of review cards. Data lives in lib/reviews.ts. */
export default function GoogleReviews() {
  const { rating, count, readUrl, writeUrl, reviews } = GOOGLE_REVIEWS;
  const ext = { target: "_blank", rel: "noopener noreferrer" } as const;

  return (
    <section id="reviews" className="">
      <div className={wrap}>
        {/* Heading and Google rating */}
        <div className="flex flex-col gap-8 sm:flex-row sm:items-center sm:justify-between">
          <h2 className="font-display leading-[1.05] tracking-tight text-navy">
            <span className="block text-[clamp(34px,4.2vw,58px)] font-normal">What</span>
            <span className="block text-[clamp(38px,4.6vw,64px)] font-extrabold">People Say</span>
          </h2>

          <div className="flex flex-col items-start gap-3 sm:items-end">
            <a href={readUrl} {...ext} className="flex items-center gap-4 text-ink no-underline" aria-label={`Rated ${rating} out of 5 from ${count} Google reviews. Read all reviews`}>
              <GoogleG className="size-[clamp(64px,7vw,92px)] flex-none" />
              <span>
                <span className="block font-display text-[clamp(34px,3.6vw,46px)] font-bold leading-none">{rating.toFixed(1)}</span>
                <Stars value={rating} size={30} className="mt-2" />
                <span className="mt-2 block text-[15px] text-[#4a4f57] underline-offset-4 hover:underline">
                  {count} Google {count === 1 ? "review" : "reviews"}
                </span>
              </span>
            </a>
            <a
              href={writeUrl}
              {...ext}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full border-2 border-[#f26b2e] px-5 text-[15px] font-semibold text-[#e0571b] no-underline transition hover:bg-[#f26b2e] hover:text-white"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden>
                <path d="M4 20h4L19 9l-4-4L4 16v4zM14 6l4 4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              Write a review
            </a>
          </div>
        </div>

        <div className="mt-[clamp(32px,4vw,56px)]">
          <ReviewSlider reviews={reviews} />
        </div>
      </div>
    </section>
  );
}
