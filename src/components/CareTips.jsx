// CareTips: three habits that keep the plants of this shop healthy.
function CareTips() {
  return (
    <section className="tips">
      <img
        src="https://images.unsplash.com/photo-1739458185528-8dd6192fd418?auto=format&w=1000&q=75"
        alt="Succulents in cream and green pots on wooden stools"
        loading="lazy"
      />
      <div className="tips-text">
        <h2>Three habits, and they live for years.</h2>
        <dl>
          <dt>Feel the soil before you water</dt>
          <dd>Push a finger in. If it comes out damp, wait. Most house plants die of too much water.</dd>
          <dt>Empty the saucer</dt>
          <dd>Roots that stand in water rot within days. Pour away what is left after half an hour.</dd>
          <dt>Turn the pot a little each week</dt>
          <dd>Leaves reach for the window. A quarter turn keeps the plant straight and full.</dd>
        </dl>
      </div>
    </section>
  )
}

export default CareTips
