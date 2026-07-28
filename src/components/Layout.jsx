import { NavLink, Outlet } from 'react-router-dom'
import { useState } from 'react'
import { useCart } from '../context/CartContext.jsx'
import ScrollToTop from './ScrollToTop.jsx'

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/products', label: 'Products' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
]

function HouseMark() {
  return (
    <svg
      width="24"
      height="30"
      viewBox="0 -6 24 30"
      fill="none"
      className="shrink-0 overflow-visible"
      aria-hidden="true"
    >
      {/* cottage silhouette: roof + walls */}
      <path
        d="M4 20V11L12 4L20 11V20H4Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      {/* door */}
      <path
        d="M10 20V15H14V20"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      {/* window */}
      <rect
        x="6.4"
        y="13"
        width="2.8"
        height="2.8"
        rx="0.3"
        stroke="currentColor"
        strokeWidth="1.2"
        opacity="0.85"
      />
      {/* chimney */}
      <rect
        x="15"
        y="3.2"
        width="2.1"
        height="5"
        rx="0.2"
        stroke="currentColor"
        strokeWidth="1.3"
      />
      {/* rising smoke: starts as a thin defined wisp near the chimney,
          then dissipates into bigger, fainter puffs the higher it goes */}
      <path
        d="M16 3.2c-1.1-1 .9-1.8 0-2.8"
        stroke="currentColor"
        strokeWidth="0.9"
        strokeLinecap="round"
        opacity="0.6"
        fill="none"
      />
      <circle cx="15.2" cy="-1.6" r="1.15" fill="currentColor" opacity="0.32" />
      <circle cx="17" cy="-3.9" r="1.7" fill="currentColor" opacity="0.2" />
      <circle cx="15.3" cy="-6.6" r="2.4" fill="currentColor" opacity="0.11" />
    </svg>
  )
}

function Navbar() {
  const { totalItems } = useCart()
  const [open, setOpen] = useState(false)

  const linkClasses = ({ isActive }) =>
    `text-sm tracking-wide transition-colors ${
      isActive ? 'text-butter' : 'text-cream/80 hover:text-butter'
    }`

  return (
    <header className="sticky top-0 z-40 bg-espresso text-cream">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <NavLink
          to="/"
          className="flex items-center gap-2 font-display text-xl font-semibold tracking-tight text-cream"
          onClick={() => setOpen(false)}
        >
          <HouseMark />
          Maison de Mie
        </NavLink>

        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <NavLink key={link.to} to={link.to} className={linkClasses} end={link.to === '/'}>
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <NavLink
            to="/cart"
            className="relative flex items-center gap-2 rounded-full border border-cream/25 px-4 py-2 text-sm text-cream transition-colors hover:border-butter hover:text-butter"
          >
            Cart
            {totalItems > 0 && (
              <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-gold px-1 text-xs font-semibold text-espresso">
                {totalItems}
              </span>
            )}
          </NavLink>

          <button
            type="button"
            className="text-cream md:hidden"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              {open ? (
                <path
                  d="M6 6l12 12M18 6L6 18"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              ) : (
                <path
                  d="M4 7h16M4 12h16M4 17h16"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              )}
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <nav className="flex flex-col gap-1 border-t border-cream/10 bg-espresso px-6 py-4 md:hidden">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={linkClasses}
              end={link.to === '/'}
              onClick={() => setOpen(false)}
            >
              <span className="block py-2">{link.label}</span>
            </NavLink>
          ))}
        </nav>
      )}
    </header>
  )
}

function Footer() {
  return (
    <footer className="bg-espresso text-cream/80">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-12 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-2 font-display text-lg font-semibold text-cream">
            <HouseMark />
            Maison de Mie
          </div>
          <p className="mt-3 max-w-xs text-sm leading-relaxed">
            Bread baked before sunrise, sold until it runs out — usually by
            noon.
          </p>
        </div>

        <div>
          <h3 className="font-display text-sm font-semibold uppercase tracking-widest text-butter">
            Visit
          </h3>
          <ul className="mt-3 space-y-2 text-sm">
            <li>14 Rue du Four, Giza</li>
            <li>Tue–Sun, 7:00 – 14:00</li>
            <li>Closed Mondays</li>
          </ul>
        </div>

        <div>
          <h3 className="font-display text-sm font-semibold uppercase tracking-widest text-butter">
            Get in touch
          </h3>
          <ul className="mt-3 space-y-2 text-sm">
            <li>hello@maisondemie.example</li>
            <li>+20 10 000 0000</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-cream/10 px-6 py-4 text-center text-xs text-cream/60">
        © {new Date().getFullYear()} Maison de Mie. All bread made by hand.
      </div>
    </footer>
  )
}

export default function Layout() {
  return (
    <div className="flex min-h-screen flex-col bg-cream">
      <ScrollToTop />
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
