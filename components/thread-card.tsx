"use client"

import Link from "next/link"
import { MessageCircle, Clock } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { useCurrentUser } from "@/hooks/useCurrentUser"

export interface ThreadCardProps {
  id: string
  title: string
  preview: string
  userId: string
  currentUserId?: string | null
  username: string
  avatarUrl?: string | null
  replyCount: number
  createdAt: string
}

export function ThreadCard({
  id,
  title,
  preview,
  userId,
  currentUserId,
  username,
  avatarUrl,
  replyCount,
  createdAt,
}: ThreadCardProps) {
  const profileHref = userId === currentUserId ? "/profile" : `/user/${userId}`

  return (
    <div className="group block">
      <article className="rounded-2xl border border-border/60 bg-card p-5 shadow-sm transition-all duration-200 hover:border-border hover:shadow-md">
        <div className="flex items-center gap-3">
          <Link
            href={profileHref}
            className="flex items-center gap-3"
            onClick={(e) => e.stopPropagation()}
          >
            <Avatar className="h-7 w-7">
              {avatarUrl ? <AvatarImage src={avatarUrl} alt={username} /> : null}
              <AvatarFallback>
                {username.charAt(0).toUpperCase()}
              </AvatarFallback>
            </Avatar>

            <Badge variant="secondary" className="font-mono text-xs font-normal">
              {username}
            </Badge>
          </Link>
        </div>

        <Link href={`/thread/${id}`} className="block">
          <h3 className="mt-4 text-base font-semibold leading-snug tracking-tight text-foreground transition-colors group-hover:text-primary sm:text-lg">
            {title}
          </h3>

          <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
            {preview}
          </p>

          <div className="mt-4 flex items-center gap-3">
            <div className="flex items-center gap-1 text-xs text-muted-foreground">
              <MessageCircle className="h-3.5 w-3.5" />
              <span>{replyCount}</span>
            </div>

            <div className="flex items-center gap-1 text-xs text-muted-foreground">
              <Clock className="h-3.5 w-3.5" />
              <span>{createdAt}</span>
            </div>
          </div>
        </Link>
      </article>
    </div>
  )
}