function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-[#a8803c]/15 bg-grid-pattern py-20 lg:py-32">
      {/* Background glow accents */}
      <div className="absolute top-1/4 left-1/4 -z-10 h-96 w-96 rounded-full bg-[#a8803c]/4 blur-[120px]" />
      <div className="absolute right-1/4 bottom-1/4 -z-10 h-[400px] w-[400px] rounded-full bg-[#86642d]/4 blur-[150px]" />

      <div className="mx-auto max-w-5xl px-5 md:px-8 text-center flex flex-col items-center">
        {/* Text Area */}
        <div className="flex flex-col items-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#a8803c]/20 bg-[#a8803c]/5 px-3.5 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-[#a8803c]">
            <span className="relative flex h-1.5 w-1.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#a8803c] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-[#a8803c]"></span>
            </span>
            Premium Assistive Wearable
          </div>
          <h1 className="font-serif-luxury text-4xl font-light leading-[1.15] tracking-normal text-[var(--text-primary)] sm:text-5xl lg:text-6.5xl max-w-3xl">
            Unlocking Emotions.<br/>
            <span className="font-normal italic bg-gradient-to-r from-[#a8803c] to-[#86642d] bg-clip-text text-transparent">
              Enabling Connections.
            </span>
          </h1>
          <p className="mt-6 text-sm leading-8 text-[var(--text-secondary)] sm:text-base font-light max-w-2xl">
            THERAISON combines Real-Time Computer Vision and Generative AI on lightweight smart glasses to translate facial expressions, body language, and voice tones into supportive, real-time social cues for people on the autism spectrum.
          </p>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row justify-center w-full sm:w-auto">
            <a
              href="#simulator"
              className="inline-flex min-h-12 items-center justify-center rounded-full bg-gradient-to-r from-[#86642d] to-[#a8803c] px-8 text-xs font-bold uppercase tracking-widest text-[#faf9f6] transition-all duration-300 hover:scale-[1.03] shadow-[0_0_20px_rgba(168,128,60,0.15)] hover:shadow-[0_0_25px_rgba(168,128,60,0.3)] cursor-pointer"
            >
              Launch AR Simulator
            </a>
            <a
              href="#showcase"
              className="inline-flex min-h-12 items-center justify-center rounded-full border border-[#a8803c]/30 hover:border-[#a8803c] bg-transparent px-8 text-xs font-bold uppercase tracking-widest text-[#a8803c] transition-all duration-300 hover:bg-[#a8803c]/5 cursor-pointer"
            >
              Discover the Design
            </a>
          </div>

          {/* Quick Metrics */}
          <div className="mt-16 grid grid-cols-3 gap-8 sm:gap-16 border-t border-b border-[#a8803c]/15 py-8 text-center w-full max-w-3xl">
            <div>
              <p className="font-serif-luxury text-3xl sm:text-4xl font-light text-[var(--text-primary)]">&lt; 100ms</p>
              <p className="text-[9px] text-[var(--text-secondary)] font-semibold uppercase tracking-[0.2em] mt-1">AI Latency</p>
            </div>
            <div>
              <p className="font-serif-luxury text-3xl sm:text-4xl font-light text-[#a8803c]">94.2%</p>
              <p className="text-[9px] text-[var(--text-secondary)] font-semibold uppercase tracking-[0.2em] mt-1">Accuracy</p>
            </div>
            <div>
              <p className="font-serif-luxury text-3xl sm:text-4xl font-light text-[var(--text-primary)]">3 Levels</p>
              <p className="text-[9px] text-[var(--text-secondary)] font-semibold uppercase tracking-[0.2em] mt-1">Custom HUD</p>
            </div>
          </div>
          
          {/* Scroll prompt to Showcase */}
          <div className="mt-12">
            <a 
              href="#showcase" 
              className="group inline-flex flex-col items-center gap-2 text-[10px] font-bold text-[#a8803c] uppercase tracking-widest transition-all duration-300 hover:text-[#86642d]"
            >
              <span>Explore Smart Design</span>
              <svg className="h-4 w-4 animate-bounce mt-1 text-[#a8803c] group-hover:text-[#86642d]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero

