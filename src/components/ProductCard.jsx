import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'

export default function ProductCard({ product }) {
  const { addToCart } = useCart()

  return (
    <div className="group flex flex-col overflow-hidden rounded-2xl bg-white/60 shadow-sm ring-1 ring-espresso/5 transition-shadow hover:shadow-md">
      <Link to={`/products/${product.id}`} className="flex flex-1 flex-col">
        {product.image ? (
          <img
            src={product.image}
            alt={product.name}
            className="h-40 w-full object-cover"
            loading="lazy"
          />
        ) : (
          <div
            className={`h-40 w-full bg-gradient-to-br ${product.swatch}`}
            aria-hidden="true"
          />
        )}
        <div className="flex flex-1 flex-col p-5 pb-0">
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-display text-lg font-semibold text-espresso transition-colors group-hover:text-crust">
              {product.name}
            </h3>
            {product.bestSeller && (
              <span className="shrink-0 rounded-full bg-butter/60 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-espresso">
                Best seller
              </span>
            )}
          </div>
          <p className="mt-1 flex-1 text-sm text-espresso/70">{product.tagline}</p>
        </div>
      </Link>

      <div className="flex items-center justify-between p-5 pt-4">
        <span className="font-display text-base font-semibold text-crust">
          ${product.price.toFixed(2)}
        </span>
        <button
          type="button"
          onClick={() => addToCart(product)}
          className="rounded-full bg-espresso px-4 py-2 text-xs font-semibold uppercase tracking-wide text-cream transition-colors hover:bg-crust"
        >
          Add to cart
        </button>
      </div>
    </div>
  )
}
