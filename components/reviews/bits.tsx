import type { Review } from "@/lib/reviews";

const AVATAR = ["bg-[#3a7fc4]", "bg-[#b4451f]", "bg-[#1f4f86]", "bg-[#4f8a4a]", "bg-[#7a4e8c]", "bg-[#b08d57]"];
const STAR = "#f26b2e";

/** Google's "G" mark, for review attribution */
export function GoogleG({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} role="img" aria-label="Google">
      <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.2-.1-2.3-.4-3.5z" />
      <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
      <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z" />
      <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.2-.1-2.3-.4-3.5z" />
    </svg>
  );
}

const STAR_PATH = "M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9z";

/** Five stars, filled up to `value`; a partly filled star shows fractions like 4.8 */
export function Stars({ value, size = 22, className = "" }: { value: number; size?: number; className?: string }) {
  return (
    <span role="img" aria-label={`${value} out of 5 stars`} className={`flex gap-1 ${className}`}>
      {[0, 1, 2, 3, 4].map((i) => {
        const fill = Math.round(Math.max(0, Math.min(1, value - i)) * 100);
        return (
          <span key={i} aria-hidden className="relative block flex-none" style={{ width: size, height: size }}>
            <svg viewBox="0 0 24 24" width={size} height={size} className="absolute inset-0">
              <path fill="#d5d8dc" d={STAR_PATH} />
            </svg>
            <span className="absolute inset-y-0 left-0 overflow-hidden" style={{ width: `${fill}%` }}>
              <svg viewBox="0 0 24 24" width={size} height={size}>
                <path fill={STAR} d={STAR_PATH} />
              </svg>
            </span>
          </span>
        );
      })}
    </span>
  );
}

/** "October 22, 2026" */
const longDate = (d: string) => new Date(`${d}T00:00:00Z`).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });

export function ReviewCard({ r, i }: { r: Review; i: number }) {
  return (
    <div className="flex h-full max-h-[340px] flex-col rounded-2xl bg-white p-6 shadow-[0_10px_30px_rgb(20_47_82/.08)] sm:p-7">
      <div className="flex items-center gap-4">
        <span className="relative flex-none">
          <span aria-hidden className={`grid size-14 place-items-center rounded-full font-display text-[24px] font-medium text-white ${AVATAR[i % AVATAR.length]}`}>
            {r.author.charAt(0).toUpperCase()}
          </span>
          <span className="absolute -bottom-1 -right-1 grid size-6 place-items-center rounded-full bg-white shadow">
            <GoogleG className="size-4" />
          </span>
        </span>
        <div className="min-w-0">
          <p className="truncate font-display text-[18px] font-bold text-ink">{r.author}</p>
          <p className="text-[14px] text-mute">{longDate(r.date)}</p>
        </div>
      </div>
      <Stars value={r.rating} size={24} className="mt-5" />
      {r.text ? (
        // Long reviews scroll inside the card so every card stays the same height
        <p
          tabIndex={0}
          className="mt-4 min-h-0 flex-1 overflow-y-auto pr-3 text-[15.5px] leading-[1.7] text-[#3d4148] outline-none [scrollbar-color:#9aa1a9_transparent] [scrollbar-width:thin]"
        >
          {r.text}
        </p>
      ) : (
        <p className="mt-4 text-[15px] text-mute">Rated {r.rating} out of 5 on Google</p>
      )}
    </div>
  );
}
