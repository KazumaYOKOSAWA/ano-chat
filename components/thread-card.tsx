import Link from "next/link"
import { MessageCircle, Clock } from "lucide-react"
import { Badge } from "@/components/ui/badge"

export interface ThreadCardProps {
  id: string
  title: string
  preview: string
  author: string
  replyCount: number
  createdAt: string
}

export function ThreadCard({
  id,
  title,
  preview,
  author,
  replyCount,
  createdAt,
}: ThreadCardProps) {
  return (
    <Link href={`/thread/${id}`} className="group block">
      <article className="rounded-2xl border border-border/60 bg-card p-5 shadow-sm transition-all duration-200 hover:border-border hover:shadow-md">
        <h3 className="text-base font-semibold leading-snug tracking-tight text-foreground transition-colors group-hover:text-primary sm:text-lg">
          {title}
        </h3>
        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
          {preview}
        </p>
        <div className="mt-4 flex items-center gap-3">
          <Badge
            variant="secondary"
            className="font-mono text-xs font-normal"
          >
            {author}
          </Badge>
          <div className="flex items-center gap-1 text-xs text-muted-foreground">
            <MessageCircle className="h-3.5 w-3.5" />
            <span>{replyCount}</span>
          </div>
          <div className="flex items-center gap-1 text-xs text-muted-foreground">
            <Clock className="h-3.5 w-3.5" />
            <span>{createdAt}</span>
          </div>
        </div>
      </article>
    </Link>
  )
}
