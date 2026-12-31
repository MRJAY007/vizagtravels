import { Link } from 'react-router-dom'
import { services } from '../siteConfig.js'

export default function Services() {
  return (
    <section>
      <div className="wrap">
        <div className="head">
          <h1>Services</h1>
          <p>We are a travel agency in Visakhapatnam with our own cars. Here is what we arrange.</p>
        </div>
        <ul className="rows">
          {services.map((s) => <li key={s.name}><h3>{s.name}</h3><p>{s.text}</p></li>)}
        </ul>
        <p className="after"><Link className="btn" to="/contact">Plan your trip</Link></p>
      </div>
    </section>
  )
}
