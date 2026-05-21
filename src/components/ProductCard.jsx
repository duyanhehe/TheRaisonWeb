function ProductCard({ product }) {
  return (
    <article className="overflow-hidden rounded-lg border border-stone-200 bg-white">
      <div className="relative flex aspect-[4/3] items-center justify-center bg-[#f2efe8] p-6">
        <span className="absolute left-4 top-4 rounded-full bg-white px-3 py-1 text-xs font-semibold text-stone-700">
          {product.badge}
        </span>
        <div className="relative h-24 w-48">
          <div className="absolute left-2 top-8 h-14 w-20 rounded-full border-[10px] border-stone-950 bg-transparent" />
          <div className="absolute right-2 top-8 h-14 w-20 rounded-full border-[10px] border-stone-950 bg-transparent" />
          <div className="absolute left-[84px] top-14 h-3 w-20 rounded-full bg-stone-950" />
          <div className="absolute -left-1 top-12 h-3 w-10 -rotate-12 rounded-full bg-stone-950" />
          <div className="absolute -right-1 top-12 h-3 w-10 rotate-12 rounded-full bg-stone-950" />
        </div>
      </div>
      <div className="p-5">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-sm font-medium text-stone-500">{product.category}</p>
            <h3 className="mt-1 text-xl font-semibold text-stone-950">{product.name}</h3>
          </div>
          <p className="font-semibold text-stone-950">{product.price}</p>
        </div>
        <div className="mt-5 space-y-2 text-sm text-stone-600">
          <p className="flex items-center gap-2">
            <span className={`h-3 w-3 rounded-full ${product.swatch}`} />
            {product.color}
          </p>
          <p>{product.fit}</p>
          <p>{product.lens}</p>
        </div>
      </div>
    </article>
  )
}

export default ProductCard
