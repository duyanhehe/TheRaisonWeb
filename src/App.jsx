import BrandStory from './components/BrandStory'
import CollectionSection from './components/CollectionSection'
import Footer from './components/Footer'
import Header from './components/Header'
import Hero from './components/Hero'
import Newsletter from './components/Newsletter'
import ProductGrid from './components/ProductGrid'
import { collections } from './data/collections'
import { products } from './data/products'

function App() {
  return (
    <div className="min-h-screen bg-[#faf9f6] text-stone-950">
      <Header />
      <main>
        <Hero />
        <CollectionSection collections={collections} />
        <ProductGrid products={products} />
        <BrandStory />
        <Newsletter />
      </main>
      <Footer />
    </div>
  )
}

export default App
