'use client'

import { useState } from 'react'
import { MapPin, Phone, Mail, Clock } from 'lucide-react'
import { supabase } from '@/lib/supabase'

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '', email: '', phone: '', subject: '', message: '',
  })
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState('')

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitting(true)
    setError('')
    try {
      await supabase.from('contact_submissions').insert([{
        name: formData.name, email: formData.email, phone: formData.phone,
        subject: formData.subject, message: formData.message,
      }])
      setSubmitted(true)
      setTimeout(() => {
        setSubmitted(false)
        setFormData({ name: '', email: '', phone: '', subject: '', message: '' })
      }, 5000)
    } catch {
      setError('Something went wrong. Please call us directly on 079 705 0912.')
    }
    setSubmitting(false)
  }

  return (
    <div className="pt-16 min-h-screen bg-white">

      {/* Header */}
      <section className="bg-neutral-900 py-20 overflow-hidden relative">
        <div className="absolute inset-0 bg-grid-dark opacity-50" />
        <div className="absolute inset-0 bg-red-glow" />
        <div className="absolute left-0 top-0 bottom-0 w-1 bg-brand-red" />
        <div className="relative max-w-7xl mx-auto px-8">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-10 h-0.5 bg-brand-red" />
            <span className="section-label">Reach Out</span>
          </div>
          <h1 className="font-display font-900 text-6xl md:text-7xl text-white uppercase leading-none mb-4">
            Get In <span className="text-brand-red">Touch</span>
          </h1>
          <p className="text-neutral-400 text-lg max-w-xl leading-relaxed font-light">
            Questions about a vehicle, want to sell yours, or just need directions?
            We are here — no pressure, straight answers.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">

            {/* Info */}
            <div>
              <h2 className="font-display font-700 text-2xl text-neutral-900 uppercase tracking-wide mb-8">
                Contact Information
              </h2>
              <div className="space-y-6 mb-12">
                {[
                  {
                    Icon: MapPin,
                    title: 'Address',
                    content: (
                      <p className="text-neutral-500 text-sm leading-relaxed font-light">
                        Stevebantu Biko No74<br />
                        Witbank Klepfontein<br />
                        Witbank, Mpumalanga
                      </p>
                    ),
                  },
                  {
                    Icon: Phone,
                    title: 'Phone',
                    content: <a href="tel:0797050912" className="text-neutral-500 text-sm hover:text-brand-red transition-colors font-light">079 705 0912</a>,
                  },
                  {
                    Icon: Mail,
                    title: 'Email',
                    content: <a href="mailto:info@kk-motors.co.za" className="text-neutral-500 text-sm hover:text-brand-red transition-colors font-light">info@kk-motors.co.za</a>,
                  },
                  {
                    Icon: Clock,
                    title: 'Business Hours',
                    content: (
                      <p className="text-neutral-500 text-sm leading-relaxed font-light">
                        Monday – Friday: 8:00 AM – 5:30 PM<br />
                        Saturday: 9:00 AM – 3:00 PM<br />
                        Sunday: Closed
                      </p>
                    ),
                  },
                ].map(({ Icon, title, content }) => (
                  <div key={title} className="flex items-start gap-4 group">
                    <div className="w-10 h-10 bg-brand-red/10 flex items-center justify-center flex-shrink-0 group-hover:bg-brand-red transition-colors">
                      <Icon className="w-5 h-5 text-brand-red group-hover:text-white transition-colors" />
                    </div>
                    <div>
                      <h3 className="font-display font-700 text-neutral-900 text-sm uppercase tracking-wide mb-1">{title}</h3>
                      {content}
                    </div>
                  </div>
                ))}
              </div>

              {/* Map */}
              <div className="overflow-hidden border border-neutral-200 h-64">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3580.0!2d29.2350!3d-25.8680!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sWitbank%2C+Mpumalanga!5e0!3m2!1sen!2sza!4v1234567890!5m2!1sen!2sza"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="KK Motors Location"
                />
              </div>
            </div>

            {/* Form */}
            <div>
              <h2 className="font-display font-700 text-2xl text-neutral-900 uppercase tracking-wide mb-8">
                Send a Message
              </h2>

              {submitted ? (
                <div className="border border-neutral-200 p-12 text-center">
                  <div className="w-14 h-14 bg-brand-red/10 flex items-center justify-center mx-auto mb-5">
                    <svg className="w-7 h-7 text-brand-red" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h3 className="font-display font-700 text-xl text-neutral-900 uppercase mb-2">Message Sent</h3>
                  <p className="text-neutral-500 text-sm font-light">Thank you. We will be in touch shortly.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label className="block text-xs font-display font-700 text-neutral-500 uppercase tracking-widest mb-1.5">Full Name *</label>
                    <input type="text" name="name" value={formData.name} onChange={handleChange} required className="input-field" placeholder="John Doe" />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-display font-700 text-neutral-500 uppercase tracking-widest mb-1.5">Email *</label>
                      <input type="email" name="email" value={formData.email} onChange={handleChange} required className="input-field" placeholder="you@example.com" />
                    </div>
                    <div>
                      <label className="block text-xs font-display font-700 text-neutral-500 uppercase tracking-widest mb-1.5">Phone</label>
                      <input type="tel" name="phone" value={formData.phone} onChange={handleChange} className="input-field" placeholder="+27 XX XXX XXXX" />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-display font-700 text-neutral-500 uppercase tracking-widest mb-1.5">Subject *</label>
                    <select name="subject" value={formData.subject} onChange={handleChange} required className="input-field">
                      <option value="">Select a subject</option>
                      <option value="General Inquiry">General Inquiry</option>
                      <option value="Vehicle Inquiry">Vehicle Inquiry</option>
                      <option value="I Want to Sell My Vehicle">I Want to Sell My Vehicle</option>
                      <option value="Schedule Test Drive">Schedule Test Drive</option>
                      <option value="Non-Running Vehicle Offer">Non-Running Vehicle Offer</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-display font-700 text-neutral-500 uppercase tracking-widest mb-1.5">Message *</label>
                    <textarea name="message" value={formData.message} onChange={handleChange} required rows={6} className="input-field resize-none" placeholder="Tell us how we can help..." />
                  </div>

                  {error && (
                    <div className="text-sm text-brand-red bg-brand-red/10 border border-brand-red/20 p-3">
                      {error}
                    </div>
                  )}

                  <button type="submit" disabled={submitting} className="btn-primary w-full py-3.5 text-base disabled:opacity-50">
                    {submitting ? 'Sending...' : 'Send Message'}
                  </button>

                  <p className="text-xs text-neutral-400 text-center">* Required fields</p>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Bottom service cards */}
      <section className="py-16 bg-neutral-50 border-t border-neutral-200">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { title: 'Test Drives', body: 'Want to feel the vehicle before you commit? Contact us to arrange a test drive. No obligation.' },
              { title: 'Sell Your Vehicle', body: 'Running or not — bring your vehicle in and we will make you an honest cash offer on the spot.' },
              { title: 'Vehicle Inquiries', body: 'Need more detail on a specific listing? Call us or send a message and we will walk you through everything.' },
            ].map(({ title, body }) => (
              <div key={title} className="card-hover p-7 text-center group">
                <div className="w-8 h-0.5 bg-brand-red mx-auto mb-4 group-hover:w-14 transition-all" />
                <h3 className="font-display font-700 text-lg text-brand-red uppercase tracking-wide mb-3">{title}</h3>
                <p className="text-neutral-500 text-sm leading-relaxed font-light">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
