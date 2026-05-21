const navItems = [
  { label: 'Collections', href: '#collections' },
  { label: 'Products', href: '#products' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
]

function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-stone-200 bg-[#faf9f6]/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-8">
        <a href="#" className="text-lg font-semibold tracking-normal text-stone-950">
          TheRaison
        </a>
        <nav className="hidden items-center gap-7 text-sm font-medium text-stone-600 md:flex">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} className="transition hover:text-stone-950">
              {item.label}
            </a>
          ))}
        </nav>
        <a
          href="#products"
          className="inline-flex min-h-10 items-center justify-center rounded-md bg-stone-950 px-4 text-sm font-semibold text-white transition hover:bg-stone-800"
        >
          Shop frames
        </a>
      </div>
    </header>
  )
}

export default Header
