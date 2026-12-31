import { Link } from 'react-router-dom'
import Hero from '../components/Hero.jsx'
import Photo from '../components/Photo.jsx'
import PackageGrid from '../components/PackageGrid.jsx'
import EnquiryForm from '../components/EnquiryForm.jsx'
import { destinations, services, reasons, reviews, site } from '../siteConfig.js'

export default function Home() {
  return (
    <>
      <Hero />
      <section className="dark">
        <div className="wrap">
          <div className="head">
            <h2>Featured packages</h2>
            <p>Fixed prices, with rooms, food, a guide and travel in our own cars. Tap a package to ask about it on WhatsApp.</p>
          </div>
          <PackageGrid />
        </div>
      </section>
      <section>
        <div className="wrap">
          <div className="head">
            <h2>Where we take you</h2>
            <p>Hills, caves and beaches within reach of Visakhapatnam.</p>
          </div>
          <ul className="dests">
            {destinations.map((d) => (
              <li key={d.name}>
                <Link className="dest" to={`/contact?destination=${encodeURIComponent(d.name)}`} aria-label={`Enquire about ${d.name}`}>
                  <Photo name={d.photo} alt="" />
                  <span className="dest__name">{d.name}</span>
                  <span className="dest__go" aria-hidden="true">&rarr;</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="tint">
        <div className="wrap">
          <div className="head"><h2>What we handle</h2><p>Everything between your hotel door and the viewpoint.</p></div>
          <ul className="rows">
            {services.map((s) => <li key={s.name}><h3>{s.name}</h3><p>{s.text}</p></li>)}
          </ul>
        </div>
      </section>
      <section>
        <div className="wrap">
          <h2 className="mb">Why people book with us</h2>
          <div className="cols">
            {reasons.map((r) => <div key={r.t}><h3>{r.t}</h3><p>{r.d}</p></div>)}
          </div>
        </div>
      </section>
      <section className="dark">
        <div className="wrap">
          <h2 className="mb">From our guests</h2>
          <p className="note">Sample text. Replace with real reviews.</p>
          <div className="quotes">
            {reviews.map((r) => <figure key={r.quote}><blockquote>{r.quote}</blockquote><figcaption>{r.who}</figcaption></figure>)}
          </div>
        </div>
      </section>
      <section>
        <div className="wrap split">
          <div>
            <h2>Tell us where you want to go</h2>
            <p className="lead">Send your dates and group size. We will reply with a plan and a price.</p>
            <p>{site.phone}</p>
          </div>
          <EnquiryForm />
        </div>
      </section>
    </>
  )
}
