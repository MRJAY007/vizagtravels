import { useState } from 'react'
import { useForm } from '@formspree/react'
import { useSearchParams } from 'react-router-dom'
import { destinations, site, waLink } from '../siteConfig.js'

const FORM_ID = import.meta.env.VITE_FORMSPREE_FORM_ID
const today = new Date().toISOString().slice(0, 10)

function validate(v) {
  const e = {}
  if (!v.name.trim()) e.name = 'Enter your name.'
  if (!/^(\+?91[\s-]?)?[6-9]\d{9}$/.test(v.phone.replace(/[\s-]/g, ''))) e.phone = 'Enter a 10-digit Indian mobile number.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim())) e.email = 'Enter a valid email address.'
  if (!v.destination) e.destination = 'Choose a destination.'
  if (!v.date || v.date < today) e.date = 'Pick a travel date from today onwards.'
  const t = Number(v.travellers)
  if (!Number.isInteger(t) || t < 1 || t > 50) e.travellers = 'Enter 1 to 50 travellers.'
  return e
}

function Field({ label, name, error, full, children }) {
  return (
    <div className={`f ${full ? 'full' : ''}`}>
      <label htmlFor={name}>{label}</label>
      {children}
      {error && <p className="err" id={`${name}-err`}>{error}</p>}
    </div>
  )
}

function Form() {
  const [params] = useSearchParams()
  const [state, submit] = useForm(FORM_ID)
  const [errors, setErrors] = useState({})
  const [who, setWho] = useState('')
  const preset = params.get('destination')
  const names = destinations.map((d) => d.name)
  const p = (k) => ({ id: k, name: k, 'aria-invalid': !!errors[k], 'aria-describedby': errors[k] ? `${k}-err` : undefined })

  if (state.succeeded) {
    return (
      <div className="ok" role="status">
        <h3>Thank you, {who}.</h3>
        <p>We have your enquiry. {site.name} will contact you soon on the phone number you gave.</p>
        <p>In a hurry? <a href={waLink()}>Message us on WhatsApp</a>.</p>
      </div>
    )
  }

  const onSubmit = (e) => {
    e.preventDefault()
    if (state.submitting) return
    const data = new FormData(e.currentTarget)
    const errs = validate(Object.fromEntries(data))
    setErrors(errs)
    if (Object.keys(errs).length) return
    setWho(String(data.get('name')).trim())
    submit(data)
  }

  return (
    <form className="form" onSubmit={onSubmit} noValidate>
      <Field label="Full name" name="name" error={errors.name}><input {...p('name')} autoComplete="name" /></Field>
      <Field label="Phone" name="phone" error={errors.phone}><input {...p('phone')} type="tel" autoComplete="tel" /></Field>
      <Field label="Email" name="email" error={errors.email}><input {...p('email')} type="email" autoComplete="email" /></Field>
      <Field label="Destination" name="destination" error={errors.destination}>
        <select {...p('destination')} defaultValue={names.includes(preset) ? preset : ''}>
          <option value="" disabled>Choose one</option>
          {names.map((n) => <option key={n}>{n}</option>)}
          <option>Somewhere else</option>
        </select>
      </Field>
      <Field label="Travel date" name="date" error={errors.date}><input {...p('date')} type="date" min={today} /></Field>
      <Field label="Number of travellers" name="travellers" error={errors.travellers}><input {...p('travellers')} type="number" min="1" max="50" defaultValue="2" inputMode="numeric" /></Field>
      <Field label="Rooms and food" name="accommodation" full>
        <select {...p('accommodation')} defaultValue="Rooms and food included">
          <option>Rooms and food included</option>
          <option>Rooms only</option>
          <option>Travel only, no rooms</option>
          <option>Not sure yet</option>
        </select>
      </Field>
      <Field label="Anything else we should know" name="message" full><textarea {...p('message')} rows="4" /></Field>
      <input className="hp" type="text" name="_gotcha" tabIndex="-1" autoComplete="off" aria-hidden="true" />
      {state.errors && (
        <p className="bad full" role="alert">Your enquiry did not send. Check your connection and try again, or message us on <a href={waLink()}>WhatsApp</a>.</p>
      )}
      <div className="full">
        <button className="btn" type="submit" disabled={state.submitting}>{state.submitting ? 'Sending...' : 'Send enquiry'}</button>
      </div>
    </form>
  )
}

export default function EnquiryForm() {
  if (!FORM_ID) {
    return (
      <div className="bad" role="alert">
        <p>The enquiry form is not connected yet. Add your Formspree form ID to a .env file (see README), then restart the dev server.</p>
        <p><a href={waLink()}>Message us on WhatsApp</a> in the meantime.</p>
      </div>
    )
  }
  return <Form />
}
