"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Send } from "lucide-react";
import { Navbar } from "@/components/navbar";
import { MessageCard } from "@/components/message-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

import { Separator } from "@/components/ui/separator";
import { ProfileButton } from "@/components/ProfileButton";
import { supabase } from "@/lib/supabase";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useCurrentUser } from "@/hooks/useCurrentUser";
import { FooterNotice } from "@/components/FooterNotice";
import { Textarea } from "@/components/ui/textarea";

function buildReactions(reactions: any[]) {
  const map: Record<
    string,
    { emoji: string; count: number; reacted: boolean }
  > = {};

  reactions?.forEach((r) => {
    if (!map[r.emoji]) {
      map[r.emoji] = {
        emoji: r.emoji,
        count: 0,
        reacted: false,
      };
    }

    map[r.emoji].count += 1;
  });

  return Object.values(map);
}

export default function ThreadDetailPage() {
  const { id } = useParams();
  const [thread, setThread] = useState<any>(null);
  const [messages, setMessages] = useState<any[]>([]);
  const [replyText, setReplyText] = useState("");
  const [loading, setLoading] = useState(true);
  const { userId: currentUserId } = useCurrentUser();

  useEffect(() => {
    if (!id) return;

    const channel = supabase
      .channel(`realtime-messages-${id}`)
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "messages",
          filter: `thread_id=eq.${id}`,
        },
        async () => {
          const { data, error } = await supabase
            .from("messages")
            .select(
              `
              *,
              profiles:profiles!messages_user_id_profiles_fkey (
                id,
                username,
                avatar_url
              ),
              reactions (
                emoji,
                user_id
              )
            `,
            )
            .eq("thread_id", id)
            .order("created_at", { ascending: true });

          if (error) {
            console.error("realtime message fetch error:", error);
            return;
          }

          setMessages(data || []);
        },
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [id]);

  useEffect(() => {
    if (!id) return;

    const fetchData = async () => {
      setLoading(true);

      const { data: threadData, error: threadError } = await supabase
        .from("threads")
        .select(
          `
          *,
          profiles:profiles!threads_user_id_profiles_fkey (
            id,
            username,
            avatar_url
          )
        `,
        )
        .eq("id", id)
        .maybeSingle();

      const { data: messageData, error: messageError } = await supabase
        .from("messages")
        .select(
          `
          *,
          profiles:profiles!messages_user_id_profiles_fkey (
            id,
            username,
            avatar_url
          ),
          reactions (
            emoji,
            user_id
          )
        `,
        )
        .eq("thread_id", id)
        .order("created_at", { ascending: true });

      if (threadError) console.error("threadError:", threadError);
      if (messageError) console.error("messageError:", messageError);

      setThread(threadData);
      setMessages(messageData || []);
      setLoading(false);
    };

    fetchData();
  }, [id]);

  const handleSendReply = async () => {
    if (!replyText.trim()) return;

    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser();

    if (authError) {
      console.error("authError:", authError);
      return;
    }

    if (!user) {
      alert("You must be logged in");
      return;
    }

    const { data, error } = await supabase
      .from("messages")
      .insert([
        {
          thread_id: id,
          user_id: user.id,
          content: replyText,
        },
      ])
      .select(
        `
        *,
        profiles:profiles!messages_user_id_profiles_fkey (
          id,
          username,
          avatar_url
        ),
        reactions (
          emoji,
          user_id
        )
      `,
      )
      .maybeSingle();

    if (error) {
      console.error("insert message error:", error);
      alert("Failed to send reply");
      return;
    }

    if (data) {
      setMessages((prev) => [...prev, data]);
      setReplyText("");
    }
  };

  if (loading) return <div className="p-10 text-center">Loading...</div>;
  if (!thread) return <div className="p-10 text-center">Thread not found</div>;

  const threadProfileHref =
    thread.profiles?.id === currentUserId
      ? "/profile"
      : `/user/${thread.profiles?.id}`;

  return (
    <div className="flex min-h-svh flex-col bg-background">
      <Navbar />

      <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-6 sm:px-6 sm:py-8">
        <Link
          href="/home"
          className="mb-6 inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground cursor-pointer"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to threads
        </Link>

        <div className="rounded-2xl border bg-card p-6 shadow-sm">
          <h1 className="text-xl font-bold sm:text-2xl">{thread.title}</h1>

          <div className="mt-3 flex items-center gap-2.5">
            <Link href={threadProfileHref} className="flex items-center gap-2">
              <Avatar className="h-6 w-6">
                {thread.profiles?.avatar_url ? (
                  <AvatarImage
                    src={thread.profiles.avatar_url}
                    alt={thread.profiles?.username || "Anonymous"}
                  />
                ) : null}

                <AvatarFallback>
                  {(thread.profiles?.username?.charAt(0) || "?").toUpperCase()}
                </AvatarFallback>
              </Avatar>

              <Badge variant="secondary" className="font-mono text-xs">
                {thread.profiles?.username || "Anonymous"}
              </Badge>
            </Link>

            <span className="text-xs text-muted-foreground">
              {new Date(thread.created_at).toLocaleString()}
            </span>
          </div>

          <Separator className="my-4" />

          <p className="text-sm leading-relaxed">{thread.content}</p>
        </div>

        <div className="mt-8">
          <h2 className="text-sm font-medium text-muted-foreground">
            {messages.length} replies
          </h2>

          <div className="mt-4 flex flex-col gap-3">
            {messages.map((message) => (
              <MessageCard
                key={message.id}
                id={message.id}
                profiles={message.profiles}
                content={message.content}
                createdAt={new Date(message.created_at).toLocaleString()}
                currentUserId={currentUserId}
                reactions={buildReactions(message.reactions)}
              />
            ))}
          </div>
        </div>
      </main>

      <div className="sticky bottom-0 border-t bg-card/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-3xl items-end gap-3 px-4 py-4 sm:px-6">
          <Textarea
            placeholder="Write a reply..."
            value={replyText}
            onChange={(e) => setReplyText(e.target.value)}
            rows={1}
            className="min-h-11 flex-1 resize-none rounded-xl cursor-text"
          />

          <Button
            size="icon"
            className="h-11 w-11 rounded-xl cursor-pointer"
            disabled={!replyText.trim()}
            onClick={handleSendReply}
          >
            <Send className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <ProfileButton />
    </div>
  );
}
