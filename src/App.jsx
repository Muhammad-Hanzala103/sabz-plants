import ProductCard from './components/ProductCard'
import products from './data/products'

function App() {
  return (
    <main>
      <p>Showing {products.length} products</p>
      {products.map((product) => (
        <ProductCard
          key={product.id}
          name={product.name}
          price={product.price}
          image={product.image}
        />
      ))}
    </main>
  )
}

export default App
