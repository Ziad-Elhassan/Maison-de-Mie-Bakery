import { useMemo, useState } from 'react'
import { products } from '../data/products.js'
import ProductCard from '../components/ProductCard.jsx'

const categories = ['All', 'Bread', 'Pastry']

export default function ProductsPage() {
  const [activeCategory, setActiveCategory] = useState('All')

  const filtered = useMemo(() => {
    if (activeCategory === 'All') return products
    return products.filter((p) => p.category === activeCategory)
  }, [activeCategory])

  return (
    <div className="mx-auto max-w-6xl px-6 py-16">
      <div className="max-w-xl">
        <span className="font-display text-sm font-semibold uppercase tracking-[0.2em] text-gold">
          The full case
        </span>
        <h1 className="mt-2 font-display text-4xl font-semibold text-espresso">
          Everything we bake
        </h1>
        <p className="mt-4 text-espresso/70">
          Every loaf is mixed the night before and shaped by hand at dawn.
          What you see here is today's case — quantities are limited.
        </p>
      </div>

      <div className="mt-8 flex flex-wrap gap-3">
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            onClick={() => setActiveCategory(category)}
            className={`rounded-full border px-5 py-2 text-sm font-semibold transition-colors ${
              activeCategory === category
                ? 'border-crust bg-crust text-cream'
                : 'border-espresso/20 text-espresso hover:border-crust hover:text-crust'
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="mt-10 text-center text-espresso/60">
          Nothing in this category today — check back tomorrow morning.
        </p>
      )}
    </div>
  )
}
