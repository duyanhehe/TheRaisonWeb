import { useState, useEffect } from 'react'

const SCENARIOS = [
  {
    id: 'interview',
    name: '💼 Job Interview',
    emotion: 'Tense',
    personName: 'Director Sarah',
    expressionText: 'Furrowed brows, folded arms, sharp voice pitch.',
    emoji: '😰',
    level1Desc: 'Rose glowing indicator representing stress levels',
    level2Text: 'Tense (89%)',
    level3Text: 'Keep eye contact. Take a slow breath. Keep your explanation brief.',
    logs: [
      'Scanning facial features...',
      'Detected: Brow contraction (91%), lip narrowing (85%).',
      'Voice Analyzer: High pitch variance detected (+14Hz).',
      'Sentiment: High stress/tension.',
      'LLM Brain: Generating social guide response...',
    ]
  },
  {
    id: 'friend',
    name: '☕ Cafe Chat with Friend',
    emotion: 'Friendly',
    personName: 'Alex',
    expressionText: 'Relaxed smile, wide eyes, warm tone.',
    emoji: '😊',
    level1Desc: 'Emerald glowing indicator representing friendliness',
    level2Text: 'Friendly (95%)',
    level3Text: 'They are enjoying the story. Keep sharing and ask about their week.',
    logs: [
      'Scanning facial features...',
      'Detected: Duchenne smile (95%), head tilted (75%).',
      'Voice Analyzer: Stable, warm tone frequencies.',
      'Sentiment: High engagement & friendliness.',
      'LLM Brain: Generating social guide response...',
    ]
  },
  {
    id: 'meeting',
    name: '📊 Business Pitch',
    emotion: 'Bored',
    personName: 'Investor Robert',
    expressionText: 'Resting chin on hand, looking away frequently.',
    emoji: '🥱',
    level1Desc: 'Amber glowing indicator representing low engagement',
    level2Text: 'Bored (82%)',
    level3Text: 'They seem to be losing focus. Wrap up your current point now.',
    logs: [
      'Scanning facial features...',
      'Detected: Eye gaze diverted (85%), head drooping (72%).',
      'Voice Analyzer: No speech inputs from partner.',
      'Sentiment: Boredom / Distraction.',
      'LLM Brain: Generating social guide response...',
    ]
  },
  {
    id: 'comfort',
    name: '🏠 Supporting a Sibling',
    emotion: 'Sad',
    personName: 'Leo',
    expressionText: 'Downturned lips, soft tone, slow speech.',
    emoji: '😢',
    level1Desc: 'Violet glowing indicator representing distress',
    level2Text: 'Sad (91%)',
    level3Text: 'Speak in a soft voice. Offer comfort. "I am here if you want to talk."',
    logs: [
      'Scanning facial features...',
      'Detected: Inner corner brow raise (88%), downward lip corners (90%).',
      'Voice Analyzer: Low energy decibels, slow speech rate.',
      'Sentiment: Sadness / Distress.',
      'LLM Brain: Generating social guide response...',
    ]
  }
]

function Simulator() {
  const [selectedScenario, setSelectedScenario] = useState(SCENARIOS[1]) // Default to Friend Cafe Chat
  const [hudLevel, setHudLevel] = useState(3) // Default to Level 3 (Full HUD)
  const [isFaceToFace, setIsFaceToFace] = useState(true) // Battery-saving sensor trigger
  const [batteryPercent, setBatteryPercent] = useState(87)

  // Derive consoleLogs directly during render instead of syncing it via state + useEffect.
  // This avoids triggering cascading renders and adheres to the React guideline "You Might Not Need an Effect".
  const consoleLogs = !isFaceToFace
    ? [
        '[SENSORS] Face-to-face contact lost.',
        '[SYSTEM] Entering standby Sleep Mode...',
        '[POWER] Micro-camera deactivated.',
        '[POWER] AI processors paused.',
        '[POWER] Conserving battery life (Power draw -92%).'
      ]
    : [
        `[SENSORS] Face detected: ${selectedScenario.personName}`,
        ...selectedScenario.logs,
        `[HUD] Displaying suggestions at Level ${hudLevel}.`
      ]

  // Battery drain simulator
  useEffect(() => {
    const timer = setInterval(() => {
      setBatteryPercent(prev => {
        if (prev <= 1) return 100 // Reset for demo loop
        return isFaceToFace ? prev - 1 : prev // Drain slower when in sleep mode
      })
    }, 15000)
    return () => clearInterval(timer)
  }, [isFaceToFace])

  const getBorderColor = () => {
    if (!isFaceToFace) return 'border-[#a8803c]/15'
    if (hudLevel < 1) return 'border-[#a8803c]/20'
    
    switch (selectedScenario.emotion) {
      case 'Friendly': return 'border-emerald-600/60 shadow-[0_0_20px_rgba(5,150,105,0.08),inset_0_0_15px_rgba(5,150,105,0.04)]'
      case 'Tense': return 'border-rose-600/60 shadow-[0_0_20px_rgba(220,38,38,0.08),inset_0_0_15px_rgba(220,38,38,0.04)]'
      case 'Bored': return 'border-amber-600/60 shadow-[0_0_20px_rgba(217,119,6,0.08),inset_0_0_15px_rgba(217,119,6,0.04)]'
      case 'Sad': return 'border-purple-600/60 shadow-[0_0_20px_rgba(124,58,237,0.08),inset_0_0_15px_rgba(124,58,237,0.04)]'
      default: return 'border-[#a8803c]/20'
    }
  }

  const getGlowBg = () => {
    if (!isFaceToFace) return 'bg-[#ece9df]'
    switch (selectedScenario.emotion) {
      case 'Friendly': return 'from-emerald-600/5 to-transparent'
      case 'Tense': return 'from-rose-600/5 to-transparent'
      case 'Bored': return 'from-amber-600/5 to-transparent'
      case 'Sad': return 'from-purple-600/5 to-transparent'
      default: return 'from-transparent to-transparent'
    }
  }

  return (
    <section id="simulator" className="border-b border-[#a8803c]/15 bg-[var(--bg-primary)] py-20">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-[#a8803c]">
            Interactive Experience
          </span>
          <h2 className="mt-4 font-serif-luxury text-3xl font-light tracking-normal text-[var(--text-primary)] sm:text-4xl">
            Experience the AR Glasses Simulator
          </h2>
          <p className="mt-4 text-[var(--text-secondary)] font-light text-sm">
            Interact with the dashboard below to simulate wearing the THERAISON glasses. Swap scenarios, toggle sensory levels, or test the smart power saving mode.
          </p>
        </div>

        <div className="mt-16 grid gap-8 lg:grid-cols-12">
          {/* LEFT: Simulated POV Glass Display (7 cols) */}
          <div className="flex flex-col lg:col-span-7">
            <span className="mb-2.5 font-mono text-[10px] font-bold uppercase tracking-widest text-[#a8803c]">
              Lens POV View (What you see)
            </span>
            
            <div className={`relative flex aspect-[16/10] w-full flex-col justify-between overflow-hidden rounded-3xl border-2 transition-all duration-300 ${getBorderColor()}`}>
              {/* Scenario Character Visual Background */}
              <div className="absolute inset-0 -z-10 bg-[#faf8f4] bg-cover bg-center">
                {/* SVG Rendered face placeholder matching the scenario emotion */}
                <div className={`absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-t ${getGlowBg()} transition-colors duration-500`}>
                  {isFaceToFace ? (
                    <div className="flex flex-col items-center">
                      {/* Avatar SVG reflecting the face */}
                      <svg viewBox="0 0 100 100" className="h-44 w-44">
                        {/* Head */}
                        <circle cx="50" cy="45" r="28" fill="#fdfcfb" stroke="#a8803c" strokeOpacity="0.25" strokeWidth="1.5" />
                        {/* Shoulders */}
                        <path d="M15 88 C15 70 30 65 50 65 C70 65 85 70 85 88" fill="#fdfcfb" stroke="#a8803c" strokeOpacity="0.25" strokeWidth="1.5" />
                        
                        {/* Dynamic Eyes based on emotion */}
                        {selectedScenario.emotion === 'Friendly' && (
                          <g>
                            <path d="M38 42 Q42 38 46 42" stroke="#059669" strokeWidth="2.5" fill="none" strokeLinecap="round" />
                            <path d="M54 42 Q58 38 62 42" stroke="#059669" strokeWidth="2.5" fill="none" strokeLinecap="round" />
                            <path d="M42 56 Q50 64 58 56" stroke="#059669" strokeWidth="3" fill="none" strokeLinecap="round" />
                          </g>
                        )}
                        {selectedScenario.emotion === 'Tense' && (
                          <g>
                            <line x1="37" y1="39" x2="47" y2="44" stroke="#dc2626" strokeWidth="2.5" strokeLinecap="round" />
                            <line x1="63" y1="39" x2="53" y2="44" stroke="#dc2626" strokeWidth="2.5" strokeLinecap="round" />
                            <circle cx="42" cy="45" r="2" fill="#dc2626" />
                            <circle cx="58" cy="45" r="2" fill="#dc2626" />
                            <path d="M44 57 L56 55" stroke="#dc2626" strokeWidth="3" strokeLinecap="round" />
                          </g>
                        )}
                        {selectedScenario.emotion === 'Bored' && (
                          <g>
                            <line x1="36" y1="41" x2="48" y2="41" stroke="#d97706" strokeWidth="2.5" strokeLinecap="round" />
                            <line x1="52" y1="41" x2="64" y2="41" stroke="#d97706" strokeWidth="2.5" strokeLinecap="round" />
                            <path d="M45 56 Q50 56 55 56" stroke="#d97706" strokeWidth="3" strokeLinecap="round" />
                          </g>
                        )}
                        {selectedScenario.emotion === 'Sad' && (
                          <g>
                            <path d="M36 41 Q42 44 46 41" stroke="#7c3aed" strokeWidth="2.5" fill="none" strokeLinecap="round" />
                            <path d="M54 41 Q58 44 64 41" stroke="#7c3aed" strokeWidth="2.5" fill="none" strokeLinecap="round" />
                            {/* Tear */}
                            <circle cx="40" cy="49" r="1.5" fill="#2563eb" />
                            <path d="M44 59 Q50 52 56 59" stroke="#7c3aed" strokeWidth="3" fill="none" strokeLinecap="round" />
                          </g>
                        )}
                      </svg>
                      
                      <div className="mt-4 rounded-full bg-[#faf9f6]/95 border border-[#a8803c]/15 px-4 py-1 text-center text-xs font-semibold tracking-wider text-[var(--text-primary)] shadow-sm">
                        {selectedScenario.personName}
                      </div>
                      <p className="mt-1.5 max-w-[80%] text-center text-[10px] text-[var(--text-secondary)] font-mono">
                        {selectedScenario.expressionText}
                      </p>
                    </div>
                  ) : null}
                </div>
              </div>

              {/* Scanning HUD grid overlay (only active when face to face) */}
              {isFaceToFace && (
                <div className="absolute inset-0 pointer-events-none bg-grid-pattern opacity-10" />
              )}

              {/* HUD Top Bar */}
              <div className="relative flex items-center justify-between p-4 bg-gradient-to-b from-[var(--bg-secondary)]/50 to-transparent">
                {/* Left: Device Telemetry */}
                <div className="flex items-center gap-4 text-[10px] font-semibold text-[var(--text-secondary)] font-mono uppercase">
                  <span className="flex items-center gap-1.5">
                    <span className={`inline-block h-1.5 w-1.5 rounded-full ${isFaceToFace ? 'bg-[#a8803c] glow-gold animate-pulse' : 'bg-rose-600'}`} />
                    {isFaceToFace ? 'Active' : 'Standby'}
                  </span>
                  <span>CAM: 1080P/60FPS</span>
                </div>

                {/* Right: Battery */}
                <div className="flex items-center gap-1.5 text-[10px] font-semibold text-[var(--text-secondary)] font-mono">
                  <span>{batteryPercent}%</span>
                  <div className="h-3 w-6 rounded-sm border border-[#a8803c]/30 p-0.5">
                    <div 
                      className={`h-full rounded-sm ${batteryPercent < 20 ? 'bg-rose-600' : 'bg-emerald-600'}`} 
                      style={{ width: `${batteryPercent}%` }}
                    />
                  </div>
                </div>
              </div>

              {/* HUD Middle Screen Elements */}
              {isFaceToFace ? (
                <div className="relative flex flex-1 items-center justify-between px-6 pointer-events-none">
                  {/* Left Lens HUD overlay (Reticle) */}
                  <div className="h-16 w-16 border border-dashed border-[#a8803c]/30 rounded-full flex items-center justify-center">
                    <div className="h-2 w-2 bg-[#a8803c]/50 rounded-full" />
                  </div>

                  {/* Right Lens HUD: Level 2 Emotion Icon */}
                  {hudLevel >= 2 && (
                    <div className="flex flex-col items-end gap-1 font-mono">
                      <div className="glass-panel-heavy flex items-center gap-2 rounded-2xl bg-[#faf9f6]/95 p-2.5 shadow-lg border-[#a8803c]/20">
                        <span className="text-xl animate-bounce">{selectedScenario.emoji}</span>
                        <div className="text-left">
                          <p className="text-[9px] tracking-wider uppercase text-[var(--text-secondary)]">Emotion</p>
                          <p className={`text-xs font-bold ${
                            selectedScenario.emotion === 'Friendly' ? 'text-emerald-700' :
                            selectedScenario.emotion === 'Tense' ? 'text-rose-700' :
                            selectedScenario.emotion === 'Bored' ? 'text-amber-700' : 'text-purple-700'
                          }`}>
                            {selectedScenario.level2Text}
                          </p>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <div className="flex flex-1 items-center justify-center p-8 bg-[#faf9f6]/95 pointer-events-none">
                  <div className="text-center">
                    <div className="mx-auto mb-3 h-8 w-8 text-[#a8803c]/40 animate-pulse">
                      <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5.636 18.364a9 9 0 010-12.728m12.728 0a9 9 0 010 12.728m-9.9-2.829a5 5 0 010-7.07m7.07 0a5 5 0 010 7.07M13 12a1 1 0 11-2 0 1 1 0 012 0z" />
                      </svg>
                    </div>
                    <p className="text-[10px] font-bold tracking-widest text-[#a8803c] uppercase font-mono">
                      SLEEP MODE ACTIVE
                    </p>
                    <p className="mt-1 text-[9px] text-[var(--text-secondary)] font-mono">
                      Sensors scanning for verbal face-to-face contact
                    </p>
                  </div>
                </div>
              )}

              {/* HUD Bottom Bar: Level 3 AI Suggestion Bubble */}
              {isFaceToFace && hudLevel >= 3 && (
                <div className="relative p-4 bg-gradient-to-t from-[#faf9f6]/90 to-transparent flex justify-center">
                  <div className="glass-panel-heavy w-full max-w-[90%] rounded-2xl bg-[#faf9f6]/95 p-3.5 shadow-xl border border-[#a8803c]/25">
                    <div className="flex gap-2.5">
                      <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#a8803c]/10">
                        <span className="text-[9px] font-bold text-[#a8803c] font-mono">AI</span>
                      </div>
                      <div className="text-left">
                        <p className="text-[9px] font-bold uppercase tracking-wider text-[#a8803c] font-mono">Suggested Response</p>
                        <p className="mt-0.5 text-xs font-light text-[var(--text-primary)] leading-normal">
                          &ldquo;{selectedScenario.level3Text}&rdquo;
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Simulated frame glow indicator (Level 1) */}
            {isFaceToFace && hudLevel >= 1 && (
              <div className="mt-3 flex items-center justify-between rounded-2xl bg-[#faf9f6]/80 p-3 border border-[#a8803c]/15">
                <span className="text-[10px] text-[var(--text-secondary)] font-semibold uppercase tracking-wider font-mono">Level 1 Active: Frame Glow State</span>
                <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${
                  selectedScenario.emotion === 'Friendly' ? 'bg-emerald-500/5 text-emerald-700 border border-emerald-600/15' :
                  selectedScenario.emotion === 'Tense' ? 'bg-rose-500/5 text-rose-700 border border-rose-600/15' :
                  selectedScenario.emotion === 'Bored' ? 'bg-amber-500/5 text-amber-700 border border-amber-600/15' :
                  'bg-purple-500/5 text-purple-700 border border-purple-600/15'
                }`}>
                  <span className={`h-1 w-1 rounded-full ${
                    selectedScenario.emotion === 'Friendly' ? 'bg-emerald-600' :
                    selectedScenario.emotion === 'Tense' ? 'bg-rose-600' :
                    selectedScenario.emotion === 'Bored' ? 'bg-amber-600' :
                    'bg-purple-600'
                  }`} />
                  {selectedScenario.level1Desc}
                </span>
              </div>
            )}
          </div>

          {/* RIGHT: Control Dashboard (5 cols) */}
          <div className="flex flex-col gap-6 lg:col-span-5 text-left">
            {/* 1. Smart Sensor Hardware Toggles */}
            <div className="glass-panel rounded-3xl bg-[#faf9f6]/40 p-5 border border-[#a8803c]/15 shadow-sm">
              <h3 className="text-[10px] font-bold uppercase tracking-widest text-[#a8803c] font-mono">
                1. Wearable Sensors Simulator
              </h3>
              
              <div className="mt-4 flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold text-[var(--text-primary)]">Face-to-Face Sensor</p>
                  <p className="text-xs text-[var(--text-secondary)]">Triggers Sleep Mode when user walks alone.</p>
                </div>
                <button
                  onClick={() => setIsFaceToFace(!isFaceToFace)}
                  className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border border-[#a8803c]/35 transition-colors duration-200 ease-in-out focus:outline-none ${
                    isFaceToFace ? 'bg-[#a8803c]' : 'bg-[#f3f0e8]'
                  }`}
                >
                  <span
                    className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-[#faf9f6] shadow ring-0 transition duration-200 ease-in-out ${
                      isFaceToFace ? 'translate-x-5' : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>
            </div>

            {/* 2. Scenario / Emotion Selector */}
            <div className="glass-panel rounded-3xl bg-[#faf9f6]/40 p-5 border border-[#a8803c]/15 shadow-sm">
              <h3 className="text-[10px] font-bold uppercase tracking-widest text-[#a8803c] font-mono">
                2. Test Scenarios
              </h3>
              <p className="mt-1 text-xs text-[var(--text-secondary)] font-light">
                Switch social situations to see the HUD adjust instantly.
              </p>

              <div className="mt-4 grid gap-2.5">
                {SCENARIOS.map((scene) => (
                  <button
                    key={scene.id}
                    disabled={!isFaceToFace}
                    onClick={() => setSelectedScenario(scene)}
                    className={`flex items-center justify-between rounded-2xl px-4 py-3.5 text-left transition duration-300 cursor-pointer ${
                      !isFaceToFace ? 'opacity-30 cursor-not-allowed' : ''
                    } ${
                      selectedScenario.id === scene.id && isFaceToFace
                        ? 'bg-[#a8803c]/8 border border-[#a8803c]/30 text-[var(--text-primary)] font-semibold'
                        : 'bg-[#faf9f6]/60 border border-[#a8803c]/10 text-[var(--text-secondary)] hover:bg-[#a8803c]/5 hover:text-[var(--text-primary)]'
                    }`}
                  >
                    <div>
                      <p className="text-sm font-semibold">{scene.name}</p>
                      <p className="text-[10px] text-[var(--text-secondary)] mt-0.5">Person: {scene.personName}</p>
                    </div>
                    <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-[#f3f0e8] font-mono text-[var(--text-secondary)] border border-[#a8803c]/15">
                      {scene.emotion}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* 3. HUD Customization Levels */}
            <div className="glass-panel rounded-3xl bg-[#faf9f6]/40 p-5 border border-[#a8803c]/15 shadow-sm">
              <h3 className="text-[10px] font-bold uppercase tracking-widest text-[#a8803c] font-mono">
                3. HUD Sensory Levels
              </h3>
              <p className="mt-1 text-xs text-[var(--text-secondary)] font-light">
                Adapt the HUD density to prevent sensory overload for the wearer.
              </p>

              <div className="mt-4 grid grid-cols-3 gap-2">
                {[1, 2, 3].map((lvl) => (
                  <button
                    key={lvl}
                    disabled={!isFaceToFace}
                    onClick={() => setHudLevel(lvl)}
                    className={`flex flex-col items-center justify-center rounded-2xl p-3 border transition duration-300 cursor-pointer ${
                      !isFaceToFace ? 'opacity-30 cursor-not-allowed' : ''
                    } ${
                      hudLevel === lvl && isFaceToFace
                        ? 'bg-[#a8803c]/8 border-[#a8803c]/35 text-[var(--text-primary)] font-bold shadow-[0_0_12px_rgba(168,128,60,0.12)]'
                        : 'bg-[#faf9f6]/60 border border-[#a8803c]/10 text-[var(--text-secondary)] hover:bg-[#a8803c]/5 hover:text-[var(--text-primary)]'
                    }`}
                  >
                    <span className="text-xs font-bold font-mono">Lvl {lvl}</span>
                    <span className="text-[9px] mt-1.5 text-center leading-tight text-[var(--text-secondary)] font-mono font-semibold">
                      {lvl === 1 ? 'Frame Glow' : lvl === 2 ? 'Glow + Icon' : 'Full Assist'}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* 4. Real-time Telemetry Terminal Logs */}
            <div className="bg-[#f3f0e8] p-4 border border-[#a8803c]/15 rounded-3xl">
              <div className="flex items-center justify-between border-b border-[#a8803c]/15 pb-2">
                <span className="text-[10px] font-bold uppercase tracking-widest text-[var(--text-primary)] font-mono">
                  AI Process Scanner Log
                </span>
                <span className="h-2 w-2 rounded-full bg-emerald-600 animate-ping" />
              </div>
              <div className="mt-3 h-32 overflow-y-auto font-mono text-[11px] text-[var(--text-primary)] space-y-1">
                {consoleLogs.map((log, idx) => (
                  <div key={idx} className="flex gap-2">
                    <span className="text-[var(--text-secondary)]">[{idx+1}]</span>
                    <span className={
                      log.startsWith('[SENSORS]') ? 'text-[#a8803c]' :
                      log.startsWith('[SYSTEM]') || log.startsWith('[POWER]') ? 'text-[var(--text-secondary)]/80 animate-pulse-soft' :
                      log.includes('Detected:') ? 'text-rose-700 font-medium' :
                      log.includes('LLM') ? 'text-[#86642d]' : 'text-[var(--text-primary)]'
                    }>
                      {log}
                    </span>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  )
}

export default Simulator
