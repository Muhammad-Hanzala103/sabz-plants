import ProductCard from './ProductCard'

// ProductList: shows how many products there are and one card for each.
function ProductList({ products, onAdd }) {
  return (
    <main className="products">
      <p className="product-count">Showing {products.length} products</p>
      <div className="grid">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            name={product.name}
            price={product.price}
            image={product.image}
            stock={product.stock}
            description={product.description}
            onAdd={() => onAdd(product)}
          />
        ))}
      </div>
    </main>
  )
}

export default ProductList
