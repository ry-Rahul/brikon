import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BookingForm from "@/components/BookingForm";
import HeroVideo from "@/components/HeroVideo";
import BookOurService from "@/components/BookOurService";
import StoreMap from "@/components/StoreMap";
import LeadPopup from "@/components/LeadPopup";
import WhyChooseUs from "@/components/WhyChooseUs";
import ProjectsServed from "@/components/ProjectsServed";
import FAQ from "@/components/FAQ";
import SeoContent from "@/components/SeoContent";
import { wrap } from "@/lib/ui";
import PaintingCalculator from "@/components/PaintingCalculator";
import TransformProcess from "@/components/TransformProcess";
import GoogleReviews from "@/components/reviews/GoogleReviews";

const icons: Record<string, React.ReactNode> = {
  roller: <path d="M4 4h12v5H4zM16 6h3v6h-8v3M10 15h2v6h-2z" />,
  house: <path d="M3 11l9-7 9 7M5 10v10h14V10M10 20v-6h4v6" />,
  drop: <path d="M12 3s-6 7-6 11a6 6 0 0 0 12 0c0-4-6-11-6-11z" />,
  wood: <path d="M4 5h16v14H4zM4 10c4-2 8 2 16 0M4 15c5-2 9 2 16 0" />,
  brush: <path d="M14 4l6 6-8 8-6-6zM6 12l-2 8 8-2" />,
  key: <path d="M8 14a4 4 0 1 1 3-3l9 0v3h-3v3h-3v-3h-3a4 4 0 0 1-3 0z" />,
};

export default function Home() {
  return (
    <>
      <Header />
      <LeadPopup />
      <main>
        {/* Page heading for Google and screen readers; the hero is a photo carousel, so it isn't shown visually */}
        <h1 className="sr-only">Brikon Home Painting: Wall Paint &amp; Home Painting Services in Noida</h1>
        {/* Hero */}
        {/* Hero: looping video banner (fixed height) with the form card overlapping its bottom edge on desktop */}
        <section className="relative">
          {/* Height follows the screen width, but on large screens never more than the window height minus 184px
              (header + a strip of the next section), so wide but short laptop screens look like a 13" MacBook */}
          <div className="absolute inset-x-0 top-0 aspect-[2000/833] lg:aspect-auto lg:h-[min(41.65vw,max(calc(100svh-184px),380px))] overflow-hidden bg-navy">
            <HeroVideo />
          </div>

          <div className={`${wrap} relative z-[2] grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,480px)] lg:gap-12`}>
            {/* Empty column: keeps the photo visible beside the form */}
            <div aria-hidden className="aspect-[2000/833] -mx-4 lg:mx-0 lg:aspect-auto lg:h-[min(41.65vw,max(calc(100svh-184px),380px))]" />

            {/* Space above the form: 56px, less on short windows (see BookingForm) */}
            <div className="lg:pt-[clamp(24px,calc(30.77svh_-_185.2px),56px)] pb-4">
              <BookingForm />
            </div>
          </div>
        </section>

        <BookOurService />
        <WhyChooseUs />
        <ProjectsServed />
        <PaintingCalculator />
        <TransformProcess />
        <GoogleReviews />
        {/* <ColourOfTheYear /> */}

        {/* Services */}
        {/* <section className={band} id="services">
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
        </section> */}



        {/* <ColourExplorer /> */}

        {/* How it works */}
        {/* <section className={band} id="how">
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
        </section> */}

        {/* <Products /> */}
        {/* <CostCalculator /> */}

        <FAQ />
        <SeoContent />

        {/* <StoreLocator /> */}
        <StoreMap />

        {/* Closing call to action: the footer now has its own, so this is hidden */}
        {/* <section className={`${band} bg-sky text-navy`}>
          <div className={`${wrap} flex flex-wrap justify-between items-center gap-5`}>
            <h2 className={`${h2} !mb-0`}>Ready to give your home a new look?</h2>
            <a href="#book" className={btn.primary}>Book a free site survey</a>
          </div>
        </section> */}
      </main>

      <Footer />
    </>
  );
}
