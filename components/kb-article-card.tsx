import Link from "next/link"
import { Eye } from "lucide-react"

interface KBArticleCardProps {
  id: string
  title: string
  category: string
  views: number
}

export function KBArticleCard({ id, title, category, views }: KBArticleCardProps) {
  return (
    <Link href={`/kb/${id}`}>
      <div className="p-4 border border-border/50 rounded-lg hover:shadow-lg transition-all duration-300 cursor-pointer bg-gradient-to-br from-card to-card/50 hover:border-primary/50 hover:bg-gradient-to-br hover:from-primary/5 hover:to-card/50">
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3 className="font-semibold text-foreground line-clamp-2 flex-1">{title}</h3>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-xs bg-gradient-to-r from-primary/20 to-secondary/20 text-primary px-2 py-1 rounded-md font-medium">
            {category}
          </span>
          <div className="flex items-center gap-1 text-xs text-muted-foreground">
            <Eye className="w-3 h-3" />
            {views}
          </div>
        </div>
      </div>
    </Link>
  )
}
