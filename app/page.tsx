import Header, { Logo } from "@/components/Header";
import BookingForm from "@/components/BookingForm";
import HeroCarousel from "@/components/HeroCarousel";
import BookOurService from "@/components/BookOurService";
import ColourOfTheYear from "@/components/ColourOfTheYear";
import ColourExplorer from "@/components/ColourExplorer";
import Products from "@/components/Products";
import CostCalculator from "@/components/CostCalculator";
import StoreLocator from "@/components/StoreLocator";
import LeadPopup from "@/components/LeadPopup";
import { PHONE, services, steps, faqs } from "@/lib/data";
import { band, btn, h2, lead, wrap } from "@/lib/ui";

const icons: Record<string, React.ReactNode> = {
  roller: <path d="M4 4h12v5H4zM16 6h3v6h-8v3M10 15h2v6h-2z" />,
  house: <path d="M3 11l9-7 9 7M5 10v10h14V10M10 20v-6h4v6" />,
  drop: <path d="M12 3s-6 7-6 11a6 6 0 0 0 12 0c0-4-6-11-6-11z" />,
  wood: <path d="M4 5h16v14H4zM4 10c4-2 8 2 16 0M4 15c5-2 9 2 16 0" />,
  brush: <path d="M14 4l6 6-8 8-6-6zM6 12l-2 8 8-2" />,
  key: <path d="M8 14a4 4 0 1 1 3-3l9 0v3h-3v3h-3v-3h-3a4 4 0 0 1-3 0z" />,
};

const promises = [
  ["Free site survey", "Measurement, damp check and written quote at no cost."],
  ["Trained painters", "Verified, uniformed teams who follow our process."],
  ["Furniture protected", "Everything covered and masked; home cleaned after."],
  ["On-time finish", "A fixed schedule agreed before work begins."],
];

const footLink = "no-underline hover:text-white";

export default function Home() {
  return (
    <>
      <Header />
      <LeadPopup />
      <main>
        {/* Hero */}
        {/* Hero: photo banner (fixed height) with the form card overlapping its bottom edge on desktop */}
        <section className="relative">
          <div className="absolute inset-x-0 top-0 aspect-[2000/833] overflow-hidden bg-navy">
            <HeroCarousel />
          </div>

          <div className={`${wrap} relative z-[2] grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,480px)] lg:gap-12`}>
            {/* Empty column: keeps the photo visible beside the form */}
            <div aria-hidden className="aspect-[2000/833] -mx-4 lg:mx-0 lg:aspect-auto lg:h-[41.65vw]" />

            <div className="lg:pt-14 pb-4">
              <BookingForm />
            </div>
          </div>
        </section>

        <BookOurService />
        <ColourOfTheYear />

        {/* Services */}
        <section className={band} id="services">
          <div className={wrap}>
            <h2 className={h2}>Painting services for every home</h2>
            <p className={lead}>One team for everything from a single room refresh to full exterior waterproofing.</p>
            <div className="grid gap-5 mt-2 grid-cols-[repeat(auto-fit,minmax(min(100%,280px),1fr))]">
              {services.map((s) => (
                <a
                  key={s.id}
                  href="#book"
                  className="block no-underline bg-white border border-line rounded-2xl p-6 transition duration-200 hover:-translate-y-[3px] hover:shadow-[0_14px_30px_rgb(0_0_0/.08)]"
                >
                  <div className="w-[54px] h-[54px] rounded-[14px] bg-sky text-brand grid place-items-center mb-4">
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round" aria-hidden>
                      {icons[s.icon]}
                    </svg>
                  </div>
                  <h3 className="text-[19px] font-semibold mb-2">{s.name}</h3>
                  <p className="text-mute">{s.text}</p>
                </a>
              ))}
            </div>
          </div>
        </section>

        <ColourExplorer />

        {/* How it works */}
        <section className={band} id="how">
          <div className={wrap}>
            <h2 className={h2}>How Brikon painting works</h2>
            <p className={lead}>From booking to a freshly painted home, here is what happens.</p>
            <ol className="grid gap-7 mt-9 grid-cols-[repeat(auto-fit,minmax(min(100%,230px),1fr))]">
              {steps.map((s, n) => (
                <li key={s.title}>
                  <span className="grid place-items-center w-[52px] h-[52px] rounded-full bg-sky text-navy text-2xl font-semibold ring-1 ring-gold mb-3.5">
                    {n + 1}
                  </span>
                  <h3 className="text-[19px] font-semibold mb-2">{s.title}</h3>
                  <p className="text-mute">{s.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <Products />
        <CostCalculator />

        {/* Why Brikon */}
        <section className={band} id="why">
          <div className={wrap}>
            <h2 className={h2}>Why choose Brikon</h2>
            <div className="grid mt-8 border-t border-gold grid-cols-[repeat(auto-fit,minmax(min(100%,220px),1fr))]">
              {promises.map(([t, d]) => (
                <div key={t} className="py-[22px] pr-5 border-b border-line">
                  <b className="block text-[22px] font-semibold text-brand mb-1">{t}</b>
                  <span className="text-mute">{d}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className={`${band} bg-cream`} id="faq">
          <div className={wrap}>
            <h2 className={h2}>Frequently asked questions</h2>
            <div className="max-w-[860px] mt-6">
              {faqs.map((f) => (
                <details key={f.q} className="group border-b border-line">
                  <summary className="relative cursor-pointer list-none py-[18px] pr-10 font-semibold text-[17px] after:absolute after:right-1.5 after:top-3 after:text-[26px] after:text-brand after:content-['+'] group-open:after:content-['–']">
                    {f.q}
                  </summary>
                  <p className="text-mute pb-4">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <StoreLocator />

        {/* Closing call to action */}
        <section className={`${band} bg-sky text-navy`}>
          <div className={`${wrap} flex flex-wrap justify-between items-center gap-5`}>
            <h2 className={`${h2} !mb-0`}>Ready to give your home a new look?</h2>
            <a href="#book" className={btn.primary}>Book a free site survey</a>
          </div>
        </section>
      </main>

      <footer className="bg-navy text-[#b9cbe0] text-[15px]">
        <div className={wrap}>
          <div className="grid gap-7 pt-14 pb-8 grid-cols-[repeat(auto-fit,minmax(min(100%,180px),1fr))]">
            <div>
              <Logo dark />
              <p className="mt-3">Paints, colours and painting services for Indian homes.</p>
            </div>
            <div>
              <h3 className="text-white text-base font-semibold mb-3">Services</h3>
              <ul className="grid gap-2">
                {services.slice(0, 4).map((s) => (
                  <li key={s.id}><a href="#services" className={footLink}>{s.name}</a></li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-white text-base font-semibold mb-3">Explore</h3>
              <ul className="grid gap-2">
                <li><a href="#colours" className={footLink}>Colour visualiser</a></li>
                <li><a href="#products" className={footLink}>Products</a></li>
                <li><a href="#calculator" className={footLink}>Cost calculator</a></li>
                <li><a href="#stores" className={footLink}>Find a store</a></li>
              </ul>
            </div>
            <div>
              <h3 className="text-white text-base font-semibold mb-3">Contact</h3>
              <ul className="grid gap-2">
                <li>Toll free: {PHONE}</li>
                <li>hello@brikonpaints.com</li>
                <li>Mon–Sat, 9 am to 7 pm</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-[#2a4a72] py-[18px] text-[13px] flex flex-wrap justify-between gap-2.5">
            <span>© {new Date().getFullYear()} Brikon Paints. All rights reserved.</span>
            <span>Phone, email and addresses shown are placeholders.</span>
          </div>
        </div>
      </footer>
    </>
  );
}
