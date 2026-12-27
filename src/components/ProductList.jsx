import { useRef, useState } from 'react'
import ProductCard from './ProductCard'

const SORTS = {
  featured: { label: 'Featured', compare: () => 0 },
  low: { label: 'Price: low to high', compare: (a, b) => a.price - b.price },
  high: { label: 'Price: high to low', compare: (a, b) => b.price - a.price },
  name: { label: 'Name: A to Z', compare: (a, b) => a.name.localeCompare(b.name) },
}

// ProductList: searches, filters and sorts the products and shows one card for each.
function ProductList({ products, onAdd }) {
  const searchField = useRef(null)
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')
  const [sort, setSort] = useState('featured')

  const categories = ['All', ...new Set(products.map((product) => product.category).filter(Boolean))]

  const visible = products
    .filter((product) => category === 'All' || product.category === category)
    .filter(({ name, category, description }) =>
      `${name} ${category} ${description}`.toLowerCase().includes(search.trim().toLowerCase()),
    )
    .sort(SORTS[sort].compare)

  function resetFilters() {
    setSearch('')
    setCategory('All')
    searchField.current.focus()
  }

  return (
    <section className="products" id="products" aria-labelledby="collection-title">
      <h2 id="collection-title">The collection</h2>

      <div className="toolbar">
        <div className="chips" role="group" aria-label="Category">
          {categories.map((name) => (
            <button
              key={name}
              type="button"
              className="chip"
              aria-pressed={name === category}
              onClick={() => setCategory(name)}
            >
              {name}
            </button>
          ))}
        </div>
        <input
          ref={searchField}
          type="search"
          placeholder="Search"
          aria-label="Search products"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
        <select
          aria-label="Sort products"
          value={sort}
          onChange={(event) => setSort(event.target.value)}
        >
          {Object.entries(SORTS).map(([key, { label }]) => (
            <option key={key} value={key}>
              {label}
            </option>
          ))}
        </select>
      </div>

      <p className="product-count" aria-live="polite">
        Showing {visible.length} products
      </p>

      {visible.length === 0 ? (
        <div className="no-results">
          <p>Nothing here matches your search.</p>
          <button type="button" className="button button-navy" onClick={resetFilters}>
            Show all products
          </button>
        </div>
      ) : (
        // The class tells the CSS how many cards would be left over in rows of three.
        <div className={`grid left-over-${visible.length % 3}`}>
          {visible.map((product) => (
            <ProductCard
              key={product.id}
              name={product.name}
              price={product.price}
              image={product.image}
              stock={product.stock}
              description={product.description}
              care={product.care}
              inCart={product.inCart}
              onAdd={() => onAdd(product)}
            />
          ))}
        </div>
      )}
    </section>
  )
}

export default ProductList
