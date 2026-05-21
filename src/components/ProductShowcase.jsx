import { useState } from 'react'

const SHOWCASE_DETAILS = [
  {
    id: 'mics',
    name: 'Beam-Forming Mic Array',
    spot: 'Outer Frame Chassis',
    description: 'MEMS microphone array built into the chassis edges. It isolates the voice of the speaker directly in front of the wearer, running speech rate and volume analysis.',
    details: 'Acoustic cues are analyzed to decode sarcasm, tension, or comfort levels in real-time, sending indicators directly to the HUD.',
    x: '10.5%',
    y: '40%',
    side: 'left'
  },
  {
    id: 'camera',
    name: 'Sub-millimeter CV Camera',
    spot: 'Keyhole Bridge',
    description: 'A sub-millimeter lens hidden in the central bridge. It maps 68 face landmark points at 60fps to analyze facial expression changes without being noticed.',
    details: 'Features zero video storage. Frames are processed instantly in local RAM and discarded, ensuring complete conversational privacy.',
    x: '35.5%',
    y: '48%',
    side: 'left'
  },
  {
    id: 'lenses',
    name: 'Dual Waveguide AR Lenses',
    spot: 'Holographic Display',
    description: 'Translucent optical waveguides projecting digital telemetry. Displays supportive text and emotion icons directly in the wearer\'s line of sight.',
    details: '100% transparent design. Conversation partners only see clear eyes, eliminating social stigma and facilitating normal face-to-face contact.',
    x: '53%',
    y: '56%',
    side: 'left'
  },
  {
    id: 'npu',
    name: '4 TOPS Edge Neural Engine',
    spot: 'Temples Frame',
    description: 'Ultra-low-power local NPU chip. Runs expression classification models directly on-device with less than 72 milliseconds latency.',
    details: 'Allows the glasses to translate emotions offline, eliminating dependencies on external servers or data plans.',
    x: '73%',
    y: '50.5%',
    side: 'right'
  },
  {
    id: 'audio',
    name: 'Bone-Conduction Speakers',
    spot: 'Temple Ear Hooks',
    description: 'Transmits subtle voice guidance and sound cues directly to the inner ear via bone vibrations, keeping ears fully open.',
    details: 'Enables the wearer to hear real-time behavioral guidance without blocking ambient sounds or conversation.',
    x: '82%',
    y: '48.5%',
    side: 'right'
  },
  {
    id: 'charging',
    name: 'Magnetic Fast Charge Port',
    spot: 'Temple Tip',
    description: 'Discreet 4-pin gold-plated magnetic port. Offers rapid charging, taking the battery from 0% to 80% in only 25 minutes.',
    details: 'Provides up to 6 hours of active smart translation or a full day (24 hours) in adaptive standby sleep mode.',
    x: '91.5%',
    y: '47%',
    side: 'right'
  }
]

function ProductShowcase() {
  const [activeId, setActiveId] = useState('camera')

  const activeFeature = SHOWCASE_DETAILS.find((f) => f.id === activeId) || SHOWCASE_DETAILS[1]

  return (
    <section id="showcase" className="relative border-b border-[#a8803c]/15 bg-[var(--bg-secondary)] py-20 lg:py-28">
      {/* Background radial glow */}
      <div className="absolute top-1/2 left-1/2 -z-10 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#a8803c]/3 blur-[140px]" />

      <div className="mx-auto max-w-7xl px-5 md:px-8">
        {/* Title */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-[#a8803c]">
            Interactive Anatomy
          </span>
          <h2 className="mt-4 font-serif-luxury text-3xl font-light tracking-normal text-[var(--text-primary)] sm:text-4xl">
            Invisible Assistive Technology
          </h2>
          <p className="mt-4 text-[var(--text-secondary)] font-light text-sm">
            THERAISON is designed to look and feel like premium designer eyewear. Explore the advanced, sub-millimeter hardware seamlessly embedded within the chassis.
          </p>
        </div>

        {/* Desktop Layout (Large Screens) */}
        <div className="mt-16 hidden lg:grid lg:grid-cols-12 lg:gap-8 lg:items-center">
          {/* Left Features list */}
          <div className="col-span-3 flex flex-col gap-5">
            {SHOWCASE_DETAILS.filter((f) => f.side === 'left').map((feature) => (
              <button
                key={feature.id}
                onMouseEnter={() => setActiveId(feature.id)}
                onClick={() => setActiveId(feature.id)}
                className={`group text-left p-5 rounded-2xl border transition-all duration-300 cursor-pointer ${
                  activeId === feature.id
                    ? 'bg-[#faf9f6] border-[#a8803c] shadow-[0_4px_20px_rgba(168,128,60,0.08)]'
                    : 'bg-[#faf9f6]/30 border-[#a8803c]/10 hover:bg-[#faf9f6]/70 hover:border-[#a8803c]/30'
                }`}
              >
                <span className="font-mono text-[9px] font-bold text-[#a8803c] uppercase tracking-wider">
                  {feature.spot}
                </span>
                <h4 className="mt-1 text-sm font-semibold text-[var(--text-primary)] group-hover:text-[#a8803c] transition-colors duration-200">
                  {feature.name}
                </h4>
                <p className="mt-2 text-xs font-light text-[var(--text-secondary)] leading-relaxed line-clamp-2">
                  {feature.description}
                </p>
              </button>
            ))}
          </div>

          {/* Center: Large Image with Hotspots */}
          <div className="col-span-6 flex flex-col items-center justify-center">
            <div className="glass-panel relative aspect-square w-full max-w-[500px] rounded-3xl shadow-xl overflow-hidden flex items-center justify-center bg-[#faf9f6]/70 border border-[#a8803c]/20">
              {/* Scanline Animation */}
              <div className="absolute inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-[#a8803c]/30 to-transparent animate-scan shadow-[0_0_12px_rgba(168,128,60,0.2)] z-10" />

              {/* Main Image zoomed in to show details clearly */}
              <img
                src="/raison_glasses_pro.png"
                alt="THERAISON Smart Glasses Anatomy"
                className="absolute w-full h-full object-cover scale-[1.05] select-none drop-shadow-[0_20px_45px_rgba(134,100,45,0.22)]"
              />

              {/* Hotspots Overlay */}
              {SHOWCASE_DETAILS.map((feature) => (
                <button
                  key={feature.id}
                  onClick={() => setActiveId(feature.id)}
                  onMouseEnter={() => setActiveId(feature.id)}
                  style={{ top: feature.y, left: feature.x }}
                  className="absolute -translate-x-1/2 -translate-y-1/2 group/spot z-20 focus:outline-none cursor-pointer"
                >
                  <span className="relative flex h-5 w-5 items-center justify-center">
                    {/* Pulsing ring */}
                    <span className={`absolute inline-flex h-full w-full rounded-full bg-[#a8803c] opacity-75 transition-all duration-300 ${
                      activeId === feature.id ? 'animate-ping' : 'scale-75 group-hover/spot:animate-ping'
                    }`} />
                    {/* Inner gold core */}
                    <span className={`relative inline-flex h-2.5 w-2.5 rounded-full border border-[#faf9f6] shadow-sm transition-all duration-300 ${
                      activeId === feature.id ? 'bg-[#a8803c] scale-125' : 'bg-[#86642d] group-hover/spot:bg-[#a8803c]'
                    }`} />
                  </span>
                </button>
              ))}
            </div>

            {/* Extra details of selected feature under image */}
            <div className="mt-8 glass-panel-heavy rounded-2xl bg-[#faf9f6]/95 p-5 border border-[#a8803c]/20 max-w-lg text-center shadow-lg transition-all duration-300">
              <span className="font-mono text-[9px] font-bold text-[#a8803c] uppercase tracking-wider">
                Active Technology Spotlight
              </span>
              <p className="mt-2 text-xs font-semibold text-[var(--text-primary)]">
                {activeFeature.name} &mdash; {activeFeature.details}
              </p>
            </div>
          </div>

          {/* Right Features list */}
          <div className="col-span-3 flex flex-col gap-5">
            {SHOWCASE_DETAILS.filter((f) => f.side === 'right').map((feature) => (
              <button
                key={feature.id}
                onMouseEnter={() => setActiveId(feature.id)}
                onClick={() => setActiveId(feature.id)}
                className={`group text-left p-5 rounded-2xl border transition-all duration-300 cursor-pointer ${
                  activeId === feature.id
                    ? 'bg-[#faf9f6] border-[#a8803c] shadow-[0_4px_20px_rgba(168,128,60,0.08)]'
                    : 'bg-[#faf9f6]/30 border-[#a8803c]/10 hover:bg-[#faf9f6]/70 hover:border-[#a8803c]/30'
                }`}
              >
                <span className="font-mono text-[9px] font-bold text-[#a8803c] uppercase tracking-wider">
                  {feature.spot}
                </span>
                <h4 className="mt-1 text-sm font-semibold text-[var(--text-primary)] group-hover:text-[#a8803c] transition-colors duration-200">
                  {feature.name}
                </h4>
                <p className="mt-2 text-xs font-light text-[var(--text-secondary)] leading-relaxed line-clamp-2">
                  {feature.description}
                </p>
              </button>
            ))}
          </div>
        </div>

        {/* Mobile/Tablet Layout (List View) */}
        <div className="mt-12 lg:hidden flex flex-col items-center gap-8">
          {/* Main Visual box without complex overlays to prevent layout breaking */}
          <div className="glass-panel relative aspect-[1.5/1] w-full max-w-[480px] rounded-3xl p-6 shadow-lg flex items-center justify-center bg-[#faf9f6]/80">
            <img
              src="/raison_glasses_pro.png"
              alt="THERAISON Smart Glasses Details"
              className="w-[85%] object-contain drop-shadow-[0_12px_24px_rgba(134,100,45,0.15)]"
            />
          </div>

          {/* Vertical scrollable cards */}
          <div className="w-full max-w-[500px] flex flex-col gap-4">
            {SHOWCASE_DETAILS.map((feature) => (
              <div
                key={feature.id}
                className="bg-[#faf9f6] border border-[#a8803c]/15 rounded-2xl p-5 text-left shadow-sm"
              >
                <span className="font-mono text-[9px] font-bold text-[#a8803c] uppercase tracking-wider">
                  {feature.spot}
                </span>
                <h4 className="mt-1 text-sm font-semibold text-[var(--text-primary)]">
                  {feature.name}
                </h4>
                <p className="mt-2 text-xs font-light text-[var(--text-secondary)] leading-relaxed">
                  {feature.description}
                </p>
                <p className="mt-2.5 border-t border-[#a8803c]/10 pt-2.5 text-[11px] font-medium text-[var(--text-primary)]">
                  {feature.details}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default ProductShowcase
