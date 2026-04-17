import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'

function Stars({ value = 5 }) {
  return (
    <div className="flex gap-0.5 text-[var(--g-yellow)]" aria-label={`${value} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} className="h-3 w-3" viewBox="0 0 12 12" fill={i < value ? 'currentColor' : 'none'}>
          <path
            d="M6 0.75L7.4 4.5H11.25L8.2 6.75L9.6 10.5L6 8.25L2.4 10.5L3.8 6.75L0.75 4.5H4.6L6 0.75Z"
            stroke="currentColor"
            strokeWidth="0.6"
          />
        </svg>
      ))}
    </div>
  )
}

export default function ProductCard({ product }) {
  const { addItem } = useCart()
  const [hover, setHover] = useState(false)
  const [variantId, setVariantId] = useState(product.defaultVariantId)
  const variant = product.variants.find((v) => v.id === variantId) ?? product.variants[0]
  const secondaryImage = product.images[1] ?? product.images[0]

  return (
    <article
      className="group/card relative flex flex-col transition duration-300 ease-out will-change-transform hover:-translate-y-0.5 hover:shadow-[var(--g-shadow)]"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      <Link to={`/products/${product.slug}`} className="relative block aspect-square overflow-hidden bg-[var(--g-gray)]">
        {product.badge && (
          <span className="absolute left-2 top-2 z-10 bg-[var(--g-blue)] px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-white">
            {product.badge}
          </span>
        )}
        <img
          src={product.images[0]}
          alt=""
          className={`absolute inset-0 h-full w-full object-cover transition duration-500 ease-out ${
            hover ? 'scale-105 opacity-0' : 'scale-100 opacity-100'
          }`}
          loading="lazy"
        />
        <img
          src={secondaryImage}
          alt=""
          className={`absolute inset-0 h-full w-full object-cover transition duration-500 ease-out ${
            hover ? 'scale-105 opacity-100' : 'scale-100 opacity-0'
          }`}
          loading="lazy"
        />

        <div
          className={`absolute inset-x-3 bottom-3 transition duration-300 ${
            hover ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-0'
          }`}
        >
          <button
            type="button"
            className="w-full bg-white py-3 text-center text-[11px] font-semibold uppercase tracking-[0.14em] text-black shadow-md transition hover:bg-neutral-100"
            onClick={(e) => {
              e.preventDefault()
              e.stopPropagation()
              addItem(product, variantId)
            }}
          >
            Add to bag
          </button>
        </div>
      </Link>

      <div className="mt-4 flex flex-1 flex-col px-0.5">
        <div className="flex items-center gap-2">
          <Stars value={product.rating} />
          <span className="text-[11px] text-neutral-500">({product.reviewCount.toLocaleString('en-IN')})</span>
        </div>
        <Link to={`/products/${product.slug}`} className="mt-1">
          <h3 className="text-[15px] font-semibold leading-snug text-black">{product.name}</h3>
        </Link>
        <p className="text-[13px] text-neutral-600">{product.category}</p>

        {product.variants.length > 1 && (
          <div className="mt-3 flex flex-wrap gap-1.5">
            {product.variants.map((v) => (
              <button
                key={v.id}
                type="button"
                onClick={() => setVariantId(v.id)}
                className={`min-h-[32px] border px-2.5 py-1 text-[11px] font-medium transition ${
                  variantId === v.id
                    ? 'border-black bg-black text-white'
                    : 'border-neutral-300 bg-white text-black hover:border-black'
                }`}
              >
                {v.label}
              </button>
            ))}
          </div>
        )}

        <div className="mt-auto flex flex-wrap items-baseline gap-2 pt-3">
          {product.compareAtFormatted && (
            <span className="text-sm text-neutral-400 line-through">{product.compareAtFormatted}</span>
          )}
          <span className="text-sm font-semibold">{variant.priceFormatted}</span>
        </div>
      </div>
    </article>
  )
}
