"use client"

import { Badge } from "@/components/ui/badge"
import { ReactionBar } from "@/components/reaction-bar"

export interface MessageCardProps {
  id: string
  author: string
  content: string
  createdAt: string
  reactions: {
    emoji: string
    count: number
    reacted: boolean
  }[]
}

export function MessageCard({
  author,
  content,
  createdAt,
  reactions,
}: MessageCardProps) {
  return (
    <article className="group rounded-2xl border border-border/60 bg-card p-5 shadow-sm transition-all duration-200 hover:shadow-md">
      <div className="flex items-center gap-2.5">
        <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-secondary text-xs font-semibold text-secondary-foreground">
          {author.charAt(0).toUpperCase()}
        </div>
        <Badge variant="secondary" className="font-mono text-xs font-normal">
          {author}
        </Badge>
        <span className="text-xs text-muted-foreground">{createdAt}</span>
      </div>
      <p className="mt-3 text-sm leading-relaxed text-foreground">{content}</p>
      <div className="mt-4">
        <ReactionBar reactions={reactions} />
      </div>
    </article>
  )
}
