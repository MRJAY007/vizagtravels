import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { site, waLink } from '../siteConfig.js'

const links = [['/', 'Home'], ['/packages', 'Packages'], ['/services', 'Services'], ['/about', 'About'], ['/contact', 'Contact']]

export default function Layout() {
  const { pathname } = useLocation()
  const [open, setOpen] = useState(false)
  useEffect(() => { setOpen(false); window.scrollTo(0, 0) }, [pathname])

  return (
    <>
      <header className={`nav ${pathname === '/' ? 'nav--over' : ''} ${open ? 'is-open' : ''}`}>
        <Link to="/" className="brand">{site.name}</Link>
    
<button
  type="button"
  className="burger"
  aria-label={open ? "Close navigation menu" : "Open navigation menu"}
  aria-expanded={open}
  aria-controls="menu"
  onClick={() => setOpen(!open)}
>
  {open ? "Close" : "Menu"}
</button>

        <nav id="menu" aria-label="Main">
          {links.map(([to, label]) => <NavLink key={to} to={to} end={to === '/'}>{label}</NavLink>)}
          <Link className="btn btn--sm" to="/contact">Plan your trip</Link>
        </nav>
      </header>
      <main><Outlet /></main>
      <footer className="dark foot">
        <div className="wrap foot__grid">
          <div>
            <p className="brand">{site.name}</p>
            <p>{site.address}</p>
          </div>
          <div>
            <p><a href={`tel:${site.phone.replace(/\s/g, '')}`}>{site.phone}</a></p>
            <p><a href={waLink()}>WhatsApp</a></p>
            <p><a href={site.instagram} target="_blank" rel="noreferrer">Instagram</a></p>
          </div>
          <div>
            {links.slice(1).map(([to, label]) => <p key={to}><Link to={to}>{label}</Link></p>)}
          </div>
        </div>
        <p className="wrap foot__copy">&copy; {new Date().getFullYear()} {site.name}</p>
      </footer>
      <a className="wa" href={waLink('Hi, I would like to plan a trip.')} target="_blank" rel="noreferrer">WhatsApp us</a>
    </>
  )
}