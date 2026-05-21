import { useState } from 'react'

function Newsletter() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!email) return
    setSubmitted(true)
    setEmail('')
  }

  return (
    <section id="contact" className="relative border-b border-[#a8803c]/15 bg-[var(--bg-primary)] py-20">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="glass-panel-heavy relative overflow-hidden rounded-3xl bg-[#faf9f6]/95 p-8 md:p-14 border border-[#a8803c]/20 text-left shadow-2xl">
          {/* Subtle gold radial glow behind form */}
          <div className="absolute -right-32 -bottom-32 -z-10 h-80 w-80 rounded-full bg-[#a8803c]/4 blur-[120px]" />
          
          <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
            <div>
              <span className="font-mono text-xs font-semibold uppercase tracking-widest text-[#a8803c]">
                Private Preview Program
              </span>
              <h2 className="mt-3 font-serif-luxury text-3xl font-light text-[var(--text-primary)] md:text-4xl">
                Request Private Preview Access
              </h2>
              <p className="mt-4 max-w-lg text-sm leading-6 text-[var(--text-secondary)] font-light">
                We are currently reviewing applications for clinical trials and early developer access. Sign up to receive news updates, trial guidelines, and release schedule notes.
              </p>
            </div>
            
            <div className="flex flex-col">
              {submitted ? (
                <div className="rounded-2xl border border-emerald-600/20 bg-emerald-50/50 p-6 text-left shadow-sm">
                  <div className="flex items-center gap-3 text-emerald-700">
                    <svg className="h-6 w-6 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span className="font-bold text-sm">Application Received!</span>
                  </div>
                  <p className="mt-2 text-xs text-[var(--text-secondary)] font-mono leading-relaxed">
                    Thank you. We will contact you at your email address as soon as trial frames become available in your region.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-3 sm:flex-row">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email address"
                    className="min-h-12 flex-1 rounded-full border border-[#a8803c]/25 bg-[#f3f0e8] px-5 text-sm text-[var(--text-primary)] outline-none transition placeholder:text-[#6e6456]/60 focus:border-[#a8803c] focus:ring-1 focus:ring-[#a8803c] font-light"
                  />
                  <button
                    type="submit"
                    className="inline-flex min-h-12 items-center justify-center rounded-full bg-gradient-to-r from-[#86642d] to-[#a8803c] px-8 text-xs font-bold uppercase tracking-widest text-[#faf9f6] transition-all duration-300 hover:scale-[1.03] shadow-[0_0_20px_rgba(168,128,60,0.15)] cursor-pointer"
                  >
                    Submit Request
                  </button>
                </form>
              )}
              <p className="mt-3 text-[10px] text-[var(--text-secondary)] font-mono">
                * Privacy assured. Your email is processed securely and is never shared.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Newsletter

