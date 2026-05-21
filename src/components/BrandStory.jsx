function BrandStory() {
  return (
    <section id="about" className="border-b border-stone-200 bg-stone-950 py-16 text-white md:py-20">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 md:grid-cols-[0.85fr_1.15fr] md:px-8">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-stone-400">
            Fit first
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-normal md:text-5xl">
            Designed for faces, not shelves.
          </h2>
        </div>
        <div className="grid gap-5 sm:grid-cols-3">
          {[
            ['Measured comfort', 'Frame widths, bridge shapes, and temple pressure are considered before each style reaches the collection.'],
            ['Clear materials', 'Acetate, stainless steel, and lens options are selected for durability and easy everyday care.'],
            ['Vercel ready', 'The storefront is static, fast to deploy, and ready for future catalog or checkout integrations.'],
          ].map(([title, text]) => (
            <div key={title} className="border-l border-stone-700 pl-5">
              <h3 className="font-semibold">{title}</h3>
              <p className="mt-3 leading-7 text-stone-300">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default BrandStory
