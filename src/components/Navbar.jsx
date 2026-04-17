import { useEffect, useRef, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { imgix } from '../products'

const SEARCH_ICON = 'https://www.glossier.com/cdn/shop/t/1393/assets/search-icon.svg?v=17597307012293460771774881013'

const primaryNav = [
  { key: 'skincare', label: 'Skincare', to: '/collection/skincare' },
  { key: 'makeup', label: 'Makeup', to: '/collection/makeup' },
  { key: 'balms', label: 'Balms', to: '/collection/balms' },
  { key: 'body', label: 'Body', to: '/collection/body' },
  { key: 'fragrance', label: 'Fragrance', to: '/collection/fragrance' },
  { key: 'glossiwear', label: 'Glossier Goods', to: '/collection/glossiwear' },
  { key: 'sets', label: 'Sets', to: '/collection/sets' },
  { key: 'all', label: 'Shop All', to: '/collection' },
]

const megaByKey = {
  skincare: {
    featured: [
      {
        title: 'Skincare staples',
        href: '/collection/skincare',
        img: imgix('Highlight-card-skincare.jpg', 600),
        caption: 'Daily dew + barrier care',
      },
      {
        title: 'Futuredew',
        href: '/products/futuredew',
        img: imgix('glossier-futuredew-ingrid-tout-desktop.png', 600),
        caption: 'Glass-skin glow',
      },
    ],
    links: [
      { label: 'Cleansers', to: '/collection/skincare' },
      { label: 'Serums', to: '/collection/skincare' },
      { label: 'Moisturizers', to: '/collection/skincare' },
      { label: 'Masks', to: '/collection/skincare' },
    ],
  },
  makeup: {
    featured: [
      {
        title: 'Boy Brow',
        href: '/products/boy-brow',
        img: imgix('glossier-boy-brow-dark-brown-carousel-01.png', 600),
        caption: 'Full, groomed brows',
      },
      {
        title: 'Sets',
        href: '/collection/sets',
        img: imgix('glossier-glossier-you-soie-set-carousel-1_127d5cd8-6981-4ca8-bdaf-6f854813ae5d.png', 600),
        caption: 'Curated duos',
      },
    ],
    links: [
      { label: 'Face', to: '/collection/makeup' },
      { label: 'Cheek', to: '/collection/makeup' },
      { label: 'Eyes', to: '/collection/makeup' },
      { label: 'Lips', to: '/collection/makeup' },
    ],
  },
  fragrance: {
    featured: [
      {
        title: 'You Soie',
        href: '/products/glossier-you-soie',
        img: imgix('new-glossier-fragrance-you-soie-carousel-01.jpg', 600),
        caption: 'Solar skin scent',
      },
      {
        title: 'Glossier You',
        href: '/products/glossier-you',
        img: imgix('glossier-fragrance-you-01.png', 600),
        caption: 'Your personal scent',
      },
    ],
    links: [
      { label: 'Eau de parfum', to: '/collection/fragrance' },
      { label: 'Travel sprays', to: '/collection/fragrance' },
      { label: 'Sets', to: '/collection/sets' },
    ],
  },
}

function Logo() {
  return (
    <Link to="/" className="group relative flex items-center gap-1" aria-label="Glossier home">
      <span className="text-[1.35rem] font-semibold tracking-[-0.02em] text-black sm:text-[1.5rem]">glossier</span>
      <span className="text-[1.35rem] font-semibold text-black sm:text-[1.5rem]">.</span>
      <span className="pointer-events-none absolute left-0 top-full mt-1 hidden whitespace-nowrap text-[11px] font-normal normal-case tracking-normal text-neutral-600 group-hover:block">
        You look good.
      </span>
    </Link>
  )
}

export default function Navbar() {
  const { count, setDrawerOpen } = useCart()
  const [megaKey, setMegaKey] = useState(null)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const closeTimer = useRef(null)

  useEffect(() => {
    document.body.style.overflow = mobileOpen || searchOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileOpen, searchOpen])

  const openMega = (key) => {
    if (closeTimer.current) clearTimeout(closeTimer.current)
    if (megaByKey[key]) setMegaKey(key)
    else setMegaKey(null)
  }

  const scheduleCloseMega = () => {
    closeTimer.current = setTimeout(() => setMegaKey(null), 160)
  }

  const mega = megaKey ? megaByKey[megaKey] : null

  return (
    <>
      <header
        className="sticky top-0 z-[60] border-b border-black bg-white"
        style={{ borderBottomColor: '#000' }}
        onMouseLeave={scheduleCloseMega}
      >
        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-10">
          <div className="relative flex min-w-0 flex-1 items-center lg:flex-none">
            <button
              type="button"
              className="mr-3 text-xs font-semibold uppercase tracking-wide lg:hidden"
              onClick={() => setMobileOpen(true)}
              aria-expanded={mobileOpen}
            >
              Menu
            </button>
            <div className="relative">
              <Logo />
            </div>
          </div>

          <nav className="hidden min-w-0 flex-1 justify-center lg:flex" aria-label="Primary">
            <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[13px] font-medium text-black">
              {primaryNav.map((item) => (
                <li key={item.key} onMouseEnter={() => openMega(item.key)} className="relative">
                  <NavLink
                    to={item.to}
                    className={({ isActive }) =>
                      `border-b border-transparent pb-0.5 transition hover:border-black ${
                        isActive ? 'border-black' : ''
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          <ul className="flex flex-shrink-0 items-center gap-3 sm:gap-5 text-[12px] font-medium uppercase tracking-wide">
            <li className="hidden sm:block">
              <button
                type="button"
                className="p-1 transition hover:opacity-70"
                aria-label="Search"
                onClick={() => setSearchOpen(true)}
              >
                <img src={SEARCH_ICON} alt="" className="h-[18px] w-[18px]" width="18" height="18" />
              </button>
            </li>
            <li className="hidden lg:block">
              <span className="inline-flex items-center gap-1 normal-case">
                <svg width="12" height="13" viewBox="0 0 12 13" fill="none" aria-hidden="true">
                  <path
                    d="M6 0.5C9.03757 0.5 11.5 2.96243 11.5 6C11.5 9.03757 9.03757 11.5 6 11.5C2.96243 11.5 0.5 9.03757 0.5 6C0.5 2.96243 2.96243 0.5 6 0.5Z"
                    stroke="black"
                  />
                </svg>
                IN
              </span>
            </li>
            <li className="hidden md:block">
              <a href="https://www.glossier.com/en-in/pages/locations" className="normal-case transition hover:opacity-70">
                Stores
              </a>
            </li>
            <li className="hidden md:block">
              <a href="https://www.glossier.com/en-in/account/login" className="normal-case transition hover:opacity-70">
                Log in
              </a>
            </li>
            <li>
              <button
                type="button"
                onClick={() => setDrawerOpen(true)}
                className="normal-case transition hover:opacity-70"
              >
                Bag ({count})
              </button>
            </li>
          </ul>
        </div>

        <div className="hidden border-t border-neutral-200 bg-white lg:block">
          <div className="mx-auto flex max-w-[1440px] flex-wrap items-center gap-x-8 gap-y-2 px-10 py-2.5 text-[12px] text-black">
            <Link to="/collection" className="font-medium transition hover:opacity-70">
              Shop All
            </Link>
            <Link to="/collection" className="font-medium transition hover:opacity-70">
              Bestsellers
            </Link>
            <span className="font-semibold uppercase tracking-wider text-neutral-500">New</span>
            <Link to="/products/glossier-you-soie" className="transition hover:opacity-70">
              Glossier You Soie
            </Link>
            <a
              href="https://www.glossier.com/en-in/products/chrome-mirror"
              className="transition hover:opacity-70"
              target="_blank"
              rel="noreferrer"
            >
              Chrome Mirror
            </a>
          </div>
        </div>

        {mega && (
          <div
            className="absolute left-0 right-0 top-full border-t border-neutral-200 bg-white shadow-[0_24px_60px_rgba(0,0,0,0.08)]"
            onMouseEnter={() => openMega(megaKey)}
          >
            <div className="mx-auto grid max-w-[1440px] gap-10 px-10 py-10 md:grid-cols-[1.1fr_1fr]">
              <div className="grid grid-cols-2 gap-4">
                {mega.featured.map((f) => (
                  <Link key={f.title} to={f.href} className="group block">
                    <div className="aspect-[4/5] overflow-hidden bg-[var(--g-gray)]">
                      <img
                        src={f.img}
                        alt=""
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                      />
                    </div>
                    <p className="mt-2 text-sm font-semibold">{f.title}</p>
                    <p className="text-xs text-neutral-600">{f.caption}</p>
                  </Link>
                ))}
              </div>
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-neutral-500">Explore</p>
                <ul className="mt-4 space-y-2 text-sm font-medium">
                  {mega.links.map((l) => (
                    <li key={l.label}>
                      <Link to={l.to} className="border-b border-transparent hover:border-black">
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}
      </header>

      {searchOpen && (
        <div className="fixed inset-0 z-[80] flex flex-col bg-black/40 backdrop-blur-sm" role="dialog" aria-modal="true">
          <div className="mx-auto mt-20 w-full max-w-xl px-4">
            <div className="flex items-center gap-3 bg-white p-4 shadow-xl">
              <img src={SEARCH_ICON} alt="" className="h-5 w-5 opacity-60" />
              <input
                autoFocus
                type="search"
                placeholder="Search products"
                className="min-w-0 flex-1 border-none bg-transparent text-sm outline-none ring-0"
              />
              <button type="button" className="text-xs font-semibold uppercase" onClick={() => setSearchOpen(false)}>
                Close
              </button>
            </div>
          </div>
          <button type="button" className="flex-1 cursor-default" aria-label="Close search" onClick={() => setSearchOpen(false)} />
        </div>
      )}

      {mobileOpen && (
        <div className="fixed inset-0 z-[70] lg:hidden" role="dialog" aria-modal="true">
          <button
            type="button"
            className="absolute inset-0 bg-black/40"
            aria-label="Close menu"
            onClick={() => setMobileOpen(false)}
          />
          <div className="absolute left-0 top-0 flex h-full w-[min(100%,380px)] flex-col bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-neutral-200 px-4 py-4">
              <span className="text-lg font-semibold">Menu</span>
              <button type="button" className="text-xs font-semibold uppercase" onClick={() => setMobileOpen(false)}>
                Close
              </button>
            </div>
            <nav className="flex-1 overflow-y-auto px-4 py-4">
              <ul className="space-y-3 text-[15px] font-medium">
                {primaryNav.map((item) => (
                  <li key={item.key}>
                    <Link to={item.to} className="block py-1">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="mt-8 border-t border-neutral-200 pt-6 text-sm">
                <Link to="/cart" className="block py-2 font-medium">
                  View bag
                </Link>
                <button type="button" className="block py-2 text-left font-medium" onClick={() => setSearchOpen(true)}>
                  Search
                </button>
              </div>
            </nav>
          </div>
        </div>
      )}
    </>
  )
}
