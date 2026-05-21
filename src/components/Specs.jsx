function Specs() {
  const specItems = [
    {
      title: 'Ultralight Chassis',
      value: '42 grams',
      desc: 'Ergonomic weight distribution designed for all-day comfort. Looks and feels like a premium designer optical frame.'
    },
    {
      title: 'AR Holographic Lens',
      value: 'Dual Waveguide',
      desc: 'Discreet digital projection. Displays clear text/icons directly in the wearer\'s line of sight without blocking natural eye contact.'
    },
    {
      title: 'Integrated Sensors',
      value: 'Edge Scan Array',
      desc: '5MP RGB micro-camera, dual beam-forming microphones, ambient light sensor, and IMU motion tracker.'
    },
    {
      title: 'Battery & Power',
      value: '6h AI / 24h Standby',
      desc: 'Smart face-engagement sensor automatically triggers Sleep Mode to conserve battery when you are not in verbal contact.'
    },
    {
      title: 'On-Board Chipset',
      value: '4 TOPS Edge NPU',
      desc: 'Dedicated low-latency neural processing unit. Runs face expression mapping algorithms locally at 60fps.'
    },
    {
      title: 'Privacy & Security',
      value: '100% Local Processing',
      desc: 'No audio or video recordings are saved or uploaded. All processing occurs in volatile RAM and is immediately destroyed.'
    }
  ]

  return (
    <section id="specs" className="relative border-b border-[#a8803c]/15 bg-[var(--bg-secondary)] py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.5fr] lg:items-center">
          {/* Left Column: Heading */}
          <div className="max-w-xl text-left">
            <span className="font-mono text-xs font-semibold uppercase tracking-widest text-[#a8803c]">
              Hardware Specifications
            </span>
            <h2 className="mt-4 font-serif-luxury text-3xl font-light tracking-normal text-[var(--text-primary)] sm:text-4xl">
              Engineered for Everyday Comfort
            </h2>
            <p className="mt-4 text-[var(--text-secondary)] font-light text-sm leading-7">
              THERAISON is designed to look indistinguishable from normal prescription glasses. All high-tech components are seamlessly embedded within the frame, ensuring complete discretion and removing any social stigma.
            </p>
            
            {/* Battery Charging Callout */}
            <div className="mt-8 rounded-3xl bg-gradient-to-r from-[#86642d]/4 to-[#a8803c]/4 p-5 border border-[#a8803c]/25">
              <h4 className="text-xs font-bold text-[#a8803c] font-mono uppercase tracking-widest">Fast Charge Technology</h4>
              <p className="mt-2 text-xs text-[var(--text-secondary)] font-light leading-relaxed">
                Replenish battery from 0% to 80% in just 25 minutes via a discreet USB-C magnetic connection located on the left temple tip.
              </p>
            </div>
          </div>

          {/* Right Column: Spec Grid */}
          <div className="grid gap-6 sm:grid-cols-2">
            {specItems.map((spec, index) => (
              <div 
                key={index} 
                className="group glass-panel rounded-3xl bg-[#faf9f6]/50 p-6 border border-[#a8803c]/15 transition-all duration-300 hover:border-[#a8803c]/35 text-left shadow-sm"
              >
                <p className="text-[10px] font-semibold uppercase tracking-widest text-[var(--text-secondary)] font-mono">
                  {spec.title}
                </p>
                <p className="mt-1.5 font-serif-luxury text-xl font-light text-[var(--text-primary)] group-hover:text-[#a8803c] transition-colors duration-200">
                  {spec.value}
                </p>
                <p className="mt-2.5 text-xs leading-6 text-[var(--text-secondary)] font-light">
                  {spec.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Specs
