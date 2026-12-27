import { useState } from 'react'

// ProductCard: shows one product with its stock message, details button and "Add to cart" button.
function ProductCard({ name, price, image, stock, description, onAdd }) {
  // Every card has its own state, so opening one never opens another.
  const [showDetails, setShowDetails] = useState(false)

  return (
    <article className="card">
      <img className="card-image" src={image} alt={name} />
      <div className="card-body">
        <h2>{name}</h2>
        <p className="price">Rs {price}</p>

        {stock === 0 && <p className="stock stock-out">Out of Stock</p>}
        {stock >= 1 && stock <= 4 && <p className="stock stock-low">Only {stock} left</p>}

        {showDetails && <p className="description">{description}</p>}

        <div className="card-buttons">
          <button
            type="button"
            className="details-button"
            aria-expanded={showDetails}
            onClick={() => setShowDetails(!showDetails)}
          >
            {showDetails ? 'Hide details' : 'Show details'}
          </button>
          {stock > 0 && (
            <button type="button" className="add-button" onClick={onAdd}>
              Add to cart
            </button>
          )}
        </div>
      </div>
    </article>
  )
}

export default ProductCard
