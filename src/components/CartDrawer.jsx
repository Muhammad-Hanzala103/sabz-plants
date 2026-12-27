import { useRef, useState } from 'react'

// The same picture as on the card of the pot, so the browser has it already.
const EMPTY_POT =
  'https://images.unsplash.com/photo-1706612526933-7b0ffd7c27da?auto=format&fit=crop&w=1100&h=1375&q=75'

// CartDrawer: slides in from the side to change quantities and place the order.
function CartDrawer({ ref, items, total, onChangeQuantity, onRemove, onOrder }) {
  const title = useRef(null)
  // The order that was just placed, or null while the visitor is still shopping.
  const [order, setOrder] = useState(null)

  function close() {
    ref.current.close()
  }

  // A click on the dialog itself, not on its content, is a click on the backdrop.
  function closeOnBackdrop(event) {
    if (event.target === event.currentTarget) close()
  }

  // When a line disappears its buttons are gone too, so keyboard focus moves to the title.
  function removeOne(item) {
    onChangeQuantity(item, -1)
    if (item.inCart === 1) title.current.focus()
  }

  function removeAll(item) {
    onRemove(item)
    title.current.focus()
  }

  function placeOrder() {
    setOrder({ items, total })
    onOrder()
    title.current.focus()
  }

  return (
    <dialog
      ref={ref}
      className="drawer"
      aria-labelledby="drawer-title"
      onClick={closeOnBackdrop}
      onClose={() => setOrder(null)}
    >
      <div className="drawer-content">
        <div className="drawer-top">
          <h2 id="drawer-title" ref={title} tabIndex={-1}>
            {order ? 'Thank you!' : 'Your cart'}
          </h2>
          <button type="button" className="button button-quiet" onClick={close}>
            Close
          </button>
        </div>

        {order && (
          <div className="receipt">
            <p>This is what you ordered:</p>
            <ul>
              {order.items.map((item) => (
                <li key={item.id}>
                  <span>
                    {item.inCart} × {item.name}
                  </span>
                  <span>Rs {item.price * item.inCart}</span>
                </li>
              ))}
              <li className="receipt-total">
                <span>Total</span>
                <span>Rs {order.total}</span>
              </li>
            </ul>
            <p className="receipt-note">
              Sabz Plants is a practice shop: nothing is sent and nothing is charged.
            </p>
            <button type="button" className="button button-navy" onClick={close}>
              Back to the shop
            </button>
          </div>
        )}

        {!order && items.length === 0 && (
          <div className="drawer-empty">
            <img src={EMPTY_POT} alt="" />
            <p>Your cart is empty</p>
            <button type="button" className="button button-navy" onClick={close}>
              Keep looking
            </button>
          </div>
        )}

        {!order && items.length > 0 && (
          <>
            <ul className="lines">
              {items.map((item) => (
                <li key={item.id} className="line">
                  <img src={item.image} alt="" />
                  <div>
                    <p className="line-name">{item.name}</p>
                    <p className="line-price">Rs {item.price} each</p>
                    <div className="stepper">
                      <button
                        type="button"
                        aria-label={`One ${item.name} less`}
                        onClick={() => removeOne(item)}
                      >
                        −
                      </button>
                      <span aria-live="polite">{item.inCart}</span>
                      <button
                        type="button"
                        aria-label={`One ${item.name} more`}
                        aria-disabled={item.inCart >= item.stock}
                        onClick={() => onChangeQuantity(item, 1)}
                      >
                        +
                      </button>
                    </div>
                  </div>
                  <div className="line-end">
                    <p className="line-total">Rs {item.price * item.inCart}</p>
                    <button
                      type="button"
                      className="link-button"
                      aria-label={`Remove ${item.name}`}
                      onClick={() => removeAll(item)}
                    >
                      Remove
                    </button>
                  </div>
                </li>
              ))}
            </ul>
            <div className="drawer-bottom">
              <p className="drawer-total" aria-live="polite" aria-atomic="true">
                <span>Total</span>
                <span>Rs {total}</span>
              </p>
              <button type="button" className="button button-amber button-large" onClick={placeOrder}>
                Place order
              </button>
            </div>
          </>
        )}
      </div>
    </dialog>
  )
}

export default CartDrawer
