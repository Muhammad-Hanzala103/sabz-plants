import { useState } from 'react'

const LIGHTS = [
  {
    key: 'low',
    label: 'Dim corner',
    hint: 'You switch on a lamp to read',
    tip: 'Every leaf needs some daylight. Give each plant a week by the window now and then.',
  },
  {
    key: 'bright',
    label: 'Bright room',
    hint: 'Daylight, but no sun on the leaves',
    tip: 'Keep a hand of space between leaves and glass. Windows get cold at night.',
  },
  {
    key: 'sunny',
    label: 'Sunny window',
    hint: 'Sun for several hours a day',
    tip: 'Move a new plant into the sun over a week or two, so that its leaves do not burn.',
  },
]

// PlantFinder: suggests plants for the light the visitor has at home.
function PlantFinder({ products, onAdd }) {
  const [light, setLight] = useState('bright')
  const { label: chosen, tip } = LIGHTS.find(({ key }) => key === light)
  const matches = products.filter((product) => product.care?.light.includes(light))

  return (
    <section className="finder" id="finder">
      <div className="finder-question">
        <h2>How much light does your room get?</h2>
        <div className="finder-options" role="group" aria-label="Light in your room">
          {LIGHTS.map(({ key, label, hint }) => (
            <button
              key={key}
              type="button"
              className="finder-option"
              aria-pressed={key === light}
              onClick={() => setLight(key)}
            >
              <span className="finder-label">{label}</span>
              <span className="finder-hint">{hint}</span>
            </button>
          ))}
        </div>
      </div>

      <p className="hidden-text" aria-live="polite">
        {chosen}: {matches.length} plants suit this light
      </p>

      {/* The key restarts the entrance animation when the answer changes. */}
      <ul className="finder-results" key={light} aria-label="Plants that suit this light">
        {matches.map((plant) => {
          const allInCart = plant.inCart >= plant.stock
          return (
            <li key={plant.id}>
              <img src={plant.image} alt="" loading="lazy" />
              <h3>{plant.name}</h3>
              <p>Water: {plant.care.water.toLowerCase()}</p>
              <button
                type="button"
                className="button button-amber"
                aria-disabled={allInCart}
                onClick={() => onAdd(plant)}
              >
                {allInCart ? 'All in your cart' : `Add for Rs ${plant.price}`}{' '}
                <span className="hidden-text">{plant.name}</span>
              </button>
            </li>
          )
        })}
        {/* The tip fills the place that is left in a row of three. */}
        {matches.length < 3 && <li className="finder-tip">{tip}</li>}
      </ul>
    </section>
  )
}

export default PlantFinder
