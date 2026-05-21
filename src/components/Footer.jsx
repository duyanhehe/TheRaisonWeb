function Footer() {
  return (
    <footer className="border-t border-[#a8803c]/15 bg-[var(--bg-secondary)] py-12">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 text-sm text-[var(--text-secondary)] md:flex-row md:items-center md:justify-between md:px-8">
        <div className="flex items-center gap-2">
          <span className="inline-block h-2 w-2 rounded-full bg-[#a8803c] shadow-[0_0_8px_rgba(168,128,60,0.4)]"></span>
          <p className="font-serif-luxury text-sm tracking-[0.2em] text-[var(--text-primary)]">THERAISON</p>
        </div>
        <p className="text-xs font-light">
          &copy; {new Date().getFullYear()} THERAISON. Premium assistive technology for social connections. All rights reserved.
        </p>
      </div>
    </footer>
  )
}

export default Footer

