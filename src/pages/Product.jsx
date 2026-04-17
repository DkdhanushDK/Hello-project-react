import { useState } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import ScrollReveal from '../components/ScrollReveal'
import { useCart } from '../context/CartContext'
import { getProductBySlug } from '../products'
import { formatRs } from '../utils/money'

export default function Product() {
  const { slug } = useParams()
  const product = slug ? getProductBySlug(slug) : null
  if (!product) return <Navigate to="/collection" replace />
  return <ProductView key={slug} product={product} />
}

function ProductView({ product }) {
  const [imgIdx, setImgIdx] = useState(0)
  const [variantId, setVariantId] = useState(product.defaultVariantId)
  const [openSection, setOpenSection] = useState('desc')
  const { addItem } = useCart()

  const variant = product.variants.find((v) => v.id === variantId) ?? product.variants[0]
  const linePrice = variant.price

  const toggle = (id) => setOpenSection((s) => (s === id ? '' : id))

  return (
    <div className="bg-white pb-20 pt-6 sm:pt-10">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <nav className="text-[11px] font-medium uppercase tracking-wide text-neutral-500">
          <Link to="/" className="transition hover:text-black">
            Home
          </Link>
          <span className="mx-2">/</span>
          <Link to="/collection" className="transition hover:text-black">
            Shop
          </Link>
          <span className="mx-2">/</span>
          <span className="text-black">{product.name}</span>
        </nav>

        <div className="mt-8 grid gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-16">
          <ScrollReveal>
            <div>
              <div className="aspect-square overflow-hidden bg-[var(--g-gray)]">
                <img src={product.images[imgIdx]} alt="" className="h-full w-full object-cover" />
              </div>
              <div className="mt-4 flex gap-2 overflow-x-auto pb-1">
                {product.images.map((src, i) => (
                  <button
                    key={src}
                    type="button"
                    onClick={() => setImgIdx(i)}
                    className={`h-20 w-20 flex-shrink-0 overflow-hidden border-2 transition ${
                      imgIdx === i ? 'border-black' : 'border-transparent hover:border-neutral-300'
                    }`}
                  >
                    <img src={src} alt="" className="h-full w-full object-cover" />
                  </button>
                ))}
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal>
            <div>
              {product.badge && (
                <span className="inline-block bg-[var(--g-blue)] px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-white">
                  {product.badge}
                </span>
              )}
              <h1 className="mt-2 font-serif text-3xl font-medium sm:text-4xl lg:text-[2.5rem]">{product.name}</h1>
              <p className="mt-1 text-sm text-neutral-600">{product.category}</p>

              <div className="mt-3 flex flex-wrap items-baseline gap-2">
                {product.compareAtFormatted && (
                  <span className="text-sm text-neutral-400 line-through">{product.compareAtFormatted}</span>
                )}
                <span className="text-lg font-semibold">{variant.priceFormatted}</span>
              </div>

              <div className="mt-2 flex items-center gap-2 text-[var(--g-yellow)]">
                {Array.from({ length: 5 }).map((_, i) => (
                  <svg key={i} className="h-4 w-4" viewBox="0 0 12 12" fill="currentColor" aria-hidden="true">
                    <path d="M6 0.75L7.4 4.5H11.25L8.2 6.75L9.6 10.5L6 8.25L2.4 10.5L3.8 6.75L0.75 4.5H4.6L6 0.75Z" />
                  </svg>
                ))}
                <span className="text-xs text-neutral-500">({product.reviewCount.toLocaleString('en-IN')} reviews)</span>
              </div>

              {product.variants.length > 1 && (
                <div className="mt-8">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-neutral-500">Size / shade</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {product.variants.map((v) => (
                      <button
                        key={v.id}
                        type="button"
                        onClick={() => setVariantId(v.id)}
                        className={`min-h-[44px] border px-4 py-2 text-xs font-semibold uppercase tracking-wide transition ${
                          variantId === v.id
                            ? 'border-black bg-black text-white'
                            : 'border-neutral-300 bg-white text-black hover:border-black'
                        }`}
                      >
                        {v.label}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <button
                type="button"
                onClick={() => addItem(product, variant.id)}
                className="mt-10 flex min-h-[52px] w-full max-w-md items-center justify-center bg-[var(--g-yellow)] text-xs font-semibold uppercase tracking-[0.16em] text-black transition hover:bg-[var(--g-yellow-hover)]"
              >
                Add to bag — {formatRs(linePrice)}
              </button>

              <div className="mt-12 border-t border-neutral-200">
                <button
                  type="button"
                  className="flex w-full items-center justify-between py-4 text-left text-sm font-semibold"
                  onClick={() => toggle('desc')}
                  aria-expanded={openSection === 'desc'}
                >
                  Description
                  <span className="text-lg leading-none">{openSection === 'desc' ? '−' : '+'}</span>
                </button>
                {openSection === 'desc' && (
                  <p className="pb-4 text-sm leading-relaxed text-neutral-700">{product.description}</p>
                )}

                <button
                  type="button"
                  className="flex w-full items-center justify-between border-t border-neutral-200 py-4 text-left text-sm font-semibold"
                  onClick={() => toggle('ing')}
                  aria-expanded={openSection === 'ing'}
                >
                  Ingredients
                  <span className="text-lg leading-none">{openSection === 'ing' ? '−' : '+'}</span>
                </button>
                {openSection === 'ing' && (
                  <p className="pb-6 text-sm leading-relaxed text-neutral-700">{product.ingredients}</p>
                )}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </div>
  )
}
