import PackageGrid from '../components/PackageGrid.jsx'

export default function Packages() {
  return (
    <section>
      <div className="wrap">
        <div className="head">
          <h1>Tours and packages</h1>
          <p>Every package includes the travel. Rooms, food and a guide are listed on each one. Prices can change by season and group size.</p>
        </div>
        <PackageGrid />
      </div>
    </section>
  )
}
