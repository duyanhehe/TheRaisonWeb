function Features() {
  return (
    <section id="technology" className="relative border-b border-[#a8803c]/15 bg-[var(--bg-primary)] py-20 lg:py-28">
      {/* Light glow behind section */}
      <div className="absolute top-1/2 left-1/2 -z-10 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#a8803c]/3 blur-[120px]" />

      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-[#a8803c]">
            Advanced AI Subsystems
          </span>
          <h2 className="mt-4 font-serif-luxury text-3xl font-light tracking-normal text-[var(--text-primary)] sm:text-4xl">
            A Smart Social Assistant Powered by Deep Learning
          </h2>
          <p className="mt-4 text-[var(--text-secondary)] font-light text-sm">
            Three cutting-edge artificial intelligence systems coordinate within milliseconds on our secure Edge chips to provide subtle, real-time social translations.
          </p>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {/* Card 1: Computer Vision */}
          <div className="group glass-panel relative flex flex-col justify-between rounded-3xl bg-[#faf9f6]/40 p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-[#a8803c]/40">
            <div>
              <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-[#86642d]/10 to-[#a8803c]/10 border border-[#a8803c]/30 text-[#a8803c] shadow-[0_0_15px_rgba(168,128,60,0.1)]">
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
              </div>
              <h3 className="font-serif-luxury text-xl font-normal text-[var(--text-primary)] group-hover:text-[#a8803c] transition-colors duration-200">
                Computer Vision
              </h3>
              <p className="mt-3 text-sm leading-6 text-[var(--text-secondary)] font-light">
                Scans and maps 68 face landmark points at 60 frames per second. Tracks micro-expressions (eyebrow narrowing, lips twitching) on a local neural network with zero data leaving the device.
              </p>
            </div>
            
            {/* Interactive SVG Mesh Simulation */}
            <div className="mt-6 flex h-32 items-center justify-center rounded-2xl bg-[#faf8f4] p-4 border border-[#a8803c]/15 overflow-hidden">
              <svg viewBox="0 0 120 80" className="h-full opacity-70 group-hover:opacity-95 transition-opacity duration-300">
                {/* Face Mesh Outline */}
                <path d="M60 15 Q40 18 35 35 Q30 55 45 70 Q60 75 60 75 Q60 75 75 70 Q90 55 85 35 Q80 18 60 15 Z" stroke="#a8803c" strokeWidth="0.8" fill="none" strokeDasharray="2 2" />
                {/* Eyes */}
                <circle cx="48" cy="38" r="4" stroke="#a8803c" strokeWidth="0.8" fill="none" />
                <circle cx="72" cy="38" r="4" stroke="#a8803c" strokeWidth="0.8" fill="none" />
                {/* Mouth grid */}
                <path d="M48 55 Q60 62 72 55 Q60 52 48 55 Z" stroke="#a8803c" strokeWidth="0.8" fill="none" />
                {/* Node Interconnections */}
                <line x1="60" y1="15" x2="48" y2="38" stroke="#a8803c" strokeWidth="0.5" strokeOpacity="0.4" />
                <line x1="60" y1="15" x2="72" y2="38" stroke="#a8803c" strokeWidth="0.5" strokeOpacity="0.4" />
                <line x1="48" y1="38" x2="48" y2="55" stroke="#a8803c" strokeWidth="0.5" strokeOpacity="0.4" />
                <line x1="72" y1="38" x2="72" y2="55" stroke="#a8803c" strokeWidth="0.5" strokeOpacity="0.4" />
                <line x1="60" y1="75" x2="48" y2="55" stroke="#a8803c" strokeWidth="0.5" strokeOpacity="0.4" />
                <line x1="60" y1="75" x2="72" y2="55" stroke="#a8803c" strokeWidth="0.5" strokeOpacity="0.4" />
                {/* Pulsing points */}
                <circle cx="60" cy="15" r="2.5" fill="#a8803c" className="animate-ping" />
                <circle cx="60" cy="15" r="1.5" fill="#a8803c" />
                <circle cx="35" cy="35" r="1.5" fill="#a8803c" />
                <circle cx="85" cy="35" r="1.5" fill="#a8803c" />
              </svg>
            </div>
          </div>

          {/* Card 2: Generative AI */}
          <div className="group glass-panel relative flex flex-col justify-between rounded-3xl bg-[#faf9f6]/40 p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-[#a8803c]/40">
            <div>
              <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-[#86642d]/10 to-[#a8803c]/10 border border-[#a8803c]/30 text-[#a8803c] shadow-[0_0_15px_rgba(168,128,60,0.1)]">
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              </div>
              <h3 className="font-serif-luxury text-xl font-normal text-[var(--text-primary)] group-hover:text-[#a8803c] transition-colors duration-200">
                Generative AI
              </h3>
              <p className="mt-3 text-sm leading-6 text-[var(--text-secondary)] font-light">
                Serves as a real-time &ldquo;social interpreter&rdquo;. Powered by Gemini and GPT architecture running dynamically, suggesting dialog responses based on conversational etiquette, social context, and custom comfort filters.
              </p>
            </div>

            {/* Interactive SVG Prompt/Response Simulation */}
            <div className="mt-6 flex h-32 items-center justify-center rounded-2xl bg-[#faf8f4] p-4 border border-[#a8803c]/15 overflow-hidden">
              <div className="flex w-full flex-col gap-2 font-mono text-[9px] text-[var(--text-secondary)]">
                <div className="flex items-center gap-1.5 rounded-full bg-[#faf9f6] px-3 py-1 border border-[#a8803c]/10 shadow-sm">
                  <span className="text-[#a8803c] font-bold">IN:</span>
                  <span className="truncate text-[var(--text-primary)]">Furrowed brows + Fast tone</span>
                </div>
                <div className="flex items-center gap-1.5 rounded-full bg-[#a8803c]/5 px-3 py-1 border border-[#a8803c]/25 text-[var(--text-primary)] shadow-sm">
                  <span className="text-[#86642d] font-bold">OUT:</span>
                  <span className="truncate font-medium">&ldquo;Let me summarize...&rdquo;</span>
                </div>
                <div className="text-[8px] text-[var(--text-secondary)]/80 text-center animate-pulse">
                  Latency: 72ms | Model: EdgeLLM-V3
                </div>
              </div>
            </div>
          </div>

          {/* Card 3: Sentiment Analysis */}
          <div className="group glass-panel relative flex flex-col justify-between rounded-3xl bg-[#faf9f6]/40 p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-[#a8803c]/40">
            <div>
              <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-[#86642d]/10 to-[#a8803c]/10 border border-[#a8803c]/30 text-[#a8803c] shadow-[0_0_15px_rgba(168,128,60,0.1)]">
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
              <h3 className="font-serif-luxury text-xl font-normal text-[var(--text-primary)] group-hover:text-[#a8803c] transition-colors duration-200">
                Sentiment Analysis
              </h3>
              <p className="mt-3 text-sm leading-6 text-[var(--text-secondary)] font-light">
                Decodes vocal waveforms, speed, pauses, and rhetorical structure to detect sarcasm, anxiety, frustration, or sincerity. Translates complex cues into simplified indicators.
              </p>
            </div>

            {/* Interactive SVG Waveform Simulation */}
            <div className="mt-6 flex h-32 items-center justify-center rounded-2xl bg-[#faf8f4] p-4 border border-[#a8803c]/15 overflow-hidden">
              <svg viewBox="0 0 100 40" className="w-full">
                {/* Waveform 1 */}
                <path d="M 0,20 C 15,10 20,30 35,20 S 50,10 65,20 S 80,30 100,20" fill="none" stroke="#a8803c" strokeWidth="1" strokeOpacity="0.4" />
                {/* Waveform 2 - High frequency stress spikes (Smooth) */}
                <path d="M 0,20 C 10,5 15,35 25,20 S 35,5 45,20 S 55,35 65,20 S 75,5 85,20 S 90,35 100,20" fill="none" stroke="#86642d" strokeWidth="1.2" strokeOpacity="0.85" className="animate-pulse" />
                
                {/* Sentiment Label Indicator */}
                <rect x="31" y="26" width="38" height="10" rx="5" fill="#faf9f6" stroke="#a8803c" strokeWidth="0.5" />
                <text x="50" y="33" fill="#a8803c" fontSize="6.5" textAnchor="middle" fontFamily="monospace" fontWeight="bold">STRESS 88%</text>
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Features
