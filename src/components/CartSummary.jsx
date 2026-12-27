import { useRef } from 'react'
import CartDrawer from './CartDrawer'

// CartSummary: shows the cart count and total, clears the cart and opens the cart drawer.
function CartSummary({
  items,
  count,
  total,
  onChangeQuantity,
  onRemove,
  onClear,
  onOrder,
  clearButton,
}) {
  const drawer = useRef(null)

  return (
    <section className="cart" aria-label="Cart">
      <div className="cart-numbers" aria-live="polite">
        {/* A new key restarts the small "bump" animation whenever the count changes. */}
        <p key={count} className="cart-count">
          Cart: {count} items
        </p>
        <p>Total: Rs {total}</p>
        {count === 0 && <p className="cart-empty">Your cart is empty</p>}
      </div>
      <div className="cart-actions">
        <button
          ref={clearButton}
          type="button"
          className="button button-ghost"
          onClick={onClear}
        >
          Clear cart
        </button>
        <button
          type="button"
          className="button button-light"
          onClick={() => drawer.current.showModal()}
        >
          View cart
        </button>
      </div>
      <CartDrawer
        ref={drawer}
        items={items}
        total={total}
        onChangeQuantity={onChangeQuantity}
        onRemove={onRemove}
        onOrder={onOrder}
      />
    </section>
  )
}

export default CartSummary
