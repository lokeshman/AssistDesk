"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { initializeStorage, getCategories } from "@/lib/storage"
import { KBSearch } from "@/components/kb-search"
import { ChevronLeft } from "lucide-react"

export default function KBPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>()
  const [categories, setCategories] = useState<string[]>([])

  useEffect(() => {
    initializeStorage()
    setCategories(getCategories())
  }, [])

  return (
    <main className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="max-w-6xl mx-auto px-4 py-6">
          <Link href="/" className="flex items-center gap-2 text-primary hover:underline mb-4 w-fit">
            <ChevronLeft className="w-4 h-4" />
            Back to Home
          </Link>
          <h1 className="text-3xl font-bold text-foreground">Knowledge Base</h1>
          <p className="text-muted-foreground mt-2">Find answers to common questions</p>
        </div>
      </header>

      {/* Content */}
      <section className="max-w-6xl mx-auto px-4 py-12">
        {/* Categories */}
        <div className="mb-8">
          <h2 className="text-lg font-semibold text-foreground mb-4">Filter by Category</h2>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setSelectedCategory(undefined)}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                !selectedCategory
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-muted-foreground hover:bg-muted/80"
              }`}
            >
              All Categories
            </button>
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  selectedCategory === category
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-muted-foreground hover:bg-muted/80"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Search and Results */}
        <KBSearch selectedCategory={selectedCategory} />
      </section>
    </main>
  )
}
