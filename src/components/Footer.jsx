import { useState } from 'react'
import { Link } from 'react-router-dom'
import { imgix } from '../products'

const footerWave = imgix('smile_wave_black_lg.png', 800)

const columns = [
  {
    title: 'Help & Information',
    links: [
      { label: 'Contact Us', href: 'https://www.glossier.com/en-in/pages/contact' },
      { label: 'FAQs', href: 'https://www.glossier.com/en-in/pages/faq' },
      { label: 'Shipping', href: 'https://www.glossier.com/en-in/pages/international' },
      { label: 'Returns', href: 'https://www.glossier.com/en-in/pages/returns' },
    ],
  },
  {
    title: 'About Us',
    links: [
      { label: 'Our Story', href: 'https://www.glossier.com/en-in/pages/about' },
      { label: 'Careers', href: 'https://www.glossier.com/en-in/pages/careers' },
      { label: 'Stores', href: 'https://www.glossier.com/en-in/pages/locations' },
    ],
  },
  {
    title: 'Shop',
    links: [
      { label: 'Skincare', to: '/collection/skincare' },
      { label: 'Makeup', to: '/collection/makeup' },
      { label: 'Fragrance', to: '/collection/fragrance' },
      { label: 'Shop All', to: '/collection' },
    ],
  },
]

export default function Footer() {
  const [email, setEmail] = useState('')

  return (
    <footer className="mt-0 bg-[var(--g-pink)] text-black">
      <div className="mx-auto max-w-[1440px] px-4 py-14 sm:px-6 lg:px-10 lg:py-16">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <p className="max-w-md font-serif text-2xl leading-snug sm:text-3xl">
              Glossier creates skincare, makeup, body, and fragrance for everyday life.
            </p>
            <form
              className="mt-8 flex max-w-md flex-col gap-3 sm:flex-row"
              onSubmit={(e) => {
                e.preventDefault()
              }}
            >
              <label htmlFor="footer-email" className="sr-only">
                Email
              </label>
              <input
                id="footer-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email address"
                className="min-h-[48px] flex-1 border border-black bg-white px-4 text-sm outline-none ring-0 placeholder:text-neutral-400 focus:border-black"
              />
              <button
                type="submit"
                className="min-h-[48px] bg-black px-6 text-xs font-semibold uppercase tracking-[0.14em] text-white transition hover:bg-neutral-800"
              >
                Submit
              </button>
            </form>
            <p className="mt-3 max-w-md text-[11px] leading-relaxed text-neutral-600">
              By signing up, you agree to receive recurring automated marketing messages from Glossier. View{' '}
              <a href="https://www.glossier.com/en-in/pages/privacy" className="underline">
                Terms
              </a>{' '}
              &amp;{' '}
              <a href="https://www.glossier.com/en-in/pages/privacy" className="underline">
                Privacy
              </a>
              .
            </p>
          </div>
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            {columns.map((col) => (
              <div key={col.title}>
                <h3 className="text-[10px] font-semibold uppercase tracking-[0.2em] text-neutral-600">{col.title}</h3>
                <ul className="mt-4 space-y-2 text-sm">
                  {col.links.map((l) => (
                    <li key={l.label}>
                      {'to' in l && l.to ? (
                        <Link to={l.to} className="transition hover:opacity-70">
                          {l.label}
                        </Link>
                      ) : (
                        <a href={l.href} className="transition hover:opacity-70">
                          {l.label}
                        </a>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <div>
              <h3 className="text-[10px] font-semibold uppercase tracking-[0.2em] text-neutral-600">Social</h3>
              <ul className="mt-4 flex gap-4">
                <li>
                  <a href="https://www.instagram.com/glossier/" aria-label="Instagram" className="transition hover:opacity-70">
                    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M7 2h10a5 5 0 015 5v10a5 5 0 01-5 5H7a5 5 0 01-5-5V7a5 5 0 015-5zm0 2a3 3 0 00-3 3v10a3 3 0 003 3h10a3 3 0 003-3V7a3 3 0 00-3-3H7zm5 3.5A4.5 4.5 0 1112 17a4.5 4.5 0 010-9zm0 2A2.5 2.5 0 1012 14a2.5 2.5 0 000-5zM17.5 6.5a1 1 0 11-2 0 1 1 0 012 0z" />
                    </svg>
                  </a>
                </li>
                <li>
                  <a href="https://twitter.com/glossier" aria-label="X" className="transition hover:opacity-70">
                    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M18.244 3H21l-7.5 8.5L22 21h-6.5l-5-6.3L5.5 21H3l8-9L3 3h6.5l4.5 5.7L18.244 3z" />
                    </svg>
                  </a>
                </li>
                <li>
                  <a href="https://www.tiktok.com/@glossier" aria-label="TikTok" className="transition hover:opacity-70">
                    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M16.5 3v12.4a3.5 3.5 0 11-3.5-3.4V9.7a5.5 5.5 0 005.5 5.3V12a7.5 7.5 0 01-2.5.4A7.4 7.4 0 018.6 5V8a4.6 4.6 0 004.6 4.6V9.7A8.9 8.9 0 0116.5 3z" />
                    </svg>
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-end gap-6 border-t border-black/10 pt-10 sm:flex-row sm:justify-between">
          <div className="text-left text-[11px] text-neutral-600 sm:max-w-lg">
            <p>© {new Date().getFullYear()} Glossier Inc. All rights reserved.</p>
            <p className="mt-2">
              <a href="https://www.glossier.com/en-in/pages/privacy" className="underline">
                Privacy Policy
              </a>
              {' · '}
              <a href="https://www.glossier.com/en-in/pages/terms" className="underline">
                Terms of Service
              </a>
            </p>
          </div>
          <img src={footerWave} alt="" className="h-10 w-auto opacity-90 sm:h-12" loading="lazy" />
        </div>
      </div>
    </footer>
  )
}
