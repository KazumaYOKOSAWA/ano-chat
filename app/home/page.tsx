"use client"

import { useState } from "react"
import { Navbar } from "@/components/navbar"
import { ThreadCard } from "@/components/thread-card"
import { CreateThreadModal } from "@/components/create-thread-modal"
import { EmptyState } from "@/components/empty-state"
import { ThreadListSkeleton } from "@/components/loading-skeleton"

const MOCK_THREADS = [
  {
    id: "1",
    title: "Does anyone else feel like remote work is isolating?",
    preview:
      "I've been working remotely for over two years now and while I love the flexibility, there's something about the lack of casual human interaction that really gets to me sometimes...",
    author: "SilentFox_42",
    replyCount: 24,
    createdAt: "2h ago",
  },
  {
    id: "2",
    title: "Unpopular opinion: meetings could actually be productive",
    preview:
      "I know everyone loves to hate on meetings, but honestly some of the best ideas I've had came from impromptu brainstorming sessions. The key is having an actual agenda and sticking to it...",
    author: "GhostWriter_88",
    replyCount: 31,
    createdAt: "4h ago",
  },
  {
    id: "3",
    title: "What's one skill you wish you learned earlier in life?",
    preview:
      "For me, it's financial literacy. Nobody taught me about investing, budgeting, or compound interest when I was young. I had to figure it all out on my own in my late twenties...",
    author: "MidnightOwl_7",
    replyCount: 67,
    createdAt: "6h ago",
  },
  {
    id: "4",
    title: "The art of saying 'no' without feeling guilty",
    preview:
      "I used to be a people pleaser and it nearly burned me out. Learning to set boundaries was one of the hardest things I've done, but it completely changed my life...",
    author: "QuietRebel_55",
    replyCount: 18,
    createdAt: "8h ago",
  },
  {
    id: "5",
    title: "Small acts of kindness that made your day",
    preview:
      "Someone paid for my coffee this morning without saying a word. They just smiled and walked out. It completely shifted my mood for the entire day. What small kindnesses have you experienced?",
    author: "DreamDust_21",
    replyCount: 45,
    createdAt: "12h ago",
  },
]

export default function HomePage() {
  const [showLoading, setShowLoading] = useState(false)
  const [showEmpty, setShowEmpty] = useState(false)

  return (
    <div className="min-h-svh bg-background">
      <Navbar />
      <main className="mx-auto max-w-3xl px-4 py-6 sm:px-6 sm:py-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
              Threads
            </h1>
            <p className="mt-0.5 text-sm text-muted-foreground">
              Browse conversations or start your own
            </p>
          </div>
          <CreateThreadModal />
        </div>

        {/* State toggle buttons for demo */}
        <div className="mt-4 flex gap-2">
          <button
            onClick={() => {
              setShowLoading(!showLoading)
              setShowEmpty(false)
            }}
            className="rounded-lg border border-border/60 bg-secondary/50 px-3 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
          >
            {showLoading ? "Show threads" : "Show loading"}
          </button>
          <button
            onClick={() => {
              setShowEmpty(!showEmpty)
              setShowLoading(false)
            }}
            className="rounded-lg border border-border/60 bg-secondary/50 px-3 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
          >
            {showEmpty ? "Show threads" : "Show empty"}
          </button>
        </div>

        <div className="mt-6 flex flex-col gap-3">
          {showLoading ? (
            <ThreadListSkeleton />
          ) : showEmpty ? (
            <EmptyState />
          ) : (
            MOCK_THREADS.map((thread) => (
              <ThreadCard key={thread.id} {...thread} />
            ))
          )}
        </div>
      </main>
    </div>
  )
}
