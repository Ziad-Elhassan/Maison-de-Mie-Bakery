import { Link } from 'react-router-dom'
import { bestSellers } from '../data/products.js'
import ProductCard from '../components/ProductCard.jsx'
import OvenGame from '../components/OvenGame.jsx'
import heroPhoto from '../assets/hero-photo.jpg'

export default function HomePage() {
  return (
    <div>
      {/* Hero */}
      <section className="mx-auto grid max-w-6xl gap-12 px-6 py-16 md:grid-cols-2 md:items-center md:py-24">
        <div>
          <span className="font-display text-sm font-semibold uppercase tracking-[0.2em] text-gold">
            Baked daily, before sunrise
          </span>
          <h1 className="mt-4 font-display text-4xl font-semibold leading-tight text-espresso sm:text-5xl">
            Bread that still remembers the fire it came from.
          </h1>
          <p className="mt-5 max-w-md text-base leading-relaxed text-espresso/70">
            Naturally leavened, hand-shaped, and pulled from a wood-fired
            oven every morning. No shortcuts, no preservatives — just flour,
            water, salt, and time.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              to="/products"
              className="rounded-full bg-crust px-6 py-3 text-sm font-semibold text-cream transition-colors hover:bg-espresso"
            >
              Shop the bakery
            </Link>
            <Link
              to="/about"
              className="rounded-full border border-espresso/20 px-6 py-3 text-sm font-semibold text-espresso transition-colors hover:border-crust hover:text-crust"
            >
              Our story
            </Link>
          </div>
        </div>

        <OvenGame />
      </section>

      {/* Photo banner */}
      <section className="mx-auto max-w-6xl px-6">
        <div
          className="relative flex h-64 items-end overflow-hidden rounded-3xl bg-cover bg-center sm:h-80"
          style={{ backgroundImage: `url(${heroPhoto})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-t from-espresso/80 via-espresso/10 to-transparent" />
          <p className="relative z-10 p-6 font-display text-xl font-semibold text-cream sm:p-8 sm:text-2xl">
            Fresh from the shelf, every morning.
          </p>
        </div>
      </section>

      {/* Most Sale */}
      <section className="bg-wheat/30 py-16">
        <div className="mx-auto max-w-6xl px-6">
          <div className="mb-10 flex items-end justify-between">
            <div>
              <span className="font-display text-sm font-semibold uppercase tracking-[0.2em] text-gold">
                Most Sale
              </span>
              <h2 className="mt-2 font-display text-3xl font-semibold text-espresso">
                What sells out first
              </h2>
            </div>
            <Link
              to="/products"
              className="hidden text-sm font-semibold text-crust hover:text-espresso sm:block"
            >
              View all products →
            </Link>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {bestSellers.slice(0, 4).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
