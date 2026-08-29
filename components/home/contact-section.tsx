'use client'

import { useState } from 'react'
import type { FormEvent } from 'react'
import data from '@/lib/data.json'

export default function ContactSection() {
  const { site } = data
  const [submitted, setSubmitted] = useState(false)

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()

    // if (!formId) {
    //   alert('Form is not configured yet.')
    //   return
    // }

    const form = e.currentTarget
    const formData = new FormData(form)

    try {
      const response = await fetch(`/api/submit`, {
        method: 'POST',
        body: formData
      })

      if (!response.ok) {
        const errorText = await response.text().catch(() => '')
        console.error('submit-form proxy rejected the request', response.status, errorText)
        alert('Form submission failed. Please try again later.')
        return
      }

      console.log('Form submitted successfully')
      setSubmitted(true)
      window.setTimeout(() => {
        setSubmitted(false)
        form.reset()
      }, 10000)
    } catch (error) {
      console.error('Network submission error', error)
      alert('Form submission failed. Please try again later.')
    }
  }

  return (
    <section id="contact" className="py-24 lg:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Left */}
          <div className="flex flex-col gap-6">
            <span className="font-sans text-xs uppercase tracking-[0.2em] text-muted-foreground font-medium">
              Get in Touch
            </span>
            <h2 className="font-serif text-4xl lg:text-5xl text-foreground leading-[1.1] text-balance">
              Start your journey.
            </h2>
            <p className="font-sans text-base text-muted-foreground leading-relaxed max-w-sm">
              Have a question, want to learn more, or ready to join? We&apos;d love to hear from you.
            </p>

            <div className="flex flex-col gap-3 mt-2">
              <a href={`mailto:${site.email}`} className="font-sans text-sm text-foreground hover:text-primary transition-colors">
                {site.email}
              </a>
              <a href={`tel:${site.phone}`} className="font-sans text-sm text-foreground hover:text-primary transition-colors">
                {site.phone}
              </a>
            </div>
          </div>

          {/* Form */}
          <div className="rounded-3xl bg-secondary border border-border p-8 lg:p-10">
            {submitted ? (
              <div className="flex flex-col gap-4 items-center justify-center text-center py-10">
                <span className="font-serif text-3xl text-foreground">Thank you.</span>
                <p className="font-sans text-sm text-muted-foreground">We&apos;ll be in touch soon.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-2">
                    <label htmlFor="name" className="font-sans text-xs font-medium text-foreground uppercase tracking-[0.12em]">
                      Name
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      placeholder="Your name"
                      className="rounded-xl border border-border bg-background px-4 py-3 text-sm font-sans text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label htmlFor="phone" className="font-sans text-xs font-medium text-foreground uppercase tracking-[0.12em]">
                      Phone
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      placeholder="Your phone"
                      className="rounded-xl border border-border bg-background px-4 py-3 text-sm font-sans text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="email" className="font-sans text-xs font-medium text-foreground uppercase tracking-[0.12em]">
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    placeholder="your@email.com"
                    className="rounded-xl border border-border bg-background px-4 py-3 text-sm font-sans text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="message" className="font-sans text-xs font-medium text-foreground uppercase tracking-[0.12em]">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={4}
                    placeholder="How can we help?"
                    className="rounded-xl border border-border bg-background px-4 py-3 text-sm font-sans text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex items-center justify-center rounded-full bg-primary text-primary-foreground px-7 py-3.5 text-sm font-sans font-medium hover:opacity-90 transition-opacity mt-2"
                >
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
