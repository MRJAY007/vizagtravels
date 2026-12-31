import Photo from './Photo.jsx'
import { packages, waLink } from '../siteConfig.js'

export default function PackageGrid({ items = packages }) {
  return (
    <ul className="pkgs">
      {items.map((p) => (
        <li key={p.id} className="pkg">
          <div>
            <h3>{p.name}</h3>
            <p className="pkg__price">from <b>&#8377;{p.price.toLocaleString('en-IN')}</b> {p.unit}</p>
            {p.sample && <p className="note">Sample package. Details to be confirmed.</p>}
            <dl>
              <div><dt>Route</dt><dd>{p.route}</dd></div>
              <div><dt>Duration</dt><dd>{p.days}</dd></div>
              <div><dt>Group</dt><dd>{p.group}</dd></div>
              <div><dt>Included</dt><dd>{p.includes.join(', ')}</dd></div>
            </dl>
            <a className="btn" href={waLink(`Hi, I am interested in the ${p.name} package.`)} target="_blank" rel="noreferrer">Ask on WhatsApp</a>
          </div>
          <Photo name={p.photo} alt={p.route} />
        </li>
      ))}
    </ul>
  )
}
