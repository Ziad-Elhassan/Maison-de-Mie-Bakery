const values = [
  {
    title: 'Long fermentation',
    body: 'Every dough rests for at least a day. Time does the work that yeast alone cannot — flavor, structure, and a crust that shatters.',
  },
  {
    title: 'Whole ingredients',
    body: 'Stone-ground flour, filtered water, sea salt. Nothing enters the mixer that we would not want to eat ourselves.',
  },
  {
    title: 'Baked in small batches',
    body: 'We bake what the oven can hold and no more. When it is gone for the day, it is gone.',
  },
]

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl px-6 py-16">
      <span className="font-display text-sm font-semibold uppercase tracking-[0.2em] text-gold">
        Our story
      </span>
      <h1 className="mt-2 font-display text-4xl font-semibold text-espresso">
        A bakery built around one oven
      </h1>

      <div className="mt-8 space-y-5 text-espresso/80 leading-relaxed">
        <p>
          Maison de Mie started as a single wood-fired oven in a rented
          kitchen, opened three mornings a week to whoever showed up early
          enough. That oven is still the heart of the bakery — everything we
          make is shaped around what it can do well: a hot, honest bake with
          real crust and real crumb.
        </p>
        <p>
          We are not trying to be everything to everyone. We bake bread the
          way it was baked before bread became a category on a shelf —
          slowly, by hand, in small enough batches that someone is always
          watching the oven.
        </p>
      </div>

      <div className="mt-14 grid gap-6 sm:grid-cols-3">
        {values.map((value) => (
          <div
            key={value.title}
            className="rounded-2xl bg-wheat/40 p-6 ring-1 ring-espresso/5"
          >
            <h2 className="font-display text-lg font-semibold text-espresso">
              {value.title}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-espresso/70">
              {value.body}
            </p>
          </div>
        ))}
      </div>

      <blockquote className="mt-14 border-l-4 border-gold pl-6 font-display text-xl italic text-espresso/80">
        “Good bread doesn't need to be explained. It just needs to be given
        enough time.”
        <footer className="mt-2 text-sm not-italic text-espresso/50">
          — Head baker, Maison de Mie
        </footer>
      </blockquote>
    </div>
  )
}
