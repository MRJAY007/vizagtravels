import Photo from '../components/Photo.jsx'
import { Link } from 'react-router-dom'

// TODO: replace this text with your own story (when you started, who you are).
export default function About() {
  return (
    <section>
      <div className="wrap split">
        <div>
          <h1>About Vizag Travels</h1>
          <p className="lead">We are a travel agency in Visakhapatnam. We run trips to Araku, Lambasingi and the hills around them.</p>
          <p>Each package covers rooms, meals, a local guide and travel in our own cars, so the price you are quoted is the price of the trip. Most of our guests find us on Instagram, where we post reels from the trips.</p>
          <p className="after"><Link className="btn" to="/packages">See packages</Link></p>
        </div>
        <Photo name="about" alt="The Vizag Travels team on a trip" className="tall" />
      </div>
    </section>
  )
}
