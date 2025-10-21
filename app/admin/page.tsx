"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { useAuth } from "@/contexts/auth-context"
import { initializeStorage, getArticles, getTickets, deleteArticle, type KBArticle, type Ticket } from "@/lib/storage"
import { ChevronLeft, Edit2, Trash2, Plus, LogOut } from "lucide-react"

export default function AdminPage() {
  const [articles, setArticles] = useState<KBArticle[]>([])
  const [tickets, setTickets] = useState<Ticket[]>([])
  const [activeTab, setActiveTab] = useState<"articles" | "tickets">("articles")
  const { user, logout, isAdmin, loading } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (loading) return

    if (!user || !isAdmin) {
      router.push("/login")
      return
    }

    initializeStorage()
    setArticles(getArticles())
    setTickets(getTickets())
  }, [user, isAdmin, loading, router])

  const handleDeleteArticle = (id: string) => {
    if (confirm("Are you sure you want to delete this article?")) {
      deleteArticle(id)
      setArticles(getArticles())
    }
  }

  const handleLogout = () => {
    logout()
    router.push("/")
  }

  if (loading) {
    return (
      <main className="min-h-screen bg-background flex items-center justify-center">
        <p className="text-muted-foreground">Loading...</p>
      </main>
    )
  }

  if (!user || !isAdmin) {
    return null
  }

  return (
    <main className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="max-w-6xl mx-auto px-4 py-6">
          <div className="flex items-center justify-between mb-4">
            <Link href="/" className="flex items-center gap-2 text-primary hover:underline w-fit">
              <ChevronLeft className="w-4 h-4" />
              Back to Home
            </Link>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 text-destructive hover:opacity-80 transition-opacity"
            >
              <LogOut className="w-4 h-4" />
              Logout
            </button>
          </div>
          <h1 className="text-3xl font-bold text-foreground">Admin Dashboard</h1>
          <p className="text-muted-foreground mt-2">
            Welcome, {user.email} • Manage knowledge base articles and support tickets
          </p>
        </div>
      </header>

      {/* Content */}
      <section className="max-w-6xl mx-auto px-4 py-12">
        {/* Tabs */}
        <div className="flex gap-4 mb-8 border-b border-border">
          <button
            onClick={() => setActiveTab("articles")}
            className={`px-4 py-2 font-medium border-b-2 transition-colors ${
              activeTab === "articles"
                ? "border-primary text-primary"
                : "border-transparent text-muted-foreground hover:text-foreground"
            }`}
          >
            KB Articles ({articles.length})
          </button>
          <button
            onClick={() => setActiveTab("tickets")}
            className={`px-4 py-2 font-medium border-b-2 transition-colors ${
              activeTab === "tickets"
                ? "border-primary text-primary"
                : "border-transparent text-muted-foreground hover:text-foreground"
            }`}
          >
            Support Tickets ({tickets.length})
          </button>
        </div>

        {/* Articles Tab */}
        {activeTab === "articles" && (
          <div className="space-y-4">
            <Link
              href="/admin/articles/new"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-[#5564FF] to-[#00D9FF] text-white px-4 py-2 rounded-lg font-medium hover:opacity-90 transition-opacity"
            >
              <Plus className="w-4 h-4" />
              New Article
            </Link>

            <div className="space-y-3">
              {articles.map((article) => (
                <div
                  key={article.id}
                  className="bg-card border border-border rounded-lg p-4 flex items-center justify-between hover:shadow-lg transition-shadow"
                >
                  <div className="flex-1">
                    <h3 className="font-semibold text-foreground">{article.title}</h3>
                    <p className="text-sm text-muted-foreground">
                      {article.category} • {article.views} views
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <Link
                      href={`/admin/articles/${article.id}`}
                      className="p-2 hover:bg-muted rounded transition-colors"
                    >
                      <Edit2 className="w-4 h-4 text-primary" />
                    </Link>
                    <button
                      onClick={() => handleDeleteArticle(article.id)}
                      className="p-2 hover:bg-muted rounded transition-colors"
                    >
                      <Trash2 className="w-4 h-4 text-destructive" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tickets Tab */}
        {activeTab === "tickets" && (
          <div className="space-y-3">
            {tickets.length === 0 ? (
              <p className="text-muted-foreground text-center py-8">No tickets yet</p>
            ) : (
              tickets.map((ticket) => (
                <div
                  key={ticket.id}
                  className="bg-card border border-border rounded-lg p-4 hover:shadow-lg transition-shadow"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h3 className="font-semibold text-foreground">{ticket.title}</h3>
                      <p className="text-sm text-muted-foreground mt-1">{ticket.description}</p>
                      <div className="flex items-center gap-4 mt-3 text-sm">
                        <span className="text-muted-foreground">{ticket.email}</span>
                        <span
                          className={`px-2 py-1 rounded text-xs font-medium ${
                            ticket.priority === "high"
                              ? "bg-red-100 text-red-800"
                              : ticket.priority === "medium"
                                ? "bg-yellow-100 text-yellow-800"
                                : "bg-green-100 text-green-800"
                          }`}
                        >
                          {ticket.priority.charAt(0).toUpperCase() + ticket.priority.slice(1)}
                        </span>
                        <span
                          className={`px-2 py-1 rounded text-xs font-medium ${
                            ticket.status === "open"
                              ? "bg-red-100 text-red-800"
                              : ticket.status === "in-progress"
                                ? "bg-yellow-100 text-yellow-800"
                                : "bg-green-100 text-green-800"
                          }`}
                        >
                          {ticket.status.charAt(0).toUpperCase() + ticket.status.slice(1)}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </section>
    </main>
  )
}
