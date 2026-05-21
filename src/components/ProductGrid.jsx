import ProductCard from './ProductCard'

function ProductGrid({ products }) {
  return (
    <section id="products" className="border-b border-stone-200 py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-stone-500">
              Featured frames
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-normal text-stone-950 md:text-5xl">
              Signature glasses, ready to browse.
            </h2>
          </div>
          <a
            href="#contact"
            className="inline-flex min-h-11 items-center justify-center rounded-md border border-stone-300 px-5 font-semibold text-stone-950 transition hover:border-stone-950 md:self-auto"
          >
            Book a fitting
          </a>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default ProductGrid
