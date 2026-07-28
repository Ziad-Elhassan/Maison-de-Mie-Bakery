import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'

export default function CartPage() {
  const { items, removeFromCart, updateQuantity, totalPrice } = useCart()

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-2xl px-6 py-24 text-center">
        <h1 className="font-display text-3xl font-semibold text-espresso">
          Your basket is empty
        </h1>
        <p className="mt-3 text-espresso/70">
          Nothing in here yet — go pick out something warm.
        </p>
        <Link
          to="/products"
          className="mt-8 inline-block rounded-full bg-crust px-6 py-3 text-sm font-semibold text-cream transition-colors hover:bg-espresso"
        >
          Browse products
        </Link>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-4xl px-6 py-16">
      <h1 className="font-display text-4xl font-semibold text-espresso">
        Your basket
      </h1>

      <div className="mt-10 divide-y divide-espresso/10 rounded-2xl bg-white/60 ring-1 ring-espresso/5">
        {items.map((item) => (
          <div
            key={item.id}
            className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between"
          >
            <div className="flex items-center gap-4">
              {item.image ? (
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-16 w-16 shrink-0 rounded-xl object-cover"
                />
              ) : (
                <div
                  className={`h-16 w-16 shrink-0 rounded-xl bg-gradient-to-br ${item.swatch}`}
                  aria-hidden="true"
                />
              )}
              <div>
                <h2 className="font-display font-semibold text-espresso">
                  {item.name}
                </h2>
                <p className="text-sm text-espresso/60">
                  ${item.price.toFixed(2)} each
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="flex items-center rounded-full border border-espresso/20">
                <button
                  type="button"
                  onClick={() => updateQuantity(item.id, item.quantity - 1)}
                  aria-label={`Decrease quantity of ${item.name}`}
                  className="px-3 py-1.5 text-espresso hover:text-crust"
                >
                  −
                </button>
                <span className="min-w-6 text-center text-sm font-semibold text-espresso">
                  {item.quantity}
                </span>
                <button
                  type="button"
                  onClick={() => updateQuantity(item.id, item.quantity + 1)}
                  aria-label={`Increase quantity of ${item.name}`}
                  className="px-3 py-1.5 text-espresso hover:text-crust"
                >
                  +
                </button>
              </div>

              <span className="w-16 text-right font-display font-semibold text-crust">
                ${(item.price * item.quantity).toFixed(2)}
              </span>

              <button
                type="button"
                onClick={() => removeFromCart(item.id)}
                aria-label={`Remove ${item.name} from cart`}
                className="text-espresso/40 hover:text-crust"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path
                    d="M6 6l12 12M18 6L6 18"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 flex flex-col items-end gap-4">
        <div className="flex items-center gap-4 text-lg">
          <span className="text-espresso/70">Total</span>
          <span className="font-display text-2xl font-semibold text-espresso">
            ${totalPrice.toFixed(2)}
          </span>
        </div>
        <button
          type="button"
          className="rounded-full bg-crust px-8 py-3 text-sm font-semibold text-cream transition-colors hover:bg-espresso"
        >
          Checkout
        </button>
      </div>
    </div>
  )
}
