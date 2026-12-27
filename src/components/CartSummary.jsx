// CartSummary: shows the cart count and total, and the button that clears the cart.
function CartSummary({ count, total, onClear }) {
  return (
    <section className="cart" aria-label="Cart">
      <p>Cart: {count} items</p>
      <p>Total: Rs {total}</p>
      {count === 0 && <p className="cart-empty">Your cart is empty</p>}
      <button type="button" className="clear-button" onClick={onClear}>
        Clear cart
      </button>
    </section>
  )
}

export default CartSummary
