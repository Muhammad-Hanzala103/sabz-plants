import { useState } from 'react'

// ProductCard: shows one product with its stock message, details button and "Add to cart" button.
function ProductCard({ name, price, image, stock, description, care, inCart, onAdd }) {
  // Every card has its own state, so opening one never opens another.
  const [showDetails, setShowDetails] = useState(false)
  const allInCart = inCart >= stock

  return (
    <article className="card">
      <div className="card-photo">
        <img src={image} alt={name} loading="lazy" />
        {/* A new key restarts the small "pop" animation at every click. */}
        {inCart > 0 && (
          <p key={inCart} className="card-badge">
            {inCart} in cart
          </p>
        )}
        {stock === 0 && <p className="stock stock-out">Out of Stock</p>}
        {stock >= 1 && stock <= 4 && <p className="stock stock-low">Only {stock} left</p>}
      </div>

      <div className="card-text">
        <div className="card-title">
          <h3>{name}</h3>
          <p className="price">Rs {price}</p>
        </div>

        {/* The hidden name tells screen reader users which product a button belongs to. */}
        <div className="card-buttons">
          {stock > 0 && (
            <button
              type="button"
              className="button button-amber add-button"
              aria-disabled={allInCart}
              onClick={onAdd}
            >
              {allInCart ? 'All in your cart' : 'Add to cart'}{' '}
              <span className="hidden-text">{name}</span>
            </button>
          )}
          <button
            type="button"
            className="button button-quiet"
            aria-expanded={showDetails}
            onClick={() => setShowDetails(!showDetails)}
          >
            {showDetails ? 'Hide details' : 'Show details'}{' '}
            <span className="hidden-text">{name}</span>
          </button>
        </div>

        {showDetails && (
          <div className="details">
            <p>{description}</p>
            {care && <p>Water: {care.water.toLowerCase()}</p>}
          </div>
        )}
      </div>
    </article>
  )
}

export default ProductCard
