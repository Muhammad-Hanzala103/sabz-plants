// ProductCard: shows one product's image, name and price.
function ProductCard({ name, price, image }) {
  return (
    <article className="card">
      <img className="card-image" src={image} alt={name} />
      <h2>{name}</h2>
      <p className="price">Rs {price}</p>
    </article>
  )
}

export default ProductCard
