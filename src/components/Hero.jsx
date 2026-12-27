// Hero: the large opening with a photo and a button that leads to the products.
function Hero() {
  return (
    <section className="hero">
      <div className="hero-text">
        <h2>Plants that forgive a busy week.</h2>
        <p>Hardy leaves, small cacti and one good pot, picked for homes with little time and mixed light.</p>
        <a className="button button-amber" href="#products">
          See the plants
        </a>
      </div>
      <img
        src="https://live.staticflickr.com/65535/51441523787_63871249fe_b.jpg"
        alt="Three succulents in white pots on a marble table"
      />
    </section>
  )
}

export default Hero
