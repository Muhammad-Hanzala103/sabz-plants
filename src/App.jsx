import { useEffect, useState } from 'react'
import Header from './components/Header'
import CartSummary from './components/CartSummary'
import Hero from './components/Hero'
import ProductList from './components/ProductList'
import CareGuide from './components/CareGuide'
import Footer from './components/Footer'
import products from './data/products'
import { loadCart, saveCart } from './cartStorage'

// App: holds the cart and passes data down and click functions to the components.
function App() {
  // The cart stores a quantity for each product id, for example { 1: 2, 2: 1 }.
  const [cart, setCart] = useState(loadCart)

  useEffect(() => saveCart(cart), [cart])

  // Everything else is calculated from the cart, so it can never disagree with it.
  const items = products
    .map((product) => ({ ...product, quantity: Math.min(cart[product.id] ?? 0, product.stock) }))
    .filter((item) => item.quantity > 0)
  const count = items.reduce((sum, item) => sum + item.quantity, 0)
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0)

  // Adds (+1) or removes (-1) a product, never below 0 or above the stock.
  function changeQuantity(product, change) {
    setCart((current) => {
      const quantity = Math.min(current[product.id] ?? 0, product.stock) + change
      return { ...current, [product.id]: Math.max(0, Math.min(quantity, product.stock)) }
    })
  }

  function removeFromCart(product) {
    setCart((current) => ({ ...current, [product.id]: 0 }))
  }

  function clearCart() {
    setCart({})
  }

  return (
    <>
      <Header />
      <CartSummary
        items={items}
        count={count}
        total={total}
        onChangeQuantity={changeQuantity}
        onRemove={removeFromCart}
        onClear={clearCart}
      />
      <main>
        <Hero />
        <ProductList
          products={products}
          cart={cart}
          onAdd={(product) => changeQuantity(product, 1)}
        />
        <CareGuide products={products} />
      </main>
      <Footer products={products} />
    </>
  )
}

export default App
