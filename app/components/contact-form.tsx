"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { useLanguage } from "@/lib/i18n"
import type React from "react"
import { useState } from "react"

export default function ContactForm() {
  const { t } = useLanguage()
  const [pending, setPending] = useState(false)
  const [status, setStatus] = useState<"success" | "error" | null>(null)

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    setPending(true)
    setStatus(null)
    try {
      const response = await fetch("https://formspree.io/f/mdezkbjg", {
        method: "POST",
        headers: { Accept: "application/json" },
        body: new FormData(form),
      })
      if (!response.ok) throw new Error(`Formspree: ${response.status}`)
      form.reset()
      setStatus("success")
    } catch {
      setStatus("error")
    } finally {
      setPending(false)
    }
  }

  return (
    <Card className="p-5 md:p-6">
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Campo isca: pessoas não o veem; se vier preenchido, o Formspree descarta o envio. */}
        <input type="text" name="_gotcha" className="hidden" tabIndex={-1} autoComplete="off" aria-hidden="true" />
        <div>
          <label htmlFor="name" className="mb-2 block text-sm text-muted-foreground">
            {t.name}
          </label>
          <Input id="name" name="name" required />
        </div>
        <div>
          <label htmlFor="email" className="mb-2 block text-sm text-muted-foreground">
            {t.email}
          </label>
          <Input id="email" name="email" type="email" required />
        </div>
        <div>
          <label htmlFor="message" className="mb-2 block text-sm text-muted-foreground">
            {t.message}
          </label>
          <Textarea id="message" name="message" required />
        </div>
        <Button type="submit" className="w-full" size="lg" disabled={pending}>
          {pending ? t.sending : t.send}
        </Button>
        <p role="status" className={status === "error" ? "text-sm text-destructive" : "text-sm text-muted-foreground"}>
          {status === "success" ? t.success : status === "error" ? t.error : ""}
        </p>
      </form>
    </Card>
  )
}

