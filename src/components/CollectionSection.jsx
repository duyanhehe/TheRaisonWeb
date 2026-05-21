function CollectionSection({ collections }) {
  return (
    <section id="collections" className="border-b border-stone-200 bg-white py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-stone-500">
              Collections
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-normal text-stone-950 md:text-5xl">
              Built around how you wear them.
            </h2>
          </div>
          <p className="max-w-md text-base leading-7 text-stone-600">
            Choose from optical frames, sun lenses, and fine metal styles ready for daily
            appointments, commutes, and weekends.
          </p>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {collections.map((collection) => (
            <a
              key={collection.title}
              href={collection.href}
              className="group rounded-lg border border-stone-200 bg-[#faf9f6] p-6 transition hover:border-stone-400"
            >
              <div className="mb-10 h-24 rounded-md bg-[linear-gradient(135deg,#f5e7c8,#ffffff_50%,#d8e4df)]" />
              <h3 className="text-xl font-semibold text-stone-950">{collection.title}</h3>
              <p className="mt-3 leading-7 text-stone-600">{collection.description}</p>
              <span className="mt-6 inline-flex font-semibold text-stone-950">
                View styles
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}

export default CollectionSection
