"use client"

import { useState, useMemo } from "react"
import { Search } from "lucide-react"
import { getArticles } from "@/lib/storage"
import { KBArticleCard } from "./kb-article-card"

interface KBSearchProps {
  selectedCategory?: string
}

export function KBSearch({ selectedCategory }: KBSearchProps) {
  const [searchQuery, setSearchQuery] = useState("")
  const articles = getArticles()

  const filteredArticles = useMemo(() => {
    return articles.filter((article) => {
      const matchesSearch =
        article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        article.content.toLowerCase().includes(searchQuery.toLowerCase())
      const matchesCategory = !selectedCategory || article.category === selectedCategory
      return matchesSearch && matchesCategory
    })
  }, [searchQuery, selectedCategory])

  return (
    <div className="space-y-6">
      <div className="relative">
        <Search className="absolute left-3 top-3 w-5 h-5 text-muted-foreground" />
        <input
          type="text"
          placeholder="Search articles..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full pl-10 pr-4 py-2 border border-border rounded-lg bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
        />
      </div>

      {filteredArticles.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-muted-foreground">No articles found. Try a different search.</p>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {filteredArticles.map((article) => (
            <KBArticleCard
              key={article.id}
              id={article.id}
              title={article.title}
              category={article.category}
              views={article.views}
            />
          ))}
        </div>
      )}
    </div>
  )
}
