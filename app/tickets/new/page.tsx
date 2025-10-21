"use client"

import { useEffect } from "react"
import Link from "next/link"
import { initializeStorage } from "@/lib/storage"
import { TicketForm } from "@/components/ticket-form"
import { ChevronLeft } from "lucide-react"

export default function NewTicketPage() {
  useEffect(() => {
    initializeStorage()
  }, [])

  return (
    <main className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="max-w-4xl mx-auto px-4 py-6">
          <Link href="/tickets" className="flex items-center gap-2 text-primary hover:underline mb-4 w-fit">
            <ChevronLeft className="w-4 h-4" />
            Back to Tickets
          </Link>
          <h1 className="text-3xl font-bold text-foreground">Create Support Ticket</h1>
          <p className="text-muted-foreground mt-2">Describe your issue and we'll help you resolve it</p>
        </div>
      </header>

      {/* Content */}
      <section className="max-w-4xl mx-auto px-4 py-12">
        <div className="bg-card border border-border rounded-lg p-8">
          <TicketForm />
        </div>
      </section>
    </main>
  )
}
