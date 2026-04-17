import Hero from '../components/Hero'
import ProductGrid from '../components/ProductGrid'
import ScrollReveal from '../components/ScrollReveal'
import { imgix, products } from '../products'
import { Link } from 'react-router-dom'

const modA = imgix('glossier-soie-2-module-1.png', 1400)
const modB = imgix('glossier-soie-2-module-2.png', 1400)
const sun1 = imgix('glossier-soie-launch-module-3-mobile.png', 900)
const sun2 = imgix('glossier-soie-launch-ugc-2.png', 900)
const sun3 = imgix('glossier-soie-2-ugc-3.png', 900)
const storyImg = imgix('glossier-soie-launch-ugc-2.png', 1600)

export default function Home() {
  return (
    <div className="bg-white">
      <Hero />
      <ProductGrid products={products} />

      <ScrollReveal>
        <section className="mx-auto grid max-w-[1440px] gap-3 px-4 pb-14 sm:px-6 sm:pb-16 lg:grid-cols-2 lg:gap-4 lg:px-10">
          <Link
            to="/products/glossier-you-soie"
            className="group relative aspect-[4/5] overflow-hidden bg-neutral-100 sm:aspect-square"
          >
            <img
              src={modA}
              alt=""
              className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
              loading="lazy"
            />
            <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-white px-8 py-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-black shadow-md transition group-hover:bg-neutral-50">
              Shop You Soie
            </span>
          </Link>
          <Link
            to="/products/glossier-you"
            className="group relative aspect-[4/5] overflow-hidden bg-neutral-100 sm:aspect-square"
          >
            <img
              src={modB}
              alt=""
              className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
              loading="lazy"
            />
            <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-white px-8 py-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-black shadow-md transition group-hover:bg-neutral-50">
              Shop Glossier You
            </span>
          </Link>
        </section>
      </ScrollReveal>

      <ScrollReveal>
        <section className="mx-auto grid max-w-[1440px] items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-10 lg:py-24">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-neutral-500">Our story</p>
            <h2 className="mt-3 font-serif text-3xl font-medium leading-tight sm:text-4xl">
              Your favorite scents that will grow with you no matter where you are in your personal evolution.
            </h2>
            <p className="mt-6 text-sm leading-relaxed text-neutral-700 sm:text-[15px]">
              We make intuitive beauty products inspired by real life. Skincare first, makeup second — always
              skin-centric, always easy to use.
            </p>
            <div className="mt-8 flex items-center gap-2 text-[var(--g-yellow)]">
              {Array.from({ length: 5 }).map((_, i) => (
                <svg key={i} className="h-4 w-4" viewBox="0 0 12 12" fill="currentColor" aria-hidden="true">
                  <path d="M6 0.75L7.4 4.5H11.25L8.2 6.75L9.6 10.5L6 8.25L2.4 10.5L3.8 6.75L0.75 4.5H4.6L6 0.75Z" />
                </svg>
              ))}
            </div>
            <p className="mt-3 text-sm italic text-neutral-600">
              “This is another amazing addition to the You lineup! Soie is fresh, and smells like a long sunset walk at
              the beach.”
            </p>
          </div>
          <div className="aspect-[4/5] overflow-hidden bg-[var(--g-gray)] lg:aspect-auto lg:min-h-[420px]">
            <img src={storyImg} alt="" className="h-full w-full object-cover" loading="lazy" />
          </div>
        </section>
      </ScrollReveal>

      <ScrollReveal>
        <section className="mx-auto max-w-[1440px] px-4 py-16 sm:px-6 lg:px-10 lg:py-24">
          <h2 className="text-center text-xl font-semibold uppercase tracking-[0.2em] sm:text-2xl">In the sun</h2>
          <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-3 sm:gap-6">
            {[
              { src: sun1, cap: 'A solar spritz before golden hour.' },
              { src: sun2, cap: 'Salt air, warm skin, endless summer.' },
              { src: sun3, cap: 'Highlight catching the last light.' },
            ].map((item) => (
              <figure key={item.cap} className="text-center">
                <div className="aspect-square overflow-hidden bg-[var(--g-gray)]">
                  <img src={item.src} alt="" className="h-full w-full object-cover transition duration-700 hover:scale-105" loading="lazy" />
                </div>
                <figcaption className="mt-3 text-xs leading-relaxed text-neutral-600 sm:text-[13px]">{item.cap}</figcaption>
              </figure>
            ))}
          </div>
          <p className="mx-auto mt-12 max-w-2xl text-center font-serif text-xl font-medium sm:text-2xl">
            Africa sails away with Glossier You Soie.
          </p>
        </section>
      </ScrollReveal>

      <ScrollReveal>
        <section className="bg-[var(--g-pink)] py-14 text-center sm:py-16">
          <p className="mx-auto max-w-3xl px-6 font-serif text-xl leading-snug text-black sm:text-2xl">
            Get ready to meet the attraction of you — skincare, makeup, and fragrance designed to live with you, not on
            you.
          </p>
        </section>
      </ScrollReveal>
    </div>
  )
}
