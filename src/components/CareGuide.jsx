// CareGuide: compares light, water and effort for every product that needs care.
function CareGuide({ products }) {
  const plants = products.filter((product) => product.care)

  return (
    <section className="care">
      <div className="care-intro">
        <h2>Which one suits your room?</h2>
        <p>Start with the light you have. Too much water harms these plants far more often than too little.</p>
      </div>
      <div className="care-table">
        <table>
          <thead>
            <tr>
              <th scope="col">Plant</th>
              <th scope="col">Light</th>
              <th scope="col">Water</th>
              <th scope="col">Effort</th>
            </tr>
          </thead>
          <tbody>
            {plants.map((plant) => (
              <tr key={plant.id}>
                <th scope="row">{plant.name}</th>
                <td data-label="Light">{plant.care.light}</td>
                <td data-label="Water">{plant.care.water}</td>
                <td data-label="Effort">{plant.care.level}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}

export default CareGuide
