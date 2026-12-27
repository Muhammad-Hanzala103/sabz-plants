import { useState } from 'react'

// ProductCard: shows one product with its stock message, details button and "Add to cart" button.
function ProductCard({ name, price, image, stock, description, care, inCart, onAdd }) {
  // Every card has its own state, so opening one never opens another.
  const [showDetails, setShowDetails] = useState(false)
  const allInCart = inCart >= stock

  return (
    <article className={stock === 0 ? 'card card-out' : 'card'}>
      <div className="card-photo">
        <img src={image} alt={name} loading="lazy" />
        {inCart > 0 && <p className="card-badge">{inCart} in cart</p>}
      </div>

      <div className="card-body">
        <div className="card-title">
          <h3>{name}</h3>
          <p className="price">Rs {price}</p>
        </div>

        {stock === 0 && <p className="stock stock-out">Out of Stock</p>}
        {stock >= 1 && stock <= 4 && <p className="stock stock-low">Only {stock} left</p>}

        {showDetails && (
          <div className="details">
            <p>{description}</p>
            {care && (
              <dl>
                <dt>Light</dt>
                <dd>{care.light}</dd>
                <dt>Water</dt>
                <dd>{care.water}</dd>
              </dl>
            )}
          </div>
        )}

        <div className="card-buttons">
          <button
            type="button"
            className="button button-quiet"
            aria-expanded={showDetails}
            onClick={() => setShowDetails(!showDetails)}
          >
            {showDetails ? 'Hide details' : 'Show details'}
          </button>
          {stock > 0 && (
            <button
              type="button"
              className="button button-amber add-button"
              disabled={allInCart}
              onClick={onAdd}
            >
              {allInCart ? 'All in your cart' : 'Add to cart'}
            </button>
          )}
        </div>
      </div>
    </article>
  )
}

export default ProductCard
