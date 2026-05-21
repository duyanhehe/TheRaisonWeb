function Impact() {
  const impacts = [
    {
      title: 'Enhanced Inclusion',
      desc: 'Empowers vulnerable individuals to feel confident in public interactions, participate in job interviews, present at meetings, and form genuine friendships.',
      color: 'border-[#a8803c]/30 text-[#a8803c] bg-[#a8803c]/5',
      icon: (
        <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
        </svg>
      )
    },
    {
      title: 'Reduced Pressure on Caregivers',
      desc: 'Families and doctors can better understand their loved ones\' emotional patterns and progress through AI-generated daily communication reports and analytics.',
      color: 'border-[#86642d]/30 text-[#86642d] bg-[#86642d]/5',
      icon: (
        <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
        </svg>
      )
    },
    {
      title: 'Broad Accessibility',
      desc: 'The technology customizable profiles can extend support to elderly people experiencing cognitive decline or language learners seeking local cultural cues.',
      color: 'border-[#70685c]/30 text-[#70685c] bg-[#70685c]/5',
      icon: (
        <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
        </svg>
      )
    }
  ]

  return (
    <section id="impact" className="relative border-b border-[#a8803c]/15 bg-[var(--bg-primary)] py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-[#a8803c]">
            Community Impact
          </span>
          <h2 className="mt-4 font-serif-luxury text-3xl font-light tracking-normal text-[var(--text-primary)] sm:text-4xl">
            Empowering Connections in the Real World
          </h2>
          <p className="mt-4 text-[var(--text-secondary)] font-light text-sm">
            More than just smart eyewear, THERAISON is a bridge towards deeper understanding, empathy, and social confidence.
          </p>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {impacts.map((imp, idx) => (
            <div key={idx} className="glass-panel flex flex-col items-start rounded-2xl bg-[#faf9f6]/40 p-6 border border-[#a8803c]/15 text-left shadow-sm">
              <div className={`mb-5 flex h-11 w-11 items-center justify-center rounded-xl border ${imp.color}`}>
                {imp.icon}
              </div>
              <h3 className="font-serif-luxury text-lg font-normal text-[var(--text-primary)]">
                {imp.title}
              </h3>
              <p className="mt-3.5 text-xs leading-6 text-[var(--text-secondary)] font-light">
                {imp.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Large visual callout */}
        <div className="glass-panel mt-16 rounded-3xl bg-gradient-to-r from-[#faf9f6]/60 to-[#f3f0e8]/30 p-8 md:p-12 border border-[#a8803c]/15 text-left shadow-sm">
          <div className="grid gap-8 md:grid-cols-2 items-center">
            <div>
              <span className="font-mono text-xs font-bold text-[#a8803c] uppercase tracking-wider">High Market Demand</span>
              <h3 className="mt-3 font-serif-luxury text-2xl font-light text-[var(--text-primary)] sm:text-3xl">Backed by Social & Clinical Support</h3>
              <p className="mt-4 text-sm leading-6 text-[var(--text-secondary)] font-light">
                With a 1 in 36 autism diagnosis rate worldwide, families and clinical experts are actively looking for non-invasive, assistive wearables. THERAISON is designed in collaboration with behavioral therapists to ensure positive psychological safety.
              </p>
              <div className="mt-6 flex items-center gap-4">
                <span className="font-serif-luxury text-4xl font-light text-[var(--text-primary)]">1/36</span>
                <span className="text-[10px] text-[var(--text-secondary)] font-mono uppercase tracking-wider leading-relaxed">Autism Diagnosis<br/>Rate (CDC Stat)</span>
              </div>
            </div>
            <div className="flex justify-center">
              {/* Graphic reflecting therapeutic communication */}
              <svg viewBox="0 0 200 150" className="max-w-[280px] w-full text-slate-500">
                <circle cx="65" cy="75" r="30" fill="none" stroke="rgba(168, 128, 60, 0.4)" strokeWidth="1.5" strokeDasharray="3 3" />
                <circle cx="135" cy="75" r="30" fill="none" stroke="rgba(134, 100, 45, 0.4)" strokeWidth="1.5" strokeDasharray="3 3" />
                <path d="M95 75 A 15 15 0 0 1 105 75" stroke="#a8803c" strokeWidth="1.5" strokeLinecap="round" className="animate-pulse" />
                <circle cx="65" cy="75" r="3" fill="#a8803c" />
                <circle cx="135" cy="75" r="3" fill="#86642d" />
                
                {/* Bridge curve */}
                <path d="M 65,75 Q 100,20 135,75" fill="none" stroke="rgba(168, 128, 60, 0.15)" strokeWidth="1.5" />
                <circle cx="100" cy="47.5" r="4.5" fill="#a8803c" />
                
                <text x="65" y="125" fill="#6e6456" fontSize="8" textAnchor="middle" fontFamily="monospace" letterSpacing="0.05em">WEARER POV</text>
                <text x="135" y="125" fill="#6e6456" fontSize="8" textAnchor="middle" fontFamily="monospace" letterSpacing="0.05em">PARTNER</text>
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Impact
