'use client'

import { useState } from 'react'

export default function NewsletterForm() {
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <p className="font-sans text-sm text-foreground">
        Thanks for subscribing!
      </p>
    )
  }

  return (
    <form className="flex flex-col gap-2" onSubmit={handleSubmit}>
      <input
        type="email"
        required
        placeholder="your@email.com"
        className="w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm font-sans text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
      />
      <button
        type="submit"
        className="w-full rounded-full bg-foreground text-background px-4 py-2.5 text-sm font-sans font-medium hover:opacity-80 transition-opacity"
      >
        Subscribe
      </button>
    </form>
  )
}
