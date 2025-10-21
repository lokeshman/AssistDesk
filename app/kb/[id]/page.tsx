"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { initializeStorage, getArticleById, type KBArticle } from "@/lib/storage"
import { ChevronLeft, CheckCircle } from "lucide-react"

export default function ArticlePage({ params }: { params: { id: string } }) {
  const [article, setArticle] = useState<KBArticle | null>(null)

  useEffect(() => {
    initializeStorage()
    const foundArticle = getArticleById(params.id)
    if (foundArticle) {
      setArticle(foundArticle)
    }
  }, [params.id])

  if (!article) {
    return (
      <main className="min-h-screen bg-background">
        <div className="max-w-4xl mx-auto px-4 py-12">
          <Link href="/kb" className="flex items-center gap-2 text-primary hover:underline mb-4">
            <ChevronLeft className="w-4 h-4" />
            Back to Knowledge Base
          </Link>
          <p className="text-muted-foreground">Article not found</p>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="max-w-4xl mx-auto px-4 py-6">
          <Link href="/kb" className="flex items-center gap-2 text-primary hover:underline mb-4">
            <ChevronLeft className="w-4 h-4" />
            Back to Knowledge Base
          </Link>
          <h1 className="text-3xl font-bold text-foreground">{article.title}</h1>
          <div className="flex items-center gap-4 mt-4 text-sm text-muted-foreground">
            <span className="bg-primary/10 text-primary px-3 py-1 rounded">{article.category}</span>
            <span>{article.views} views</span>
          </div>
        </div>
      </header>

      {/* Content */}
      <section className="max-w-4xl mx-auto px-4 py-12">
        <div className="bg-card border border-border rounded-lg p-8">
          <p className="text-foreground mb-8 leading-relaxed">{article.content}</p>

          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-foreground">Steps</h2>
            <ol className="space-y-4">
              {article.steps.map((step, index) => (
                <li key={index} className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-8 w-8 rounded-full bg-primary text-primary-foreground font-semibold">
                      {index + 1}
                    </div>
                  </div>
                  <div className="flex-1 pt-1">
                    <p className="text-foreground">{step}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="mt-12 p-6 bg-green-50 border border-green-200 rounded-lg">
            <div className="flex gap-3">
              <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0" />
              <div>
                <h3 className="font-semibold text-green-900">Still need help?</h3>
                <p className="text-green-700 text-sm mt-1">
                  <Link href="/tickets/new" className="underline hover:no-underline">
                    Submit a support ticket
                  </Link>{" "}
                  and our team will assist you.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
