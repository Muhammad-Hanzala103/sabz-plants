import { useEffect, useRef, useState } from 'react'
import Header from './components/Header'
import CartSummary from './components/CartSummary'
import Hero from './components/Hero'
import ProductList from './components/ProductList'
import PlantFinder from './components/PlantFinder'
import CareTips from './components/CareTips'
import Footer from './components/Footer'
import UndoMessage from './components/UndoMessage'
import productData from './data/products'
import { loadCart, saveCart } from './cartStorage'

// App: holds the cart and passes data down and click functions to the components.
function App() {
  // The cart stores a quantity for each product id, for example { 1: 2, 2: 1 }.
  const [cart, setCart] = useState(loadCart)
  // The cart as it was before "Clear cart", so that the visitor can undo it.
  const [clearedCart, setClearedCart] = useState(null)
  const clearButton = useRef(null)

  useEffect(() => saveCart(cart), [cart])

  // Every product also gets its quantity in the cart, never more than the stock.
  const products = productData.map((product) => ({
    ...product,
    inCart: Math.min(cart[product.id] ?? 0, product.stock),
  }))

  // Count and total are calculated from the cart, so they can never disagree with it.
  const items = products.filter((product) => product.inCart > 0)
  const count = items.reduce((sum, item) => sum + item.inCart, 0)
  const total = items.reduce((sum, item) => sum + item.price * item.inCart, 0)

  // Adds (+1) or removes (-1) a product, never below 0 or above the stock.
  function changeQuantity(product, change) {
    setClearedCart(null)
    setCart((current) => {
      const quantity = (current[product.id] ?? 0) + change
      return { ...current, [product.id]: Math.max(0, Math.min(quantity, product.stock)) }
    })
  }

  function addToCart(product) {
    changeQuantity(product, 1)
  }

  function removeFromCart(product) {
    changeQuantity(product, -product.inCart)
  }

  function clearCart() {
    if (count > 0) setClearedCart(cart)
    setCart({})
  }

  // The message with the focused button disappears, so focus goes back to "Clear cart".
  function closeUndo() {
    setClearedCart(null)
    clearButton.current.focus()
  }

  function undoClear() {
    setCart(clearedCart)
    closeUndo()
  }

  function placeOrder() {
    setCart({})
  }

  return (
    <>
      <div className="topbar">
        <Header />
        <CartSummary
          items={items}
          count={count}
          total={total}
          onChangeQuantity={changeQuantity}
          onRemove={removeFromCart}
          onClear={clearCart}
          onOrder={placeOrder}
          clearButton={clearButton}
        />
      </div>
      <div role="status">
        {clearedCart && <UndoMessage onUndo={undoClear} onClose={closeUndo} />}
      </div>
      <main>
        <Hero />
        <ProductList products={products} onAdd={addToCart} />
        <PlantFinder products={products} onAdd={addToCart} />
        <CareTips />
      </main>
      <Footer />
    </>
  )
}

export default App
