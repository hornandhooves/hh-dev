import { useState } from 'react'
import { company, services } from '../content.js'

// No form service is connected: the form prepares an email for the visitor to send.
function compose(form) {
  const d = new FormData(form)
  const needs = d.getAll('need').join(', ') || 'Not sure yet'
  const body = [
    `Name: ${d.get('name')}`,
    `Email: ${d.get('email')}`,
    `Company: ${d.get('company') || '-'}`,
    `Looking for: ${needs}`,
    `Timing: ${d.get('timing')}`,
    `Budget: ${d.get('budget') || '-'}`,
    '',
    d.get('message'),
  ].join('\n')
  return { subject: `Project inquiry from ${d.get('name')}`, body }
}

export default function Contact() {
  const [draft, setDraft] = useState(null)
  const [copied, setCopied] = useState(false)

  function onSubmit(event) {
    event.preventDefault()
    const next = compose(event.currentTarget)
    setDraft(next)
    setCopied(false)
    window.location.href = `mailto:${company.email}?subject=${encodeURIComponent(next.subject)}&body=${encodeURIComponent(next.body)}`
  }

  return (
    <section className="wrap section split contact">
      <div className="intro">
        <h1>Start a project</h1>
        <p className="lead">Tell us what you are working on. Rough answers are fine, and napkin sketches count.</p>
        <p>Prefer to write your own email? Reach us at <a href={`mailto:${company.email}`}>{company.email}</a>.</p>
      </div>
      <form onSubmit={onSubmit}>
        <label>Your name<input name="name" autoComplete="name" required /></label>
        <label>Email<input name="email" type="email" autoComplete="email" required /></label>
        <label>Company (optional)<input name="company" autoComplete="organization" /></label>
        <fieldset>
          <legend>What do you need?</legend>
          {services.map((s) => (
            <label className="check" key={s.id}><input type="checkbox" name="need" value={s.name} />{s.name}</label>
          ))}
        </fieldset>
        <label>Tell us about it<textarea name="message" rows="5" required /></label>
        <label>When would you like to start?
          <select name="timing">
            <option>Not sure yet</option><option>As soon as possible</option>
            <option>In 1 to 3 months</option><option>Later than 3 months</option>
          </select>
        </label>
        <label>Approximate budget (optional)<input name="budget" /></label>
        <noscript><p>This form needs JavaScript. Please email us instead.</p></noscript>
        <button className="button">Open email draft</button>
        <p>Your email app opens with these answers filled in. Nothing reaches us until you press send there.</p>
        {draft && (
          <div className="fallback" role="status">
            <p>Did nothing open? Copy your message and email it to {company.email}.</p>
            <button type="button" className="button" onClick={() => navigator.clipboard.writeText(draft.body).then(() => setCopied(true))}>
              {copied ? 'Copied' : 'Copy message'}
            </button>
          </div>
        )}
      </form>
    </section>
  )
}
