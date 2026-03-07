"use client";

import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { ReactionBar } from "@/components/reaction-bar";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export interface MessageCardProps {
  id: string;
  content: string;
  createdAt: string;
  currentUserId?: string | null;
  profiles?: {
    id: string;
    username: string | null;
    avatar_url: string | null;
  } | null;
  reactions: {
    emoji: string;
    count: number;
    reacted: boolean;
  }[];
}

export function MessageCard({
  id,
  content,
  createdAt,
  currentUserId,
  profiles,
  reactions,
}: MessageCardProps) {
  const username = profiles?.username || "Anonymous";
  const avatarUrl = profiles?.avatar_url || null;
  const profileId = profiles?.id;
  const profileHref =
    profileId && profileId === currentUserId
      ? "/profile"
      : `/user/${profileId}`;
  const isOwnMessage = profileId === currentUserId;

  return (
    <article
      className={`group rounded-2xl border p-5 shadow-sm transition-all duration-200 hover:shadow-md ${
        isOwnMessage
          ? "border-primary/40 bg-primary/5"
          : "border-border/60 bg-card"
      }`}
    >
      <div className="flex items-center gap-2.5">
        {profileId ? (
          <Link href={profileHref} className="flex items-center gap-2.5">
            <Avatar className="h-7 w-7">
              {avatarUrl ? (
                <AvatarImage src={avatarUrl} alt={username} />
              ) : null}
              <AvatarFallback>
                {username.charAt(0).toUpperCase()}
              </AvatarFallback>
            </Avatar>

            <Badge
              variant="secondary"
              className="font-mono text-xs font-normal"
            >
              {username}
            </Badge>
          </Link>
        ) : (
          <>
            <Avatar className="h-7 w-7">
              {avatarUrl ? (
                <AvatarImage src={avatarUrl} alt={username} />
              ) : null}
              <AvatarFallback>
                {username.charAt(0).toUpperCase()}
              </AvatarFallback>
            </Avatar>

            <Badge
              variant="secondary"
              className="font-mono text-xs font-normal"
            >
              {username}
            </Badge>
          </>
        )}

        <span className="text-xs text-muted-foreground">{createdAt}</span>
      </div>

      <p className="mt-3 text-sm leading-relaxed text-foreground">{content}</p>

      <div className="mt-4">
        <ReactionBar messageId={id} reactions={reactions} />
      </div>
    </article>
  );
}
