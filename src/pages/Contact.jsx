import { useState } from 'react'
import { contact } from '../data.js'

export default function Contact() {
  const [f, setF] = useState({ name: '', email: '', message: '' })
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })
  const submit = (e) => {
    e.preventDefault()
    const body = `${f.message}\n\n${f.name}\n${f.email}`
    window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent('Enquiry from ' + f.name)}&body=${encodeURIComponent(body)}`
  }
  return (
    <>
      <div className="page-head">
        <h1>Contact us</h1>
        <p>Tell us what you need and we will reply by email.</p>
      </div>
      <section>
        <div className="wrap grid">
          <div>
            <dl>
              <div><dt>Email</dt><dd><a href={`mailto:${contact.email}`}>{contact.email}</a></dd></div>
              <div><dt>Phone</dt><dd><a href={`tel:${contact.phone.replace(/\s/g, '')}`}>{contact.phone}</a></dd></div>
              <div><dt>Office</dt><dd>{contact.address}</dd></div>
              <div><dt>Website</dt><dd>{contact.web}</dd></div>
            </dl>
          </div>
          <form onSubmit={submit}>
            <label>Your name<input required value={f.name} onChange={set('name')} autoComplete="name" /></label>
            <label>Email address<input required type="email" value={f.email} onChange={set('email')} autoComplete="email" /></label>
            <label>How can we help?<textarea required value={f.message} onChange={set('message')} /></label>
            <button className="link" type="submit">Send message</button>
            <p className="note">This opens your email app with the message ready to send.</p>
          </form>
        </div>
      </section>
    </>
  )
}
