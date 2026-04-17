import { useMemo } from 'react'
import { useParams } from 'react-router-dom'
import ProductGrid from '../components/ProductGrid'
import ScrollReveal from '../components/ScrollReveal'
import { getProductsByCollection, products } from '../products'

const titles = {
  all: 'Shop all',
  skincare: 'Skincare',
  makeup: 'Makeup',
  balms: 'Balms',
  body: 'Body',
  fragrance: 'Fragrance',
  sets: 'Sets',
  glossiwear: 'Glossier Goods',
}

export default function Collection() {
  const { slug } = useParams()
  const key = slug ?? 'all'

  const list = useMemo(() => getProductsByCollection(key === 'all' ? undefined : key), [key])
  const title = titles[key] ?? 'Shop'

  return (
    <div className="bg-white pb-16 pt-6 sm:pt-10">
      <ScrollReveal>
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-neutral-500">Glossier</p>
          <h1 className="mt-2 font-serif text-4xl font-medium sm:text-5xl">{title}</h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-neutral-600">
            Everyday essentials for skin, brows, lips, and scent — curated for your routine.
          </p>
        </div>
      </ScrollReveal>
      <ProductGrid
        title={title}
        products={list.length ? list : products}
        viewAllHref="/collection"
        showViewAll={key === 'all'}
      />
    </div>
  )
}
