import { wrap } from "@/lib/ui";
import { WOOD_CONTENT } from "./content";

const card = "rounded-2xl border border-line bg-white p-6";
const dot = <span aria-hidden className="mt-[9px] size-1.5 flex-none rounded-full bg-[#8a5a3b]" />;

/** Long-form information about wood finishes: paragraphs, cards, lists, steps and a comparison table. */
export default function WoodContent() {
  return (
    <section aria-label="About wood finishes" className="bg-white py-[clamp(48px,6vw,88px)]">
      <div className={`${wrap} grid max-w-[1100px] grid-cols-[minmax(0,1fr)] gap-14`}>
        {WOOD_CONTENT.map((b) => (
          <article key={b.heading}>
            <h2 className="text-[clamp(24px,2.6vw,34px)] font-bold leading-tight tracking-tight text-ink">{b.heading}</h2>

            {b.paras?.map((p) => (
              <p key={p} className="mt-4 text-[16px] leading-relaxed text-[#3d4148] sm:text-[17px]">
                {p}
              </p>
            ))}

            {b.cards && (
              <div className={`mt-6 grid gap-4 sm:grid-cols-2 ${b.cards.length === 4 ? "lg:grid-cols-4" : ""}`}>
                {b.cards.map((c) => (
                  <div key={c.name} className={card}>
                    <h3 className="text-[18px] font-semibold text-ink">{c.name}</h3>
                    <p className="mt-2 text-[15px] leading-relaxed text-[#4a4f57]">{c.text}</p>
                  </div>
                ))}
              </div>
            )}

            {b.groups && (
              <div className={`mt-6 grid gap-4 sm:grid-cols-2 ${b.groups.length === 3 ? "lg:grid-cols-3" : ""}`}>
                {b.groups.map((g) => (
                  <div key={g.name} className={card}>
                    <h3 className="text-[18px] font-semibold text-ink first-letter:uppercase">{g.name}</h3>
                    <ul className="mt-3 grid gap-2 text-[15px] leading-relaxed text-[#4a4f57]">
                      {g.items.map((it) => (
                        <li key={it} className="flex gap-3">
                          {dot}
                          {it}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            )}

            {b.points && (
              <ul className="mt-5 grid gap-3 text-[16px] leading-relaxed text-[#3d4148] sm:grid-cols-2 sm:gap-x-10">
                {b.points.map(([label, text]) => (
                  <li key={label} className="flex gap-3">
                    {dot}
                    <span>
                      <strong className="font-semibold text-ink">{label}:</strong> {text}
                    </span>
                  </li>
                ))}
              </ul>
            )}

            {b.steps && (
              <ol className="mt-6 grid gap-3 sm:grid-cols-2">
                {b.steps.map(([label, text], i) => (
                  <li key={label} className="flex gap-4 rounded-2xl bg-cream-2 p-5">
                    <span className="grid size-9 flex-none place-items-center rounded-full bg-[#5a3e30] text-[15px] font-bold text-white">{i + 1}</span>
                    <span className="text-[15px] leading-relaxed text-[#4a4f57]">
                      <strong className="block text-[16px] font-semibold text-ink">{label}</strong>
                      {text}
                    </span>
                  </li>
                ))}
              </ol>
            )}

            {b.list && (
              <ul className="mt-5 grid gap-2.5 text-[16px] leading-relaxed text-[#3d4148] sm:grid-cols-2 sm:gap-x-10">
                {b.list.map((it) => (
                  <li key={it} className="flex gap-3">
                    {dot}
                    {it}
                  </li>
                ))}
              </ul>
            )}

            {b.table && (
              <div className="mt-6 overflow-x-auto rounded-2xl border border-line">
                <table className="w-full min-w-[560px] border-collapse text-left text-[15px]">
                  <thead className="bg-[#5a3e30] text-white">
                    <tr>
                      {b.table.head.map((h) => (
                        <th key={h} scope="col" className="px-5 py-3.5 font-semibold">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {b.table.rows.map((r) => (
                      <tr key={r[0]} className="border-t border-line even:bg-cream-2">
                        <th scope="row" className="px-5 py-3.5 font-semibold text-ink">
                          {r[0]}
                        </th>
                        {r.slice(1).map((c) => (
                          <td key={c} className="px-5 py-3.5 text-[#4a4f57]">
                            {c}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}
