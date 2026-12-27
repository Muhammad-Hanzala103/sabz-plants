import { useRef } from 'react'
import CartDrawer from './CartDrawer'

// CartSummary: shows the cart count and total, clears the cart and opens the cart drawer.
function CartSummary({ items, count, total, onChangeQuantity, onRemove, onClear }) {
  const drawer = useRef(null)

  return (
    <>
      <section className="cart-bar" aria-label="Cart">
        <div className="cart-numbers" aria-live="polite">
          <p>Cart: {count} items</p>
          <p>Total: Rs {total}</p>
          {count === 0 && <p className="cart-empty">Your cart is empty</p>}
        </div>
        <div className="cart-actions">
          <button type="button" className="button button-quiet" onClick={onClear}>
            Clear cart
          </button>
          <button
            type="button"
            className="button button-navy"
            onClick={() => drawer.current.showModal()}
          >
            View cart
          </button>
        </div>
      </section>
      <CartDrawer
        ref={drawer}
        items={items}
        total={total}
        onChangeQuantity={onChangeQuantity}
        onRemove={onRemove}
      />
    </>
  )
}

export default CartSummary
