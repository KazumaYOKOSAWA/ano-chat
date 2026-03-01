"use client"

import { useState } from "react"
import { cn } from "@/lib/utils"

interface Reaction {
  emoji: string
  count: number
  reacted: boolean
}

interface ReactionBarProps {
  reactions: Reaction[]
}

export function ReactionBar({ reactions: initialReactions }: ReactionBarProps) {
  const [reactions, setReactions] = useState(initialReactions)

  const toggleReaction = (index: number) => {
    setReactions((prev) =>
      prev.map((r, i) =>
        i === index
          ? {
              ...r,
              reacted: !r.reacted,
              count: r.reacted ? r.count - 1 : r.count + 1,
            }
          : r
      )
    )
  }

  return (
    <div className="flex flex-wrap gap-1.5">
      {reactions.map((reaction, index) => (
        <button
          key={reaction.emoji}
          onClick={() => toggleReaction(index)}
          className={cn(
            "inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-xs transition-all duration-150",
            "hover:scale-105 active:scale-95",
            reaction.reacted
              ? "border-primary/30 bg-primary/10 text-foreground"
              : "border-border/60 bg-secondary/50 text-muted-foreground hover:border-border hover:bg-secondary"
          )}
        >
          <span>{reaction.emoji}</span>
          <span className="font-medium tabular-nums">{reaction.count}</span>
        </button>
      ))}
    </div>
  )
}
