import { useState } from 'react'
import Header from './components/Header'
import CartSummary from './components/CartSummary'
import ProductList from './components/ProductList'
import products from './data/products'

function App() {
  // The cart is a list of the products added; the same product can appear twice.
  const [cart, setCart] = useState([])

  const total = cart.reduce((sum, product) => sum + product.price, 0)

  function addToCart(product) {
    setCart((current) => [...current, product])
  }

  function clearCart() {
    setCart([])
  }

  return (
    <>
      <Header />
      <CartSummary count={cart.length} total={total} onClear={clearCart} />
      <ProductList products={products} onAdd={addToCart} />
    </>
  )
}

export default App
