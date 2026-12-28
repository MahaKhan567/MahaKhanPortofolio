import { useState } from 'react'
import { Linkedin, Mail, Phone, Send } from 'lucide-react'
import { portfolio } from '../data/portfolio'
import SectionHeading from './SectionHeading'

const initialForm = { name: '', email: '', message: '' }

export default function Contact() {
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('')

  const updateField = (event) => {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
    setErrors((current) => ({ ...current, [name]: undefined }))
    setStatus('')
  }

  const validate = () => {
    const nextErrors = {}
    if (!form.name.trim()) nextErrors.name = 'Please enter your name.'
    if (!form.email.trim()) {
      nextErrors.email = 'Please enter your email.'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      nextErrors.email = 'Please enter a valid email address.'
    }
    if (!form.message.trim()) nextErrors.message = 'Please enter a message.'
    return nextErrors
  }

  const submit = (event) => {
    event.preventDefault()
    const nextErrors = validate()
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      setStatus('')
      return
    }

    const subject = encodeURIComponent(`Portfolio enquiry from ${form.name}`)
    const body = encodeURIComponent(`${form.message}\n\nFrom: ${form.name}\nEmail: ${form.email}`)
    setStatus('Opening your email app… If it does not open, use the direct email link.')
    window.location.href = `mailto:${portfolio.email}?subject=${subject}&body=${body}`
  }

  return (
    <section id="contact" className="section-shell bg-white/[0.018]">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeading
          eyebrow="Contact"
          title="Let’s build something dependable."
          description="For full-stack development opportunities, internships, or project conversations."
        />

        <div className="mt-14 grid gap-10 lg:grid-cols-[.85fr_1.15fr] lg:gap-16">
          <div>
            <p className="font-display text-3xl leading-snug">The quickest way to reach me is by email.</p>
            <div className="mt-9 grid gap-3">
              <a href={`mailto:${portfolio.email}`} className="contact-link">
                <Mail size={19} />
                <span>
                  <small>Email</small>
                  {portfolio.email}
                </span>
              </a>
              <a href={`tel:${portfolio.phoneHref}`} className="contact-link">
                <Phone size={19} />
                <span>
                  <small>Phone</small>
                  {portfolio.phone}
                </span>
              </a>
              <a href={portfolio.linkedin} target="_blank" rel="noreferrer" className="contact-link">
                <Linkedin size={19} />
                <span>
                  <small>LinkedIn</small>
                  maha-khan-62b084280
                </span>
              </a>
            </div>
          </div>

          <form onSubmit={submit} noValidate className="glass-panel rounded-[2rem] p-6 md:p-8">
            <div className="grid gap-5 md:grid-cols-2">
              <label className="form-field">
                <span>Name</span>
                <input
                  name="name"
                  value={form.name}
                  onChange={updateField}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'name-error' : undefined}
                  autoComplete="name"
                />
                {errors.name && <small id="name-error" className="form-error">{errors.name}</small>}
              </label>
              <label className="form-field">
                <span>Email</span>
                <input
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={updateField}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'email-error' : undefined}
                  autoComplete="email"
                />
                {errors.email && <small id="email-error" className="form-error">{errors.email}</small>}
              </label>
            </div>
            <label className="form-field mt-5">
              <span>Message</span>
              <textarea
                name="message"
                rows="5"
                value={form.message}
                onChange={updateField}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? 'message-error' : undefined}
              />
              {errors.message && <small id="message-error" className="form-error">{errors.message}</small>}
            </label>
            <button type="submit" className="button mt-6 w-full justify-center">
              Open email app
              <Send size={17} />
            </button>
            <p className="mt-4 text-center text-xs text-white/40" role="status" aria-live="polite">
              {status || 'This form opens your email app; it does not submit data to a server.'}
            </p>
          </form>
        </div>
      </div>
    </section>
  )
}
