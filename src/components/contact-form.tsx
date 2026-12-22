"use client"

import { useState, type FormEvent } from 'react'
import { Check, Send } from 'lucide-react'

export function ContactForm() {
  const [sent, setSent] = useState(false)

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setSent(true)
    event.currentTarget.reset()
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="form-row">
        <label>Name<input name="name" type="text" placeholder="Your name" required /></label>
        <label>Email<input name="email" type="email" placeholder="you@email.com" required /></label>
      </div>
      <label>Subject<input name="subject" type="text" placeholder="How can I help?" required /></label>
      <label>Message<textarea name="message" rows={5} placeholder="Tell me about your project..." required /></label>
      <button className="button button-primary submit-button" type="submit">Send Message <Send size={16} /></button>
      {sent && <p className="form-success" role="status"><Check size={15} /> Thanks! Your message is ready to be delivered.</p>}
    </form>
  )
}
