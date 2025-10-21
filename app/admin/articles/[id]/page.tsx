"use client"

import type React from "react"

import { useEffect, useState } from "react"
import Link from "next/link"
import { useRouter, useParams } from "next/navigation"
import { useAuth } from "@/contexts/auth-context"
import { initializeStorage, getArticleById, saveArticle, type KBArticle } from "@/lib/storage"
import { ChevronLeft } from "lucide-react"

export default function EditArticlePage() {
  const router = useRouter()
  const params = useParams()
  const { user, isAdmin, loading: authLoading } = useAuth()
  const [article, setArticle] = useState<KBArticle | null>(null)
  const [formData, setFormData] = useState({
    title: "",
    category: "General",
    content: "",
    steps: [""],
  })
  const [loading, setLoading] = useState(true)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isNewArticle, setIsNewArticle] = useState(false)

  useEffect(() => {
    if (authLoading) return

    if (!user || !isAdmin) {
      router.push("/login")
      return
    }

    initializeStorage()
    const articleId = params.id as string

    if (articleId === "new") {
      setIsNewArticle(true)
      setLoading(false)
      return
    }

    const foundArticle = getArticleById(articleId)

    if (foundArticle) {
      setArticle(foundArticle)
      setFormData({
        title: foundArticle.title,
        category: foundArticle.category,
        content: foundArticle.content,
        steps: foundArticle.steps,
      })
    }
    setLoading(false)
  }, [user, isAdmin, authLoading, router, params])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      if (isNewArticle) {
        const newArticle = {
          id: Date.now().toString(),
          ...formData,
          steps: formData.steps.filter((s) => s.trim()),
          views: 0,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        }
        saveArticle(newArticle)
        console.log("[v0] Article created successfully:", newArticle.id)
      } else {
        if (!article) return

        const updatedArticle: KBArticle = {
          ...article,
          ...formData,
          steps: formData.steps.filter((s) => s.trim()),
          updatedAt: new Date().toISOString(),
        }

        saveArticle(updatedArticle)
        console.log("[v0] Article updated successfully:", updatedArticle.id)
      }
      router.push("/admin")
    } catch (error) {
      console.error("[v0] Error saving article:", error)
      setIsSubmitting(false)
    }
  }

  const addStep = () => {
    setFormData({ ...formData, steps: [...formData.steps, ""] })
  }

  const updateStep = (index: number, value: string) => {
    const newSteps = [...formData.steps]
    newSteps[index] = value
    setFormData({ ...formData, steps: newSteps })
  }

  const removeStep = (index: number) => {
    setFormData({ ...formData, steps: formData.steps.filter((_, i) => i !== index) })
  }

  if (authLoading || loading) {
    return (
      <main className="min-h-screen bg-background flex items-center justify-center">
        <p className="text-muted-foreground">Loading...</p>
      </main>
    )
  }

  if (!user || !isAdmin) {
    return null
  }

  if (!isNewArticle && !article) {
    return (
      <main className="min-h-screen bg-background">
        <header className="border-b border-border bg-card">
          <div className="max-w-4xl mx-auto px-4 py-6">
            <Link href="/admin" className="flex items-center gap-2 text-primary hover:underline mb-4 w-fit">
              <ChevronLeft className="w-4 h-4" />
              Back to Admin
            </Link>
            <h1 className="text-3xl font-bold text-foreground">Article Not Found</h1>
          </div>
        </header>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="max-w-4xl mx-auto px-4 py-6">
          <Link href="/admin" className="flex items-center gap-2 text-primary hover:underline mb-4 w-fit">
            <ChevronLeft className="w-4 h-4" />
            Back to Admin
          </Link>
          <h1 className="text-3xl font-bold text-foreground">
            {isNewArticle ? "Create KB Article" : "Edit KB Article"}
          </h1>
          {!isNewArticle && article && (
            <p className="text-muted-foreground mt-2">
              Last updated: {new Date(article.updatedAt).toLocaleDateString()}
            </p>
          )}
        </div>
      </header>

      {/* Content */}
      <section className="max-w-4xl mx-auto px-4 py-12">
        <form onSubmit={handleSubmit} className="bg-card border border-border rounded-lg p-8 space-y-6">
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">Title</label>
            <input
              type="text"
              required
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              placeholder="Article title"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-2">Category</label>
            <input
              type="text"
              required
              value={formData.category}
              onChange={(e) => setFormData({ ...formData, category: e.target.value })}
              className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              placeholder="e.g., Network, Browser, Hardware"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-2">Content</label>
            <textarea
              required
              value={formData.content}
              onChange={(e) => setFormData({ ...formData, content: e.target.value })}
              className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              placeholder="Article description"
              rows={4}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-4">Steps</label>
            <div className="space-y-3">
              {formData.steps.map((step, index) => (
                <div key={index} className="flex gap-2">
                  <span className="flex-shrink-0 w-8 h-8 flex items-center justify-center bg-primary/10 text-primary rounded font-semibold text-sm">
                    {index + 1}
                  </span>
                  <input
                    type="text"
                    value={step}
                    onChange={(e) => updateStep(index, e.target.value)}
                    className="flex-1 px-3 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                    placeholder={`Step ${index + 1}`}
                  />
                  {formData.steps.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeStep(index)}
                      className="px-3 py-2 text-destructive hover:bg-destructive/10 rounded transition-colors"
                    >
                      Remove
                    </button>
                  )}
                </div>
              ))}
            </div>
            <button
              type="button"
              onClick={addStep}
              className="mt-4 px-4 py-2 border border-border rounded-lg text-foreground hover:bg-muted transition-colors"
            >
              Add Step
            </button>
          </div>

          <div className="flex gap-4">
            <button
              type="submit"
              disabled={isSubmitting}
              className="flex-1 bg-gradient-to-r from-[#5564FF] to-[#00D9FF] text-white py-2 rounded-lg font-medium hover:opacity-90 transition-opacity disabled:opacity-50"
            >
              {isSubmitting
                ? isNewArticle
                  ? "Creating..."
                  : "Saving..."
                : isNewArticle
                  ? "Create Article"
                  : "Save Changes"}
            </button>
            <Link
              href="/admin"
              className="flex-1 border border-border rounded-lg py-2 text-center font-medium text-foreground hover:bg-muted transition-colors"
            >
              Cancel
            </Link>
          </div>
        </form>
      </section>
    </main>
  )
}
