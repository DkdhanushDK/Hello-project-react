import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { formatRs } from '../utils/money'

export default function Cart() {
  const { items, updateQuantity, removeItem, subtotal, count, clearCart } = useCart()

  return (
    <div className="min-h-[60vh] bg-white pb-24 pt-8 sm:pt-12">
      <div className="mx-auto max-w-[960px] px-4 sm:px-6 lg:px-10">
        <h1 className="font-serif text-3xl font-medium sm:text-4xl">Your bag</h1>
        <p className="mt-2 text-sm text-neutral-600">{count} item{count !== 1 ? 's' : ''}</p>

        {items.length === 0 ? (
          <div className="mt-12 border border-neutral-200 bg-[var(--g-gray)] p-10 text-center">
            <p className="text-sm text-neutral-700">Your bag is empty — time for a restock.</p>
            <Link
              to="/collection"
              className="mt-6 inline-flex min-h-[48px] items-center justify-center bg-black px-8 text-xs font-semibold uppercase tracking-[0.16em] text-white transition hover:bg-neutral-800"
            >
              Continue shopping
            </Link>
          </div>
        ) : (
          <>
            <ul className="mt-10 divide-y divide-neutral-200 border-t border-neutral-200">
              {items.map((line) => (
                <li key={line.lineId} className="flex flex-col gap-6 py-8 sm:flex-row">
                  <Link to={`/products/${line.slug}`} className="h-36 w-36 flex-shrink-0 bg-[var(--g-gray)]">
                    <img src={line.image} alt="" className="h-full w-full object-cover" />
                  </Link>
                  <div className="flex flex-1 flex-col sm:flex-row sm:justify-between">
                    <div>
                      <Link to={`/products/${line.slug}`} className="text-lg font-semibold hover:underline">
                        {line.name}
                      </Link>
                      {line.variantLabel && <p className="mt-1 text-sm text-neutral-500">{line.variantLabel}</p>}
                      <p className="mt-2 text-sm">{line.priceFormatted} each</p>
                    </div>
                    <div className="mt-4 flex flex-col items-start gap-4 sm:mt-0 sm:items-end">
                      <div className="inline-flex items-center border border-neutral-300">
                        <button
                          type="button"
                          className="px-3 py-2 text-sm"
                          onClick={() => updateQuantity(line.lineId, line.quantity - 1)}
                        >
                          −
                        </button>
                        <span className="min-w-[2.5rem] text-center text-sm">{line.quantity}</span>
                        <button
                          type="button"
                          className="px-3 py-2 text-sm"
                          onClick={() => updateQuantity(line.lineId, line.quantity + 1)}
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
                      <p className="text-sm font-semibold">{formatRs(line.unitPrice * line.quantity)}</p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            <div className="mt-10 flex flex-col gap-4 border-t border-neutral-200 pt-8 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-neutral-500">Subtotal</p>
                <p className="text-2xl font-semibold">{formatRs(subtotal)}</p>
                <p className="mt-2 text-xs text-neutral-500">
                  Shipping & taxes calculated at checkout. Free express shipping on orders ₹11,230+.
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:items-end">
                <button
                  type="button"
                  className="flex min-h-[52px] w-full min-w-[220px] items-center justify-center bg-black text-xs font-semibold uppercase tracking-[0.16em] text-white transition hover:bg-neutral-800 sm:w-auto sm:px-10"
                >
                  Checkout
                </button>
                <button
                  type="button"
                  className="text-xs font-semibold uppercase tracking-wide text-neutral-500 underline-offset-2 hover:text-black hover:underline"
                  onClick={clearCart}
                >
                  Clear bag
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
