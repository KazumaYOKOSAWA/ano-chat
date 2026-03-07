"use client"

import { useState } from "react"
import { cn } from "@/lib/utils"
import { supabase } from "@/lib/supabase"

interface Reaction {
  emoji: string
  count: number
  reacted: boolean
}

interface ReactionBarProps {
  messageId: string
  reactions: Reaction[]
}

const DEFAULT_REACTIONS = ["👍", "❤️", "😂", "😮", "😢", "🔥"]

export function ReactionBar({ messageId, reactions: initial }: ReactionBarProps) {
  const [reactions, setReactions] = useState<Reaction[]>(
    DEFAULT_REACTIONS.map((emoji) => {
      const existing = initial.find((r) => r.emoji === emoji)
      return (
        existing || {
          emoji,
          count: 0,
          reacted: false,
        }
      )
    })
  )
  const toggleReaction = async (index: number) => {
  const reaction = reactions[index]

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    alert("ログインしてください")
    return
  }

  if (reaction.reacted) {
    const { error } = await supabase
      .from("reactions")
      .delete()
      .eq("message_id", messageId)
      .eq("emoji", reaction.emoji)
      .eq("user_id", user.id)

    if (error) {
      console.error(error)
      return
    }

    setReactions((prev) =>
      prev.map((r, i) =>
        i === index
          ? { ...r, reacted: false, count: Math.max(r.count - 1, 0) }
          : r
      )
    )
  } else {
    const { error } = await supabase.from("reactions").insert([
      {
        message_id: messageId,
        emoji: reaction.emoji,
        user_id: user.id,
      },
    ])

    if (error) {
      console.error(error)
      return
    }

    setReactions((prev) =>
      prev.map((r, i) =>
        i === index
          ? { ...r, reacted: true, count: r.count + 1 }
          : r
      )
    )
  }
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