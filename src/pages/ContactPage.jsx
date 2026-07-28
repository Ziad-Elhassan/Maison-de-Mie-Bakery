import { useState } from 'react'

const initialForm = { name: '', email: '', message: '' }

export default function ContactPage() {
  const [form, setForm] = useState(initialForm)
  const [submitted, setSubmitted] = useState(false)

  function handleChange(event) {
    const { name, value } = event.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  function handleSubmit(event) {
    event.preventDefault()
    setSubmitted(true)
    setForm(initialForm)
  }

  return (
    <div className="mx-auto max-w-6xl px-6 py-16">
      <span className="font-display text-sm font-semibold uppercase tracking-[0.2em] text-gold">
        Get in touch
      </span>
      <h1 className="mt-2 font-display text-4xl font-semibold text-espresso">
        Questions, orders, or just say hello
      </h1>

      <div className="mt-10 grid gap-12 md:grid-cols-2">
        <div>
          <h2 className="font-display text-lg font-semibold text-espresso">
            Visit the bakery
          </h2>
          <dl className="mt-4 space-y-3 text-sm text-espresso/70">
            <div className="flex gap-2">
              <dt className="font-semibold text-espresso">Address —</dt>
              <dd>14 Rue du Four, Giza</dd>
            </div>
            <div className="flex gap-2">
              <dt className="font-semibold text-espresso">Hours —</dt>
              <dd>Tue–Sun, 7:00 – 14:00 (closed Mondays)</dd>
            </div>
            <div className="flex gap-2">
              <dt className="font-semibold text-espresso">Phone —</dt>
              <dd>+20 10 000 0000</dd>
            </div>
            <div className="flex gap-2">
              <dt className="font-semibold text-espresso">Email —</dt>
              <dd>hello@maisondemie.example</dd>
            </div>
          </dl>

          <p className="mt-6 text-sm text-espresso/60">
            Custom cakes and wholesale orders need at least 48 hours' notice —
            call ahead so the oven can plan for it.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label htmlFor="name" className="block text-sm font-semibold text-espresso">
              Name
            </label>
            <input
              id="name"
              name="name"
              type="text"
              required
              value={form.name}
              onChange={handleChange}
              className="mt-1 w-full rounded-lg border border-espresso/20 bg-white/70 px-4 py-2.5 text-espresso outline-none focus:border-gold"
              placeholder="Your name"
            />
          </div>

          <div>
            <label htmlFor="email" className="block text-sm font-semibold text-espresso">
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              value={form.email}
              onChange={handleChange}
              className="mt-1 w-full rounded-lg border border-espresso/20 bg-white/70 px-4 py-2.5 text-espresso outline-none focus:border-gold"
              placeholder="you@example.com"
            />
          </div>

          <div>
            <label htmlFor="message" className="block text-sm font-semibold text-espresso">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              rows={5}
              required
              value={form.message}
              onChange={handleChange}
              className="mt-1 w-full resize-none rounded-lg border border-espresso/20 bg-white/70 px-4 py-2.5 text-espresso outline-none focus:border-gold"
              placeholder="How can we help?"
            />
          </div>

          <button
            type="submit"
            className="rounded-full bg-crust px-6 py-3 text-sm font-semibold text-cream transition-colors hover:bg-espresso"
          >
            Send message
          </button>

          {submitted && (
            <p role="status" className="text-sm font-medium text-crust">
              Thanks — your message is on its way to the bakery.
            </p>
          )}
        </form>
      </div>
    </div>
  )
}
