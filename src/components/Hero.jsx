// Hero: the large opening scene with a button that leads to the products.
function Hero() {
  return (
    <section className="hero">
      <div className="hero-photo">
        <img
          src="https://images.unsplash.com/photo-1736943991451-e1ab283645f8?auto=format&w=1600&q=80"
          alt="Eight green plants in cream pots, arranged on steps"
          fetchPriority="high"
        />
      </div>
      <div className="hero-copy">
        <h2>Plants that forgive a busy week.</h2>
        <p>Four easy plants and one good pot, for homes with little time and mixed light.</p>
        <div className="hero-links">
          <a className="button button-navy button-large" href="#products">
            See the collection
          </a>
          <a className="hero-link" href="#finder">
            Find a plant for your light
          </a>
        </div>
      </div>
    </section>
  )
}

export default Hero
