function Newsletter() {
  return (
    <section id="contact" className="bg-white py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="grid gap-8 rounded-lg border border-stone-200 bg-[#faf9f6] p-6 md:grid-cols-[1fr_1.1fr] md:p-10">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-stone-500">
              Private preview
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-normal text-stone-950 md:text-4xl">
              Get new frame drops and fitting notes.
            </h2>
          </div>
          <form className="flex flex-col gap-3 self-end sm:flex-row">
            <label className="sr-only" htmlFor="email">
              Email address
            </label>
            <input
              id="email"
              type="email"
              placeholder="Email address"
              className="min-h-12 flex-1 rounded-md border border-stone-300 bg-white px-4 text-stone-950 outline-none transition placeholder:text-stone-400 focus:border-stone-950"
            />
            <button
              type="submit"
              className="min-h-12 rounded-md bg-stone-950 px-6 font-semibold text-white transition hover:bg-stone-800"
            >
              Notify me
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}

export default Newsletter
