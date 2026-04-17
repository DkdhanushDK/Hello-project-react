import { Link } from 'react-router-dom'
import ProductCard from './ProductCard'

export default function ProductGrid({ title = 'Shop', products, viewAllHref = '/collection', showViewAll = true }) {
  return (
    <section className="mx-auto max-w-[1440px] px-4 py-14 sm:px-6 lg:px-10 lg:py-20">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <h2 className="text-xl font-semibold uppercase tracking-[0.18em] text-black sm:text-2xl">{title}</h2>
        {showViewAll && (
          <Link
            to={viewAllHref}
            className="border-b border-black pb-0.5 text-xs font-semibold uppercase tracking-[0.14em] text-black transition hover:border-transparent"
          >
            View all products
          </Link>
        )}
      </div>
      <div className="grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 xl:grid-cols-4">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </section>
  )
}
