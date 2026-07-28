import { useEffect, useState } from 'react'
import { Link, useParams, useNavigate } from 'react-router-dom'
import { products } from '../data/products.js'
import { useCart } from '../context/CartContext.jsx'
import ProductCard from '../components/ProductCard.jsx'

export default function ProductDetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { addToCart } = useCart()
  const [quantity, setQuantity] = useState(1)
  const [justAdded, setJustAdded] = useState(false)
  const [activeImage, setActiveImage] = useState(0)

  const product = products.find((p) => p.id === id)

  // Reset local UI state whenever the viewed product changes (e.g. clicking
  // a related product keeps the same route, just a different :id param).
  useEffect(() => {
    setQuantity(1)
    setActiveImage(0)
  }, [id])

  if (!product) {
    return (
      <div className="mx-auto max-w-3xl px-6 py-24 text-center">
        <h1 className="font-display text-3xl font-semibold text-espresso">
          We couldn't find that one
        </h1>
        <p className="mt-3 text-espresso/70">
          It may have sold out for good, or the link is off.
        </p>
        <button
          type="button"
          onClick={() => navigate('/products')}
          className="mt-6 inline-block rounded-full bg-espresso px-6 py-3 text-sm font-semibold text-cream transition-colors hover:bg-crust"
        >
          Back to the case
        </button>
      </div>
    )
  }

  const related = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 3)

  const gallery = product.images?.length ? product.images : product.image ? [product.image] : []

  function handleAddToCart() {
    for (let i = 0; i < quantity; i++) addToCart(product)
    setJustAdded(true)
    setTimeout(() => setJustAdded(false), 1800)
  }

  return (
    <div className="mx-auto max-w-6xl px-6 py-12 sm:py-16">
      <Link
        to="/products"
        className="text-sm font-semibold text-espresso/60 transition-colors hover:text-crust"
      >
        ← Back to the case
      </Link>

      <div className="mt-6 grid gap-10 md:grid-cols-2">
        {/* Image gallery */}
        <div>
          {gallery.length > 0 ? (
            <img
              src={gallery[activeImage]}
              alt={product.name}
              className="h-72 w-full rounded-3xl object-cover sm:h-96"
            />
          ) : (
            <div
              className={`h-72 w-full rounded-3xl bg-gradient-to-br sm:h-96 ${product.swatch}`}
              aria-hidden="true"
            />
          )}

          {gallery.length > 1 && (
            <div className="mt-3 flex gap-3">
              {gallery.map((src, i) => (
                <button
                  key={src}
                  type="button"
                  onClick={() => setActiveImage(i)}
                  aria-label={`Show photo ${i + 1} of ${product.name}`}
                  aria-current={i === activeImage}
                  className={`h-16 w-16 shrink-0 overflow-hidden rounded-xl ring-2 transition-all ${
                    i === activeImage ? 'ring-crust' : 'ring-transparent opacity-70 hover:opacity-100'
                  }`}
                >
                  <img src={src} alt="" className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Details */}
        <div className="flex flex-col">
          <div className="flex items-center gap-2">
            <span className="rounded-full bg-wheat/50 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-espresso/70">
              {product.category}
            </span>
            {product.bestSeller && (
              <span className="rounded-full bg-butter/60 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-espresso">
                Best seller
              </span>
            )}
          </div>

          <h1 className="mt-3 font-display text-3xl font-semibold text-espresso sm:text-4xl">
            {product.name}
          </h1>
          <p className="mt-2 font-display text-2xl font-semibold text-crust">
            ${product.price.toFixed(2)}
          </p>

          <p className="mt-5 leading-relaxed text-espresso/70">
            {product.description || product.tagline}
          </p>

          {product.ingredients && (
            <div className="mt-6">
              <h2 className="text-xs font-semibold uppercase tracking-wide text-espresso/50">
                Ingredients
              </h2>
              <div className="mt-2 flex flex-wrap gap-2">
                {product.ingredients.map((ing) => (
                  <span
                    key={ing}
                    className="rounded-full border border-espresso/15 px-3 py-1 text-xs text-espresso/70"
                  >
                    {ing}
                  </span>
                ))}
              </div>
            </div>
          )}

          <div className="mt-8 flex items-center gap-4">
            <div className="flex items-center rounded-full border border-espresso/20">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
                className="px-4 py-2 text-espresso hover:text-crust"
              >
                −
              </button>
              <span className="min-w-8 text-center font-semibold text-espresso">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity((q) => q + 1)}
                aria-label="Increase quantity"
                className="px-4 py-2 text-espresso hover:text-crust"
              >
                +
              </button>
            </div>

            <button
              type="button"
              onClick={handleAddToCart}
              className="flex-1 rounded-full bg-espresso px-6 py-3 text-sm font-semibold uppercase tracking-wide text-cream transition-colors hover:bg-crust"
            >
              {justAdded ? 'Added ✓' : 'Add to cart'}
            </button>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <div className="mt-16">
          <h2 className="font-display text-2xl font-semibold text-espresso">
            You might also like
          </h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-3">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
