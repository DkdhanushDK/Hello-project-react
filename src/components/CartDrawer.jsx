import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { formatRs } from '../utils/money'

export default function CartDrawer() {
  const { items, drawerOpen, setDrawerOpen, updateQuantity, removeItem, subtotal, count } = useCart()

  if (!drawerOpen) return null

  return (
    <div className="fixed inset-0 z-[90]">
      <button
        type="button"
        className="absolute inset-0 bg-black/40 backdrop-blur-[2px] transition-opacity"
        aria-label="Close cart"
        onClick={() => setDrawerOpen(false)}
      />
      <aside
        className="animate-drawer absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-white shadow-2xl"
        role="dialog"
        aria-modal="true"
        aria-labelledby="cart-drawer-title"
      >
        <div className="flex items-center justify-between border-b border-neutral-200 px-5 py-4">
          <h2 id="cart-drawer-title" className="text-sm font-semibold uppercase tracking-[0.16em]">
            Bag ({count})
          </h2>
          <button
            type="button"
            className="text-xs font-semibold uppercase tracking-wide text-neutral-600 transition hover:text-black"
            onClick={() => setDrawerOpen(false)}
          >
            Close
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-4">
          {items.length === 0 ? (
            <p className="text-sm text-neutral-600">Your bag is empty.</p>
          ) : (
            <ul className="space-y-6">
              {items.map((line) => (
                <li key={line.lineId} className="flex gap-4 border-b border-neutral-100 pb-6 last:border-0">
                  <Link
                    to={`/products/${line.slug}`}
                    onClick={() => setDrawerOpen(false)}
                    className="h-24 w-24 flex-shrink-0 overflow-hidden bg-[var(--g-gray)]"
                  >
                    <img src={line.image} alt="" className="h-full w-full object-cover" />
                  </Link>
                  <div className="min-w-0 flex-1">
                    <Link
                      to={`/products/${line.slug}`}
                      className="text-sm font-semibold leading-snug hover:underline"
                      onClick={() => setDrawerOpen(false)}
                    >
                      {line.name}
                    </Link>
                    {line.variantLabel && (
                      <p className="mt-0.5 text-xs text-neutral-500">{line.variantLabel}</p>
                    )}
                    <p className="mt-1 text-sm">{line.priceFormatted}</p>
                    <div className="mt-3 flex items-center gap-3">
                      <div className="inline-flex items-center border border-neutral-300">
                        <button
                          type="button"
                          className="px-2.5 py-1 text-sm transition hover:bg-neutral-100"
                          onClick={() => updateQuantity(line.lineId, line.quantity - 1)}
                          aria-label="Decrease quantity"
                        >
                          −
                        </button>
                        <span className="min-w-[2ch] text-center text-sm">{line.quantity}</span>
                        <button
                          type="button"
                          className="px-2.5 py-1 text-sm transition hover:bg-neutral-100"
                          onClick={() => updateQuantity(line.lineId, line.quantity + 1)}
                          aria-label="Increase quantity"
                        >
                          +
                        </button>
                      </div>
                      <button
                        type="button"
                        className="text-xs font-semibold uppercase tracking-wide text-neutral-500 underline-offset-2 hover:text-black hover:underline"
                        onClick={() => removeItem(line.lineId)}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="border-t border-neutral-200 bg-white px-5 py-5">
          <div className="flex items-baseline justify-between text-sm">
            <span className="font-semibold uppercase tracking-wide">Subtotal</span>
            <span className="text-base font-semibold">{formatRs(subtotal)}</span>
          </div>
          <p className="mt-2 text-[11px] text-neutral-500">
            Free express shipping on orders ₹11,230 or more (India).
          </p>
          <Link
            to="/cart"
            onClick={() => setDrawerOpen(false)}
            className="mt-4 flex min-h-[48px] w-full items-center justify-center bg-black text-xs font-semibold uppercase tracking-[0.16em] text-white transition hover:bg-neutral-800"
          >
            View bag
          </Link>
        </div>
      </aside>
      <style>{`
        @keyframes drawerIn {
          from { transform: translateX(100%); }
          to { transform: translateX(0); }
        }
        .animate-drawer {
          animation: drawerIn 0.38s cubic-bezier(0.22, 1, 0.36, 1) both;
        }
      `}</style>
    </div>
  )
}
