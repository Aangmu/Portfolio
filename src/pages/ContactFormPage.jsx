// ContactFormPage.jsx – the contact form (the last page of the book).
//
// This form has no server. When submitted, it opens the visitor's email app
// with the message already written (a "mailto:" link) – addressed to the
// email in personalInfo.js. You can connect a free service like Formspree
// later to send messages directly.
//
// New React idea: CONTROLLED INPUTS. Each input shows a value from state,
// and every keystroke updates that state. React is the "single source of
// truth" for what's in the form.

import { useState } from 'react'
import { FiSend } from 'react-icons/fi'
import Button from '../components/common/Button.jsx'
import { personalInfo, isFilled } from '../data/personalInfo.js'

const emptyForm = { name: '', email: '', message: '' }

// Returns an object of error messages; empty object = no errors.
function validate(values) {
  const errors = {}
  if (!values.name.trim()) errors.name = 'Enter your name.'
  if (!/^\S+@\S+\.\S+$/.test(values.email)) errors.email = 'Enter a valid email address.'
  if (values.message.trim().length < 10) errors.message = 'Write at least a short message (10+ characters).'
  return errors
}

function ContactFormPage() {
  const [values, setValues] = useState(emptyForm)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // 'idle' | 'opened' | 'not-connected'

  // One handler for all three fields: the input's "name" says which one changed.
  function handleChange(event) {
    const { name, value } = event.target
    setValues((old) => ({ ...old, [name]: value })) // copy old values, replace one
    setErrors((old) => ({ ...old, [name]: undefined })) // clear that field's error
  }

  function handleSubmit(event) {
    event.preventDefault() // stop the browser reloading the page

    const newErrors = validate(values)
    setErrors(newErrors)
    if (Object.keys(newErrors).length > 0) return

    if (!isFilled(personalInfo.email)) {
      setStatus('not-connected')
      return
    }

    const subject = encodeURIComponent(`Portfolio message from ${values.name}`)
    const body = encodeURIComponent(`${values.message}\n\n— ${values.name} (${values.email})`)
    window.location.href = `mailto:${personalInfo.email}?subject=${subject}&body=${body}`
    setStatus('opened')
    setValues(emptyForm)
  }

  return (
    <div className="contact-form-page">
      <p className="page-label">Write to me</p>
      <h2 className="page-title">Send a message</h2>
      <div className="ornament-rule" aria-hidden="true" />

      {/* noValidate: we show our own friendly errors instead of the browser's */}
      <form className="contact-form" onSubmit={handleSubmit} noValidate>
        <div className="field">
          <label htmlFor="contact-name">Name</label>
          <input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            value={values.name}
            onChange={handleChange}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'contact-name-error' : undefined}
          />
          {errors.name && <p id="contact-name-error" className="field__error">{errors.name}</p>}
        </div>

        <div className="field">
          <label htmlFor="contact-email">Email</label>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            value={values.email}
            onChange={handleChange}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'contact-email-error' : undefined}
          />
          {errors.email && <p id="contact-email-error" className="field__error">{errors.email}</p>}
        </div>

        <div className="field">
          <label htmlFor="contact-message">Message</label>
          <textarea
            id="contact-message"
            name="message"
            rows={4}
            value={values.message}
            onChange={handleChange}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? 'contact-message-error' : undefined}
          />
          {errors.message && (
            <p id="contact-message-error" className="field__error">{errors.message}</p>
          )}
        </div>

        <Button type="submit" icon={FiSend}>
          Send message
        </Button>

        {/* role="status" makes screen readers read this out when it appears */}
        <p className="form-status" role="status">
          {status === 'opened' && 'Your email app should open with the message ready to send.'}
          {status === 'not-connected' && 'The form is not connected yet. Please use the links on the previous page.'}
        </p>
      </form>

    </div>
  )
}

export default ContactFormPage
