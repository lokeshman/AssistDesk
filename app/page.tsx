"use client"

import { useEffect } from "react"
import Link from "next/link"
import { initializeStorage } from "@/lib/storage"
import { BookOpen, Ticket, BarChart3 } from "lucide-react"
import { Hero3D } from "@/components/3d-hero"

export default function Home() {
  useEffect(() => {
    initializeStorage()
  }, [])

  return (
    <main className="min-h-screen bg-gradient-to-br from-background via-background to-secondary/10">
      <header className="border-b border-border/50 bg-gradient-to-r from-primary/10 to-secondary/10 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto px-4 py-8">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            AssistDesk
          </h1>
          <p className="text-muted-foreground mt-2">Find answers and submit support tickets</p>
        </div>
      </header>

      <section className="max-w-6xl mx-auto px-4 py-8">
        <Hero3D />
      </section>

      {/* Hero Section */}
      <section className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <Link href="/kb" className="group">
            <div className="p-6 border border-border rounded-xl hover:shadow-xl transition-all duration-300 bg-card cursor-pointer card-3d hover:border-primary/50 hover:bg-gradient-to-br hover:from-card hover:to-primary/5">
              <div className="p-3 bg-gradient-to-br from-primary to-secondary rounded-lg w-fit mb-3">
                <BookOpen className="w-6 h-6 text-white" />
              </div>
              <h2 className="text-xl font-semibold text-foreground mb-2">Knowledge Base</h2>
              <p className="text-muted-foreground text-sm">Browse our collection of helpful articles and guides</p>
            </div>
          </Link>

          <Link href="/tickets/new" className="group">
            <div className="p-6 border border-border rounded-xl hover:shadow-xl transition-all duration-300 bg-card cursor-pointer card-3d hover:border-secondary/50 hover:bg-gradient-to-br hover:from-card hover:to-secondary/5">
              <div className="p-3 bg-gradient-to-br from-secondary to-accent rounded-lg w-fit mb-3">
                <Ticket className="w-6 h-6 text-white" />
              </div>
              <h2 className="text-xl font-semibold text-foreground mb-2">Submit Ticket</h2>
              <p className="text-muted-foreground text-sm">Create a new support ticket for your issue</p>
            </div>
          </Link>

          <Link href="/admin" className="group">
            <div className="p-6 border border-border rounded-xl hover:shadow-xl transition-all duration-300 bg-card cursor-pointer card-3d hover:border-accent/50 hover:bg-gradient-to-br hover:from-card hover:to-accent/5">
              <div className="p-3 bg-gradient-to-br from-accent to-primary rounded-lg w-fit mb-3">
                <BarChart3 className="w-6 h-6 text-white" />
              </div>
              <h2 className="text-xl font-semibold text-foreground mb-2">Admin Dashboard</h2>
              <p className="text-muted-foreground text-sm">Manage articles and support tickets</p>
            </div>
          </Link>
        </div>

        {/* Quick Links */}
        <div className="bg-gradient-to-br from-card to-card/50 border border-border/50 rounded-xl p-8 backdrop-blur-sm">
          <h2 className="text-2xl font-bold text-foreground mb-6">Popular Articles</h2>
          <div className="grid md:grid-cols-2 gap-4">
            <Link
              href="/kb/1"
              className="p-4 border border-border/50 rounded-lg hover:bg-primary/5 transition-all duration-300 hover:border-primary/50"
            >
              <p className="font-medium text-foreground">How to Connect to the VPN</p>
              <p className="text-sm text-muted-foreground mt-1">Network • 245 views</p>
            </Link>
            <Link
              href="/kb/2"
              className="p-4 border border-border/50 rounded-lg hover:bg-secondary/5 transition-all duration-300 hover:border-secondary/50"
            >
              <p className="font-medium text-foreground">Clear Browser Cache</p>
              <p className="text-sm text-muted-foreground mt-1">Browser • 512 views</p>
            </Link>
            <Link
              href="/kb/3"
              className="p-4 border border-border/50 rounded-lg hover:bg-accent/5 transition-all duration-300 hover:border-accent/50"
            >
              <p className="font-medium text-foreground">Printer Setup Guide</p>
              <p className="text-sm text-muted-foreground mt-1">Hardware • 189 views</p>
            </Link>
            <Link
              href="/kb/4"
              className="p-4 border border-border/50 rounded-lg hover:bg-primary/5 transition-all duration-300 hover:border-primary/50"
            >
              <p className="font-medium text-foreground">Password Reset Instructions</p>
              <p className="text-sm text-muted-foreground mt-1">Account • 678 views</p>
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
