import Header from './components/Header'
import Hero from './components/Hero'
import ProductShowcase from './components/ProductShowcase'
import Simulator from './components/Simulator'
import Features from './components/Features'
import Specs from './components/Specs'
import Impact from './components/Impact'
import Newsletter from './components/Newsletter'
import Footer from './components/Footer'

function App() {
  return (
    <div className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)] selection:bg-[#dfb76c]/30 selection:text-[#1c1915]">
      <Header />
      <main>
        <Hero />
        <ProductShowcase />
        <Simulator />
        <Features />
        <Specs />
        <Impact />
        <Newsletter />
      </main>
      <Footer />
    </div>
  )
}

export default App

