// ProductCard: shows one product and passes "Add to cart" clicks up to App.
function ProductCard({ name, price, image, onAdd }) {
  return (
    <article className="card">
      <img className="card-image" src={image} alt={name} />
      <h2>{name}</h2>
      <p className="price">Rs {price}</p>
      <button type="button" className="add-button" onClick={onAdd}>
        Add to cart
      </button>
    </article>
  )
}

export default ProductCard
