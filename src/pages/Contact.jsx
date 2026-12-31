import EnquiryForm from '../components/EnquiryForm.jsx'
import { site, waLink } from '../siteConfig.js'

export default function Contact() {
  return (
    <section>
      <div className="wrap split">
        <div>
          <h1>Plan your trip</h1>
          <p className="lead">Fill in the form or message us directly. We reply with a plan and a price.</p>
          <p><a href={`tel:${site.phone.replace(/\s/g, '')}`}>{site.phone}</a></p>
          <p><a href={waLink()} target="_blank" rel="noreferrer">WhatsApp</a></p>
          <p><a href={site.instagram} target="_blank" rel="noreferrer">Instagram</a></p>
          <p>{site.address}</p>
        </div>
        <EnquiryForm />
      </div>
    </section>
  )
}
