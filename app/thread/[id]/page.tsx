"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowLeft, Send } from "lucide-react"
import { Navbar } from "@/components/navbar"
import { MessageCard } from "@/components/message-card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Separator } from "@/components/ui/separator"

const MOCK_THREAD = {
  id: "1",
  title: "Does anyone else feel like remote work is isolating?",
  content:
    "I've been working remotely for over two years now and while I love the flexibility, there's something about the lack of casual human interaction that really gets to me sometimes. I miss the random hallway conversations, the lunch outings, and even the commute gave me some time to mentally transition between work and home. Does anyone else feel this way? How do you cope with it?",
  author: "SilentFox_42",
  createdAt: "2 hours ago",
}

const MOCK_MESSAGES = [
  {
    id: "m1",
    author: "GhostWriter_88",
    content:
      "Totally feel you on this. I started going to a coworking space twice a week and it made a huge difference. Even just being around other people working helps break the monotony.",
    createdAt: "1h ago",
    reactions: [
      { emoji: "\u{1F44D}", count: 12, reacted: false },
      { emoji: "\u{2764}\u{FE0F}", count: 3, reacted: true },
      { emoji: "\u{1F525}", count: 5, reacted: false },
    ],
  },
  {
    id: "m2",
    author: "MidnightOwl_7",
    content:
      "I've been remote for 5 years and honestly it doesn't get easier. What helped me was setting up a strict routine - gym in the morning, work calls between 10-12, deep work in the afternoon, and always logging off by 6.",
    createdAt: "58m ago",
    reactions: [
      { emoji: "\u{1F44D}", count: 8, reacted: true },
      { emoji: "\u{1F602}", count: 1, reacted: false },
      { emoji: "\u{1F440}", count: 4, reacted: false },
    ],
  },
  {
    id: "m3",
    author: "QuietRebel_55",
    content:
      "The commute thing is real. I started taking 'fake commutes' - a 15 minute walk before and after work. It sounds silly but it genuinely helps my brain switch contexts.",
    createdAt: "45m ago",
    reactions: [
      { emoji: "\u{1F44D}", count: 21, reacted: false },
      { emoji: "\u{2764}\u{FE0F}", count: 9, reacted: false },
      { emoji: "\u{1F525}", count: 14, reacted: true },
    ],
  },
  {
    id: "m4",
    author: "DreamDust_21",
    content:
      "Have you tried virtual coworking sessions? There are Discord communities where people just hop on a voice call and work together silently. Sounds weird but it recreates that 'presence' feeling.",
    createdAt: "30m ago",
    reactions: [
      { emoji: "\u{1F44D}", count: 6, reacted: false },
      { emoji: "\u{1F440}", count: 11, reacted: true },
      { emoji: "\u{1F602}", count: 2, reacted: false },
    ],
  },
  {
    id: "m5",
    author: "NeonShadow_13",
    content:
      "I went back to office 3 days a week last month. Hybrid is the sweet spot for me. Full remote was great at first but after a while the walls start closing in. Balance is everything.",
    createdAt: "15m ago",
    reactions: [
      { emoji: "\u{1F44D}", count: 15, reacted: false },
      { emoji: "\u{2764}\u{FE0F}", count: 7, reacted: false },
      { emoji: "\u{1F525}", count: 3, reacted: false },
      { emoji: "\u{1F440}", count: 2, reacted: false },
    ],
  },
]

export default function ThreadDetailPage() {
  const [replyText, setReplyText] = useState("")

  return (
    <div className="flex min-h-svh flex-col bg-background">
      <Navbar />
      <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-6 sm:px-6 sm:py-8">
        {/* Back link */}
        <Link
          href="/home"
          className="mb-6 inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to threads
        </Link>

        {/* Thread header */}
        <div className="rounded-2xl border border-border/60 bg-card p-6 shadow-sm">
          <h1 className="text-xl font-bold leading-tight tracking-tight text-foreground sm:text-2xl">
            {MOCK_THREAD.title}
          </h1>
          <div className="mt-3 flex items-center gap-2.5">
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary/10 text-xs font-semibold text-primary">
              {MOCK_THREAD.author.charAt(0).toUpperCase()}
            </div>
            <Badge
              variant="secondary"
              className="font-mono text-xs font-normal"
            >
              {MOCK_THREAD.author}
            </Badge>
            <span className="text-xs text-muted-foreground">
              {MOCK_THREAD.createdAt}
            </span>
          </div>
          <Separator className="my-4" />
          <p className="text-sm leading-relaxed text-foreground/90">
            {MOCK_THREAD.content}
          </p>
        </div>

        {/* Messages section */}
        <div className="mt-8">
          <h2 className="text-sm font-medium text-muted-foreground">
            {MOCK_MESSAGES.length} replies
          </h2>
          <div className="mt-4 flex flex-col gap-3">
            {MOCK_MESSAGES.map((message) => (
              <MessageCard key={message.id} {...message} />
            ))}
          </div>
        </div>
      </main>

      {/* Sticky reply area */}
      <div className="sticky bottom-0 border-t border-border/60 bg-card/80 backdrop-blur-xl supports-[backdrop-filter]:bg-card/60">
        <div className="mx-auto flex max-w-3xl items-end gap-3 px-4 py-4 sm:px-6">
          <Textarea
            placeholder="Write a reply..."
            value={replyText}
            onChange={(e) => setReplyText(e.target.value)}
            rows={1}
            className="min-h-11 flex-1 resize-none rounded-xl"
            onInput={(e) => {
              const target = e.target as HTMLTextAreaElement
              target.style.height = "auto"
              target.style.height = `${Math.min(target.scrollHeight, 120)}px`
            }}
          />
          <Button
            size="icon"
            className="h-11 w-11 shrink-0 rounded-xl shadow-sm"
            disabled={!replyText.trim()}
          >
            <Send className="h-4 w-4" />
            <span className="sr-only">Send reply</span>
          </Button>
        </div>
      </div>
    </div>
  )
}
