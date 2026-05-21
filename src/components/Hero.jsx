import heroImg from '../assets/hero.png'

function Hero() {
  return (
    <section className="border-b border-stone-200">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-12 md:grid-cols-[1.05fr_0.95fr] md:px-8 md:py-16 lg:min-h-[680px] lg:items-center">
        <div className="max-w-2xl">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.22em] text-stone-500">
            Premium optical studio
          </p>
          <h1 className="max-w-4xl text-5xl font-semibold leading-[1.02] tracking-normal text-stone-950 md:text-7xl">
            Modern glasses for clear daily style.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-stone-600">
            Discover refined optical frames and sunglasses shaped for comfort, prescription
            accuracy, and confident everyday wear.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a
              href="#products"
              className="inline-flex min-h-12 items-center justify-center rounded-md bg-stone-950 px-6 font-semibold text-white transition hover:bg-stone-800"
            >
              Explore collection
            </a>
            <a
              href="#about"
              className="inline-flex min-h-12 items-center justify-center rounded-md border border-stone-300 px-6 font-semibold text-stone-950 transition hover:border-stone-950"
            >
              Our fit promise
            </a>
          </div>
        </div>

        <div className="relative overflow-hidden rounded-lg border border-stone-200 bg-white">
          <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-amber-100 to-transparent" />
          <div className="relative flex aspect-[4/3] items-center justify-center p-8">
            <img
              src={heroImg}
              alt="Premium glasses presentation"
              className="h-full max-h-[420px] w-full object-contain"
            />
          </div>
          <div className="grid grid-cols-3 border-t border-stone-200 bg-stone-950 text-white">
            {['UV 400', 'Prescription', 'Free fitting'].map((item) => (
              <div key={item} className="px-4 py-4 text-center text-sm font-medium">
                {item}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
