import { Link } from 'react-router-dom'
import { imgix } from '../products'

const heroDesktop = imgix('glossier-soie-2-homepage-hero-desktop.png', 2400)
const heroTablet = imgix('glossier-soie-2-homepage-hero-tablet.png', 1600)
const heroMobile = imgix('glossier-soie-2-homepage-hero-mobile.png', 900)
const heroLogo = imgix('glossier-soie-launch-homepage-hero-logo-desktop_8fa3650d-7ee3-4374-a508-98beb2534db4.png', 1200)

export default function Hero() {
  return (
    <section className="relative w-full overflow-hidden bg-black">
      <picture className="block w-full">
        <source media="(min-width: 1024px)" srcSet={heroDesktop} />
        <source media="(min-width: 640px)" srcSet={heroTablet} />
        <img
          src={heroMobile}
          alt=""
          className="h-auto min-h-[420px] w-full object-cover sm:min-h-[520px] lg:min-h-[640px]"
          loading="eager"
          fetchPriority="high"
        />
      </picture>

      <div className="pointer-events-none absolute inset-0 flex items-start justify-start p-4 sm:p-6 lg:p-10">
        <div className="pointer-events-auto max-w-[min(100%,380px)] bg-white p-5 shadow-[0_16px_50px_rgba(0,0,0,0.12)] sm:p-7 hero-fade">
          <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-black sm:text-[11px]">
            Glossier You
          </p>
          <h1 className="mt-2 font-serif text-[1.65rem] font-medium leading-tight text-black sm:text-4xl lg:text-[2.65rem]">
            You Smell Like Vacation.
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-neutral-800 sm:text-[15px]">
            Our new skin-scent enhancer is inspired by the moment warm, salty skin meets cool evening air on the beach
            at dusk.
          </p>
          <Link
            to="/products/glossier-you-soie"
            className="mt-5 inline-flex min-h-[44px] items-center justify-center bg-[var(--g-yellow)] px-8 text-xs font-semibold uppercase tracking-[0.12em] text-black transition hover:bg-[var(--g-yellow-hover)] active:scale-[0.99]"
          >
            Shop now
          </Link>
        </div>
      </div>

      <div className="pointer-events-none absolute bottom-[6%] left-1/2 w-[min(92vw,820px)] -translate-x-1/2 sm:bottom-[8%]">
        <img src={heroLogo} alt="Glossier" className="w-full select-none" loading="eager" />
      </div>
    </section>
  )
}
