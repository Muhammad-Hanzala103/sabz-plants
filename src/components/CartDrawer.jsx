// CartDrawer: slides in from the side and lets the visitor change each quantity.
function CartDrawer({ ref, items, total, onChangeQuantity, onRemove }) {
  const close = () => ref.current.close()

  // A click on the dialog itself, not on its content, is a click on the backdrop.
  function closeOnBackdrop(event) {
    if (event.target === event.currentTarget) close()
  }

  return (
    <dialog ref={ref} className="drawer" aria-labelledby="drawer-title" onClick={closeOnBackdrop}>
      <div className="drawer-content">
        <div className="drawer-top">
          <h2 id="drawer-title">Your cart</h2>
          <button type="button" className="button button-quiet" onClick={close}>
            Close
          </button>
        </div>

        {items.length === 0 ? (
          <p className="drawer-empty">Your cart is empty</p>
        ) : (
          <>
            <ul className="lines">
              {items.map((item) => (
                <li key={item.id} className="line">
                  <img src={item.image} alt="" />
                  <div className="line-info">
                    <p className="line-name">{item.name}</p>
                    <p>Rs {item.price} each</p>
                    <div className="stepper">
                      <button
                        type="button"
                        aria-label={`One ${item.name} less`}
                        onClick={() => onChangeQuantity(item, -1)}
                      >
                        −
                      </button>
                      <span>{item.quantity}</span>
                      <button
                        type="button"
                        aria-label={`One ${item.name} more`}
                        disabled={item.quantity >= item.stock}
                        onClick={() => onChangeQuantity(item, 1)}
                      >
                        +
                      </button>
                    </div>
                  </div>
                  <div className="line-end">
                    <p className="line-total">Rs {item.price * item.quantity}</p>
                    <button
                      type="button"
                      className="link-button"
                      aria-label={`Remove ${item.name}`}
                      onClick={() => onRemove(item)}
                    >
                      Remove
                    </button>
                  </div>
                </li>
              ))}
            </ul>
            <p className="drawer-total">
              <span>Total</span>
              <span>Rs {total}</span>
            </p>
          </>
        )}
      </div>
    </dialog>
  )
}

export default CartDrawer
