import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Photo from './Photo.jsx'
import heroVideo from '../assets/videos/vizag-hero.mp4'
import { slides } from '../siteConfig.js'

const reduced = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

export default function Hero() {
  const [i, setI] = useState(0)
  const [paused, setPaused] = useState(reduced)
  const n = slides.length
  useEffect(() => {
    if (paused) return
    const t = setInterval(() => setI((x) => (x + 1) % n), 10000)
    return () => clearInterval(t)
  }, [paused, n])
  const go = (d) => setI((x) => (x + d + n) % n)

  return (
    <section className="hero" aria-roledescription="carousel" aria-label="Featured trips"
      onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(reduced)}
      onFocus={() => setPaused(true)} onBlur={() => setPaused(reduced)}>
      <h1 className="sr">Vizag Travels: tours, rooms and food from Visakhapatnam</h1>
      {slides.map((s, k) => (
        <div key={s.photo} className={`slide ${k === i ? 'on' : ''}`} role="group" aria-label={`Slide ${k + 1} of ${n}`}>
         {k === 0 ? (
  <video
    className="hero__video"
    autoPlay
    muted
    loop
    playsInline
    preload="auto"
  >
   <source src={heroVideo} type="video/mp4" />
  </video>
) : (
  <Photo name={s.photo} alt="" eager={false} />
)}
          <div className="slide__txt">
            <h2>{s.title}</h2>
            <p>{s.text}</p>
            <Link className="btn btn--light" to="/packages">See packages</Link>
          </div>
        </div>
      ))}
      <div className="hero__ctl">
        <button className="round" onClick={() => go(-1)} aria-label="Previous slide">&larr;</button>
        <div className="dots">
          {slides.map((s, k) => (
            <button key={s.photo} className={k === i ? 'on' : ''} onClick={() => setI(k)} aria-label={`Go to slide ${k + 1}`} aria-current={k === i} />
          ))}
        </div>
        <button className="round" onClick={() => go(1)} aria-label="Next slide">&rarr;</button>
      </div>
    </section>
  )
}
