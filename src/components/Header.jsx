const navItems = [
  { label: 'Showcase', href: '#showcase' },
  { label: 'Demo Simulator', href: '#simulator' },
  { label: 'Technology', href: '#technology' },
  { label: 'Specifications', href: '#specs' },
  { label: 'Impact', href: '#impact' },
]

function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-[#a8803c]/15 bg-[#faf9f6]/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4.5 md:px-8">
        <a href="#" className="flex items-center gap-2 text-2xl font-serif-luxury tracking-[0.2em] text-[var(--text-primary)] hover:opacity-90 transition">
          THERAISON
        </a>
        <nav className="hidden items-center gap-8 text-xs font-semibold uppercase tracking-widest text-[var(--text-secondary)] md:flex">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} className="transition duration-300 hover:text-[#a8803c]">
              {item.label}
            </a>
          ))}
        </nav>
        <a
          href="#simulator"
          className="inline-flex min-h-10 items-center justify-center rounded-full bg-gradient-to-r from-[#86642d] to-[#a8803c] px-6 text-[10px] font-bold uppercase tracking-widest text-[#faf9f6] transition-all duration-300 hover:scale-[1.03] shadow-[0_0_20px_rgba(168,128,60,0.15)] hover:shadow-[0_0_25px_rgba(168,128,60,0.3)] cursor-pointer"
        >
          Try Live Demo
        </a>
      </div>
    </header>
  )
}

export default Header

